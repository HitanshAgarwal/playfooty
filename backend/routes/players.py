from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database

players_bp = Blueprint('players', __name__)

@players_bp.route('/', methods=['GET'])
def get_players():
    """Get all players or filter by team"""
    try:
        db = Database()
        db.connect()

        team_id = request.args.get('team_id')

        if team_id:
            query = """
                SELECT p.*, t.team_name
                FROM Players p
                JOIN Teams t ON p.team_id = t.team_id
                WHERE p.team_id = %s
                ORDER BY p.jersey_number
            """
            players = db.execute_query(query, (team_id,), fetch=True)
        else:
            query = """
                SELECT p.*, t.team_name
                FROM Players p
                JOIN Teams t ON p.team_id = t.team_id
                ORDER BY t.team_name, p.jersey_number
            """
            players = db.execute_query(query, fetch=True)

        db.disconnect()
        return jsonify(players), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@players_bp.route('/<int:player_id>', methods=['GET'])
def get_player(player_id):
    """Get player by ID"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT p.*, t.team_name
            FROM Players p
            JOIN Teams t ON p.team_id = t.team_id
            WHERE p.player_id = %s
        """
        player = db.fetch_one(query, (player_id,))
        db.disconnect()

        if not player:
            return jsonify({'error': 'Player not found'}), 404

        return jsonify(player), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@players_bp.route('/', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def create_player(current_user):
    """Create a new player"""
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['player_name', 'date_of_birth', 'team_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400

        db = Database()
        db.connect()

        # Check team player limit (max 25 players)
        count_query = "SELECT COUNT(*) as count FROM Players WHERE team_id = %s"
        result = db.fetch_one(count_query, (data['team_id'],))

        if result['count'] >= 25:
            db.disconnect()
            return jsonify({'error': 'Team has reached maximum player limit (25)'}), 400

        # Check jersey number uniqueness within team
        if data.get('jersey_number'):
            jersey_query = "SELECT player_id FROM Players WHERE team_id = %s AND jersey_number = %s"
            existing = db.fetch_one(jersey_query, (data['team_id'], data['jersey_number']))
            if existing:
                db.disconnect()
                return jsonify({'error': 'Jersey number already taken in this team'}), 400

        query = """
            INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        params = (
            data['player_name'],
            data['date_of_birth'],
            data.get('position'),
            data.get('jersey_number'),
            data['team_id'],
            data.get('status', 'active')
        )

        player_id = db.execute_query(query, params)
        db.disconnect()

        return jsonify({
            'message': 'Player created successfully',
            'player_id': player_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@players_bp.route('/<int:player_id>', methods=['PUT'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def update_player(current_user, player_id):
    """Update player details"""
    try:
        data = request.get_json()
        db = Database()
        db.connect()

        # Build update query
        update_fields = []
        params = []

        allowed_fields = ['player_name', 'date_of_birth', 'position', 'jersey_number', 'status']
        for field in allowed_fields:
            if field in data:
                update_fields.append(f"{field} = %s")
                params.append(data[field])

        if not update_fields:
            return jsonify({'error': 'No valid fields to update'}), 400

        params.append(player_id)
        query = f"UPDATE Players SET {', '.join(update_fields)} WHERE player_id = %s"

        db.execute_query(query, tuple(params))
        db.disconnect()

        return jsonify({'message': 'Player updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@players_bp.route('/<int:player_id>', methods=['DELETE'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def delete_player(current_user, player_id):
    """Delete a player"""
    try:
        db = Database()
        db.connect()

        query = "DELETE FROM Players WHERE player_id = %s"
        db.execute_query(query, (player_id,))
        db.disconnect()

        return jsonify({'message': 'Player deleted successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
