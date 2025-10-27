from flask import Blueprint, request, jsonify
from database.db import Database

match_stats_bp = Blueprint('match_stats', __name__)

@match_stats_bp.route('/<int:match_id>/events', methods=['GET'])
def get_match_events(match_id):
    """Get all events for a specific match with player details"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT me.*,
                   p.player_name,
                   p.jersey_number,
                   p.team_id,
                   t.team_name
            FROM Match_Events me
            JOIN Players p ON me.player_id = p.player_id
            JOIN Teams t ON p.team_id = t.team_id
            WHERE me.match_id = %s
            ORDER BY me.minute ASC
        """
        events = db.execute_query(query, (match_id,), fetch=True)
        db.disconnect()

        return jsonify(events), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@match_stats_bp.route('/<int:match_id>/statistics', methods=['GET'])
def get_match_statistics(match_id):
    """Get match statistics for both teams"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT ms.*,
                   t.team_name,
                   t.logo_url
            FROM Match_Statistics ms
            JOIN Teams t ON ms.team_id = t.team_id
            WHERE ms.match_id = %s
        """
        stats = db.execute_query(query, (match_id,), fetch=True)
        db.disconnect()

        return jsonify(stats), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@match_stats_bp.route('/<int:match_id>/scorers', methods=['GET'])
def get_match_scorers(match_id):
    """Get goal scorers for a match grouped by team"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT p.team_id,
                   t.team_name,
                   p.player_id,
                   p.player_name,
                   p.jersey_number,
                   me.minute,
                   me.event_type
            FROM Match_Events me
            JOIN Players p ON me.player_id = p.player_id
            JOIN Teams t ON p.team_id = t.team_id
            WHERE me.match_id = %s
            AND me.event_type IN ('goal', 'penalty_goal', 'own_goal')
            ORDER BY me.minute ASC
        """
        scorers = db.execute_query(query, (match_id,), fetch=True)
        db.disconnect()

        # Group by team
        result = {
            'home_scorers': [],
            'away_scorers': []
        }

        # Get match teams
        db.connect()
        match_query = """
            SELECT home_team_id, away_team_id
            FROM Matches
            WHERE match_id = %s
        """
        match_info = db.fetch_one(match_query, (match_id,))
        db.disconnect()

        if match_info:
            for scorer in scorers:
                if scorer['team_id'] == match_info['home_team_id']:
                    result['home_scorers'].append(scorer)
                else:
                    result['away_scorers'].append(scorer)

        return jsonify(result), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
