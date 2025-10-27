from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database

teams_bp = Blueprint('teams', __name__)

@teams_bp.route('/', methods=['GET'])
def get_teams():
    """Get all teams (public access)"""
    try:
        db = Database()
        db.connect()

        season_id = request.args.get('season_id')

        if season_id:
            query = """
                SELECT t.*, u.full_name as manager_name, s.season_name
                FROM Teams t
                JOIN Users u ON t.manager_id = u.user_id
                JOIN Seasons s ON t.season_id = s.season_id
                WHERE t.season_id = %s
            """
            teams = db.execute_query(query, (season_id,), fetch=True)
        else:
            query = """
                SELECT t.*, u.full_name as manager_name, s.season_name
                FROM Teams t
                JOIN Users u ON t.manager_id = u.user_id
                JOIN Seasons s ON t.season_id = s.season_id
            """
            teams = db.execute_query(query, fetch=True)

        db.disconnect()
        return jsonify(teams), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@teams_bp.route('/<int:team_id>', methods=['GET'])
def get_team(team_id):
    """Get team by ID with player count"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT t.*, u.full_name as manager_name, s.season_name,
                   COUNT(p.player_id) as player_count
            FROM Teams t
            JOIN Users u ON t.manager_id = u.user_id
            JOIN Seasons s ON t.season_id = s.season_id
            LEFT JOIN Players p ON t.team_id = p.team_id
            WHERE t.team_id = %s
            GROUP BY t.team_id
        """
        team = db.fetch_one(query, (team_id,))
        db.disconnect()

        if not team:
            return jsonify({'error': 'Team not found'}), 404

        return jsonify(team), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@teams_bp.route('/', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def create_team(current_user):
    """Create a new team"""
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['team_name', 'season_id', 'manager_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400

        db = Database()
        db.connect()

        # Check if team name already exists in this season
        check_query = "SELECT team_id FROM Teams WHERE team_name = %s AND season_id = %s"
        existing = db.fetch_one(check_query, (data['team_name'], data['season_id']))

        if existing:
            db.disconnect()
            return jsonify({'error': 'Team name already exists in this season'}), 400

        query = """
            INSERT INTO Teams (team_name, logo_url, contact_email, contact_phone, manager_id, season_id)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        params = (
            data['team_name'],
            data.get('logo_url'),
            data.get('contact_email'),
            data.get('contact_phone'),
            data['manager_id'],
            data['season_id']
        )

        team_id = db.execute_query(query, params)

        # Initialize league standings for the team
        standings_query = """
            INSERT INTO League_Standings (team_id, season_id)
            VALUES (%s, %s)
        """
        db.execute_query(standings_query, (team_id, data['season_id']))

        db.disconnect()

        return jsonify({
            'message': 'Team created successfully',
            'team_id': team_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@teams_bp.route('/<int:team_id>', methods=['PUT'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def update_team(current_user, team_id):
    """Update team details"""
    try:
        data = request.get_json()
        db = Database()
        db.connect()

        # Build update query
        update_fields = []
        params = []

        allowed_fields = ['team_name', 'logo_url', 'contact_email', 'contact_phone']
        for field in allowed_fields:
            if field in data:
                update_fields.append(f"{field} = %s")
                params.append(data[field])

        if not update_fields:
            return jsonify({'error': 'No valid fields to update'}), 400

        params.append(team_id)
        query = f"UPDATE Teams SET {', '.join(update_fields)} WHERE team_id = %s"

        db.execute_query(query, tuple(params))
        db.disconnect()

        return jsonify({'message': 'Team updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@teams_bp.route('/<int:team_id>', methods=['DELETE'])
@token_required
@role_required('Admin', 'Organizer')
def delete_team(current_user, team_id):
    """Delete a team"""
    try:
        db = Database()
        db.connect()

        query = "DELETE FROM Teams WHERE team_id = %s"
        db.execute_query(query, (team_id,))
        db.disconnect()

        return jsonify({'message': 'Team deleted successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
