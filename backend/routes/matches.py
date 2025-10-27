from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database

matches_bp = Blueprint('matches', __name__)

@matches_bp.route('/', methods=['GET'])
def get_matches():
    """Get all matches with filters"""
    try:
        db = Database()
        db.connect()

        season_id = request.args.get('season_id')
        status = request.args.get('status')
        team_id = request.args.get('team_id')

        query = """
            SELECT m.*,
                   ht.team_name as home_team_name,
                   at.team_name as away_team_name,
                   u.full_name as referee_name,
                   mr.home_score,
                   mr.away_score
            FROM Matches m
            JOIN Teams ht ON m.home_team_id = ht.team_id
            JOIN Teams at ON m.away_team_id = at.team_id
            LEFT JOIN Users u ON m.referee_id = u.user_id
            LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
            WHERE 1=1
        """
        params = []

        if season_id:
            query += " AND m.season_id = %s"
            params.append(season_id)

        if status:
            query += " AND m.match_status = %s"
            params.append(status)

        if team_id:
            query += " AND (m.home_team_id = %s OR m.away_team_id = %s)"
            params.extend([team_id, team_id])

        query += " ORDER BY m.match_datetime DESC"

        matches = db.execute_query(query, tuple(params) if params else None, fetch=True)
        db.disconnect()

        return jsonify(matches), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/<int:match_id>', methods=['GET'])
def get_match(match_id):
    """Get match by ID"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT m.*,
                   ht.team_name as home_team_name,
                   at.team_name as away_team_name,
                   u.full_name as referee_name,
                   mr.home_score,
                   mr.away_score,
                   mr.entry_time,
                   mr.confirmation_time
            FROM Matches m
            JOIN Teams ht ON m.home_team_id = ht.team_id
            JOIN Teams at ON m.away_team_id = at.team_id
            LEFT JOIN Users u ON m.referee_id = u.user_id
            LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
            WHERE m.match_id = %s
        """
        match = db.fetch_one(query, (match_id,))
        db.disconnect()

        if not match:
            return jsonify({'error': 'Match not found'}), 404

        return jsonify(match), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer')
def create_match(current_user):
    """Create a new match"""
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['home_team_id', 'away_team_id', 'match_datetime', 'season_id']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400

        # Check that teams are different
        if data['home_team_id'] == data['away_team_id']:
            return jsonify({'error': 'Home and away teams must be different'}), 400

        db = Database()
        db.connect()

        # Check for scheduling conflicts (same teams, overlapping time)
        conflict_query = """
            SELECT match_id FROM Matches
            WHERE (home_team_id IN (%s, %s) OR away_team_id IN (%s, %s))
            AND match_datetime = %s
            AND match_status NOT IN ('cancelled', 'postponed')
        """
        conflict = db.fetch_one(conflict_query, (
            data['home_team_id'], data['away_team_id'],
            data['home_team_id'], data['away_team_id'],
            data['match_datetime']
        ))

        if conflict:
            db.disconnect()
            return jsonify({'error': 'Scheduling conflict detected'}), 400

        query = """
            INSERT INTO Matches (home_team_id, away_team_id, match_datetime, venue, referee_id, season_id)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        params = (
            data['home_team_id'],
            data['away_team_id'],
            data['match_datetime'],
            data.get('venue'),
            data.get('referee_id'),
            data['season_id']
        )

        match_id = db.execute_query(query, params)
        db.disconnect()

        return jsonify({
            'message': 'Match created successfully',
            'match_id': match_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/<int:match_id>/result', methods=['POST'])
@token_required
@role_required('Referee')
def enter_result(current_user, match_id):
    """Enter match result with events (referee only)"""
    try:
        data = request.get_json()

        if 'home_score' not in data or 'away_score' not in data:
            return jsonify({'error': 'home_score and away_score are required'}), 400

        db = Database()
        db.connect()

        # Check if match exists and referee is assigned
        match_query = "SELECT * FROM Matches WHERE match_id = %s"
        match = db.fetch_one(match_query, (match_id,))

        if not match:
            db.disconnect()
            return jsonify({'error': 'Match not found'}), 404

        # AUTHORIZATION: Check if current user is the assigned referee
        if match['referee_id'] != current_user['user_id']:
            db.disconnect()
            return jsonify({'error': 'Only the assigned referee can enter results for this match'}), 403

        # Delete existing events for this match (if updating)
        delete_events_query = "DELETE FROM Match_Events WHERE match_id = %s"
        db.execute_query(delete_events_query, (match_id,))

        # Insert new events (goals, yellow cards, red cards)
        events = data.get('events', [])
        for event in events:
            insert_event_query = """
                INSERT INTO Match_Events (match_id, player_id, event_type, minute)
                VALUES (%s, %s, %s, %s)
            """
            db.execute_query(insert_event_query, (
                match_id,
                event['player_id'],
                event['event_type'],
                event['minute']
            ))

        # Update player statistics based on events
        for event in events:
            if event['event_type'] in ('goal', 'penalty_goal'):
                update_player_query = """
                    UPDATE Players
                    SET goals_scored = goals_scored + 1
                    WHERE player_id = %s
                """
                db.execute_query(update_player_query, (event['player_id'],))
            elif event['event_type'] == 'yellow_card':
                update_player_query = """
                    UPDATE Players
                    SET yellow_cards = yellow_cards + 1
                    WHERE player_id = %s
                """
                db.execute_query(update_player_query, (event['player_id'],))
            elif event['event_type'] == 'red_card':
                update_player_query = """
                    UPDATE Players
                    SET red_cards = red_cards + 1
                    WHERE player_id = %s
                """
                db.execute_query(update_player_query, (event['player_id'],))

        # Check if result already exists
        result_query = "SELECT result_id FROM Match_Results WHERE match_id = %s"
        existing = db.fetch_one(result_query, (match_id,))

        if existing:
            # Update existing result
            update_query = """
                UPDATE Match_Results
                SET home_score = %s, away_score = %s, entry_time = CURRENT_TIMESTAMP
                WHERE match_id = %s
            """
            db.execute_query(update_query, (data['home_score'], data['away_score'], match_id))
        else:
            # Insert new result
            insert_query = """
                INSERT INTO Match_Results (match_id, home_score, away_score)
                VALUES (%s, %s, %s)
            """
            db.execute_query(insert_query, (match_id, data['home_score'], data['away_score']))

        # Update match status
        status_query = "UPDATE Matches SET match_status = 'completed' WHERE match_id = %s"
        db.execute_query(status_query, (match_id,))

        db.disconnect()

        return jsonify({'message': 'Match result and events entered successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/<int:match_id>/result/confirm', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer')
def confirm_result(current_user, match_id):
    """Confirm match result and update standings"""
    try:
        db = Database()
        db.connect()

        # Get match result
        result_query = """
            SELECT mr.*, m.home_team_id, m.away_team_id, m.season_id
            FROM Match_Results mr
            JOIN Matches m ON mr.match_id = m.match_id
            WHERE mr.match_id = %s
        """
        result = db.fetch_one(result_query, (match_id,))

        if not result:
            db.disconnect()
            return jsonify({'error': 'Match result not found'}), 404

        # Update confirmation
        confirm_query = """
            UPDATE Match_Results
            SET confirmed_by = %s, confirmation_time = CURRENT_TIMESTAMP
            WHERE match_id = %s
        """
        db.execute_query(confirm_query, (current_user['user_id'], match_id))

        # Update league standings
        home_score = result['home_score']
        away_score = result['away_score']

        # Determine win/draw/loss
        if home_score > away_score:
            # Home win
            home_points, away_points = 3, 0
            home_wins, away_wins = 1, 0
            home_draws, away_draws = 0, 0
            home_losses, away_losses = 0, 1
        elif home_score < away_score:
            # Away win
            home_points, away_points = 0, 3
            home_wins, away_wins = 0, 1
            home_draws, away_draws = 0, 0
            home_losses, away_losses = 1, 0
        else:
            # Draw
            home_points, away_points = 1, 1
            home_wins, away_wins = 0, 0
            home_draws, away_draws = 1, 1
            home_losses, away_losses = 0, 0

        # Update home team standings
        update_standings = """
            UPDATE League_Standings
            SET matches_played = matches_played + 1,
                wins = wins + %s,
                draws = draws + %s,
                losses = losses + %s,
                goals_for = goals_for + %s,
                goals_against = goals_against + %s,
                points = points + %s
            WHERE team_id = %s AND season_id = %s
        """

        db.execute_query(update_standings, (
            home_wins, home_draws, home_losses, home_score, away_score, home_points,
            result['home_team_id'], result['season_id']
        ))

        # Update away team standings
        db.execute_query(update_standings, (
            away_wins, away_draws, away_losses, away_score, home_score, away_points,
            result['away_team_id'], result['season_id']
        ))

        db.disconnect()

        return jsonify({'message': 'Result confirmed and standings updated'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/<int:match_id>/players', methods=['GET'])
def get_match_players(match_id):
    """Get all players from both teams in a match"""
    try:
        db = Database()
        db.connect()

        # Get match teams
        match_query = """
            SELECT home_team_id, away_team_id,
                   ht.team_name as home_team_name,
                   at.team_name as away_team_name
            FROM Matches m
            JOIN Teams ht ON m.home_team_id = ht.team_id
            JOIN Teams at ON m.away_team_id = at.team_id
            WHERE m.match_id = %s
        """
        match = db.fetch_one(match_query, (match_id,))

        if not match:
            db.disconnect()
            return jsonify({'error': 'Match not found'}), 404

        # Get players from both teams
        players_query = """
            SELECT player_id, player_name, jersey_number, position, team_id
            FROM Players
            WHERE team_id IN (%s, %s) AND status = 'active'
            ORDER BY team_id, jersey_number
        """
        players = db.execute_query(players_query, (match['home_team_id'], match['away_team_id']), fetch=True)
        db.disconnect()

        # Group by team
        home_players = [p for p in players if p['team_id'] == match['home_team_id']]
        away_players = [p for p in players if p['team_id'] == match['away_team_id']]

        return jsonify({
            'home_team': {
                'team_id': match['home_team_id'],
                'team_name': match['home_team_name'],
                'players': home_players
            },
            'away_team': {
                'team_id': match['away_team_id'],
                'team_name': match['away_team_name'],
                'players': away_players
            }
        }), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@matches_bp.route('/<int:match_id>', methods=['PUT'])
@token_required
@role_required('Admin', 'Organizer')
def update_match(current_user, match_id):
    """Update match details"""
    try:
        data = request.get_json()
        db = Database()
        db.connect()

        update_fields = []
        params = []

        allowed_fields = ['match_datetime', 'venue', 'referee_id', 'match_status']
        for field in allowed_fields:
            if field in data:
                update_fields.append(f"{field} = %s")
                params.append(data[field])

        if not update_fields:
            return jsonify({'error': 'No valid fields to update'}), 400

        params.append(match_id)
        query = f"UPDATE Matches SET {', '.join(update_fields)} WHERE match_id = %s"

        db.execute_query(query, tuple(params))
        db.disconnect()

        return jsonify({'message': 'Match updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
