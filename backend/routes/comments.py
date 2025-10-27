from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database

comments_bp = Blueprint('comments', __name__)

@comments_bp.route('/<int:match_id>/comments', methods=['GET'])
def get_match_comments(match_id):
    """Get all comments for a specific match"""
    try:
        db = Database()
        db.connect()

        query = """
            SELECT mc.*,
                   u.username,
                   u.full_name,
                   u.user_role
            FROM Match_Comments mc
            JOIN Users u ON mc.user_id = u.user_id
            WHERE mc.match_id = %s
            ORDER BY mc.created_at DESC
        """
        comments = db.execute_query(query, (match_id,), fetch=True)
        db.disconnect()

        return jsonify(comments), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/<int:match_id>/comments', methods=['POST'])
@token_required
def add_comment(current_user, match_id):
    """Add a comment to a match (all authenticated users can comment)"""
    try:
        data = request.get_json()

        if 'comment_text' not in data or not data['comment_text'].strip():
            return jsonify({'error': 'Comment text is required'}), 400

        # Validate comment length
        if len(data['comment_text']) > 1000:
            return jsonify({'error': 'Comment is too long (max 1000 characters)'}), 400

        db = Database()
        db.connect()

        # Check if match exists
        match_query = "SELECT match_id FROM Matches WHERE match_id = %s"
        match = db.fetch_one(match_query, (match_id,))

        if not match:
            db.disconnect()
            return jsonify({'error': 'Match not found'}), 404

        # Insert comment
        insert_query = """
            INSERT INTO Match_Comments (match_id, user_id, comment_text)
            VALUES (%s, %s, %s)
        """
        comment_id = db.execute_query(insert_query, (
            match_id,
            current_user['user_id'],
            data['comment_text'].strip()
        ))

        # Fetch the newly created comment with user details
        comment_query = """
            SELECT mc.*,
                   u.username,
                   u.full_name,
                   u.user_role
            FROM Match_Comments mc
            JOIN Users u ON mc.user_id = u.user_id
            WHERE mc.comment_id = %s
        """
        comment = db.fetch_one(comment_query, (comment_id,))
        db.disconnect()

        return jsonify(comment), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@comments_bp.route('/<int:match_id>/comments/<int:comment_id>', methods=['DELETE'])
@token_required
def delete_comment(current_user, match_id, comment_id):
    """Delete a comment (Admin only or comment owner)"""
    try:
        db = Database()
        db.connect()

        # Get the comment
        comment_query = "SELECT * FROM Match_Comments WHERE comment_id = %s AND match_id = %s"
        comment = db.fetch_one(comment_query, (comment_id, match_id))

        if not comment:
            db.disconnect()
            return jsonify({'error': 'Comment not found'}), 404

        # Check authorization: Admin can delete any comment, users can delete their own
        if current_user['user_role'] != 'Admin' and comment['user_id'] != current_user['user_id']:
            db.disconnect()
            return jsonify({'error': 'Unauthorized to delete this comment'}), 403

        # Delete comment
        delete_query = "DELETE FROM Match_Comments WHERE comment_id = %s"
        db.execute_query(delete_query, (comment_id,))
        db.disconnect()

        return jsonify({'message': 'Comment deleted successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
