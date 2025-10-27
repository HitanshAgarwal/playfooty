from flask import Blueprint, request, jsonify
from database.db import Database

standings_bp = Blueprint('standings', __name__)

@standings_bp.route('/', methods=['GET'])
def get_standings():
    """Get league standings for a season"""
    try:
        db = Database()
        db.connect()

        season_id = request.args.get('season_id')

        if not season_id:
            # Get active season
            season_query = "SELECT season_id FROM Seasons WHERE status = 'active' LIMIT 1"
            season = db.fetch_one(season_query)
            if season:
                season_id = season['season_id']
            else:
                db.disconnect()
                return jsonify({'error': 'No active season found'}), 404

        query = """
            SELECT ls.*,
                   t.team_name,
                   t.logo_url,
                   (ls.goals_for - ls.goals_against) as goal_difference,
                   RANK() OVER (ORDER BY ls.points DESC, (ls.goals_for - ls.goals_against) DESC, ls.goals_for DESC) as position
            FROM League_Standings ls
            JOIN Teams t ON ls.team_id = t.team_id
            WHERE ls.season_id = %s
            ORDER BY ls.points DESC, goal_difference DESC, ls.goals_for DESC
        """
        standings = db.execute_query(query, (season_id,), fetch=True)
        db.disconnect()

        return jsonify(standings), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@standings_bp.route('/team/<int:team_id>', methods=['GET'])
def get_team_standing(team_id):
    """Get standing for a specific team"""
    try:
        db = Database()
        db.connect()

        season_id = request.args.get('season_id')

        query = """
            SELECT ls.*,
                   t.team_name,
                   (ls.goals_for - ls.goals_against) as goal_difference
            FROM League_Standings ls
            JOIN Teams t ON ls.team_id = t.team_id
            WHERE ls.team_id = %s
        """
        params = [team_id]

        if season_id:
            query += " AND ls.season_id = %s"
            params.append(season_id)

        standing = db.fetch_one(query, tuple(params))
        db.disconnect()

        if not standing:
            return jsonify({'error': 'Standing not found'}), 404

        return jsonify(standing), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
