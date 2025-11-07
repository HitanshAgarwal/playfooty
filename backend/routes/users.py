from flask import Blueprint, request, jsonify
from middleware.auth import token_required, role_required
from database.db import Database
from werkzeug.security import generate_password_hash, check_password_hash

users_bp = Blueprint('users', __name__)

@users_bp.route('/', methods=['GET'])
@token_required
def get_users(current_user):
    """Get all users or filter by role"""
    try:
        db = Database()
        db.connect()

        role = request.args.get('role')

        if role:
            query = "SELECT user_id, username, email, full_name, phone, user_role, registration_date FROM Users WHERE user_role = %s"
            users = db.execute_query(query, (role,), fetch=True)
        else:
            query = "SELECT user_id, username, email, full_name, phone, user_role, registration_date FROM Users"
            users = db.execute_query(query, fetch=True)

        db.disconnect()

        return jsonify(users), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@users_bp.route('/<int:user_id>', methods=['GET'])
@token_required
def get_user(current_user, user_id):
    """Get user by ID"""
    try:
        db = Database()
        db.connect()

        query = "SELECT user_id, username, email, full_name, phone, user_role, registration_date FROM Users WHERE user_id = %s"
        user = db.fetch_one(query, (user_id,))
        db.disconnect()

        if not user:
            return jsonify({'error': 'User not found'}), 404

        return jsonify(user), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@users_bp.route('/<int:user_id>', methods=['PUT'])
@token_required
def update_user(current_user, user_id):
    """Update user details"""
    try:
        # Users can only update their own profile unless they're admin
        if current_user['user_id'] != user_id and current_user['user_role'] != 'Admin':
            return jsonify({'error': 'Unauthorized'}), 403

        data = request.get_json()
        db = Database()
        db.connect()

        # Build update query dynamically
        update_fields = []
        params = []

        # Admin can update user_role, others cannot
        if current_user['user_role'] == 'Admin':
            allowed_fields = ['full_name', 'phone', 'email', 'user_role']
        else:
            allowed_fields = ['full_name', 'phone', 'email']

        for field in allowed_fields:
            if field in data:
                update_fields.append(f"{field} = %s")
                params.append(data[field])

        if not update_fields:
            return jsonify({'error': 'No valid fields to update'}), 400

        params.append(user_id)
        query = f"UPDATE Users SET {', '.join(update_fields)} WHERE user_id = %s"

        db.execute_query(query, tuple(params))
        db.disconnect()

        return jsonify({'message': 'User updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@users_bp.route('/<int:user_id>', methods=['DELETE'])
@token_required
@role_required('Admin')
def delete_user(current_user, user_id):
    """Delete a user (Admin only)"""
    try:
        # Prevent deleting yourself
        if current_user['user_id'] == user_id:
            return jsonify({'error': 'Cannot delete your own account'}), 400

        db = Database()
        db.connect()

        query = "DELETE FROM Users WHERE user_id = %s"
        db.execute_query(query, (user_id,))
        db.disconnect()

        return jsonify({'message': 'User deleted successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@users_bp.route('/<int:user_id>/password', methods=['PUT'])
@token_required
def update_password(current_user, user_id):
    """Update user password"""
    try:
        # Users can only update their own password unless they're admin
        if current_user['user_id'] != user_id and current_user['user_role'] != 'Admin':
            return jsonify({'error': 'Unauthorized'}), 403

        data = request.get_json()

        # Validate required fields
        if not data.get('current_password') or not data.get('new_password'):
            return jsonify({'error': 'Current password and new password are required'}), 400

        # Validate new password length
        if len(data['new_password']) < 6:
            return jsonify({'error': 'New password must be at least 6 characters'}), 400

        db = Database()
        db.connect()

        # Get current password hash
        query = "SELECT password_hash FROM Users WHERE user_id = %s"
        user = db.fetch_one(query, (user_id,))

        if not user:
            db.disconnect()
            return jsonify({'error': 'User not found'}), 404

        # Verify current password
        if not check_password_hash(user['password_hash'], data['current_password']):
            db.disconnect()
            return jsonify({'error': 'Current password is incorrect'}), 400

        # Update password
        new_password_hash = generate_password_hash(data['new_password'])
        update_query = "UPDATE Users SET password_hash = %s WHERE user_id = %s"
        db.execute_query(update_query, (new_password_hash, user_id))
        db.disconnect()

        return jsonify({'message': 'Password updated successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500
