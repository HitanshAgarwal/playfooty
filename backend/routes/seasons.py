from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database

seasons_bp = Blueprint('seasons', __name__)

@seasons_bp.route('/', methods=['GET'])
def get_seasons():
    """Get all seasons"""
    try:
        db = Database()
        db.connect()

        status = request.args.get('status')

        if status:
            query = "SELECT * FROM Seasons WHERE status = %s ORDER BY start_date DESC"
            seasons = db.execute_query(query, (status,), fetch=True)
        else:
            query = "SELECT * FROM Seasons ORDER BY start_date DESC"
            seasons = db.execute_query(query, fetch=True)

        db.disconnect()
        return jsonify(seasons), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@seasons_bp.route('/<int:season_id>', methods=['GET'])
def get_season(season_id):
    """Get season by ID with statistics"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT s.*,
                   COUNT(DISTINCT t.team_id) as team_count,
                   COUNT(DISTINCT m.match_id) as match_count
            FROM Seasons s
            LEFT JOIN Teams t ON s.season_id = t.season_id
            LEFT JOIN Matches m ON s.season_id = m.season_id
            WHERE s.season_id = %s
            GROUP BY s.season_id
        """
        season = db.fetch_one(query, (season_id,))
        db.disconnect()

        if not season:
            return jsonify({'error': 'Season not found'}), 404

        return jsonify(season), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@seasons_bp.route('/', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer')
def create_season(current_user):
    """Create a new season"""
    try:
        data = request.get_json()

        required_fields = ['season_name', 'start_date', 'end_date']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400

        db = Database()
        db.connect()

        query = """
            INSERT INTO Seasons (season_name, start_date, end_date, status)
            VALUES (%s, %s, %s, %s)
        """
        params = (
            data['season_name'],
            data['start_date'],
            data['end_date'],
            data.get('status', 'upcoming')
        )

        season_id = db.execute_query(query, params)
        db.disconnect()

        return jsonify({
            'message': 'Season created successfully',
            'season_id': season_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@seasons_bp.route('/<int:season_id>', methods=['PUT'])
@token_required
@role_required('Admin', 'Organizer')
def update_season(current_user, season_id):
    """Update season details"""
    try:
        data = request.get_json()
        db = Database()
        db.connect()

        update_fields = []
        params = []

        allowed_fields = ['season_name', 'start_date', 'end_date', 'status']
        for field in allowed_fields:
            if field in data:
                update_fields.append(f"{field} = %s")
                params.append(data[field])

        if not update_fields:
            return jsonify({'error': 'No valid fields to update'}), 400

        params.append(season_id)
        query = f"UPDATE Seasons SET {', '.join(update_fields)} WHERE season_id = %s"

        db.execute_query(query, tuple(params))
        db.disconnect()

        return jsonify({'message': 'Season updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
