from flask import Blueprint, request, jsonify
import jwt
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash, check_password_hash
import os
from database.db import Database

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['username', 'password', 'email', 'full_name', 'user_role']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400

        # Hash password
        password_hash = generate_password_hash(data['password'])

        # Insert user into database
        db = Database()
        db.connect()

        query = """
            INSERT INTO Users (username, password_hash, email, full_name, phone, user_role)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        params = (
            data['username'],
            password_hash,
            data['email'],
            data['full_name'],
            data.get('phone', None),
            data['user_role']
        )

        user_id = db.execute_query(query, params)
        db.disconnect()

        return jsonify({
            'message': 'User registered successfully',
            'user_id': user_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user and return JWT token"""
    try:
        data = request.get_json()

        if not data.get('username') or not data.get('password'):
            return jsonify({'error': 'Username and password required'}), 400

        # Get user from database
        db = Database()
        db.connect()

        query = "SELECT * FROM Users WHERE username = %s"
        user = db.fetch_one(query, (data['username'],))
        db.disconnect()

        if not user:
            return jsonify({'error': 'Invalid credentials'}), 401

        # Check password
        if not check_password_hash(user['password_hash'], data['password']):
            return jsonify({'error': 'Invalid credentials'}), 401

        # Generate JWT token
        token = jwt.encode({
            'user_id': user['user_id'],
            'username': user['username'],
            'user_role': user['user_role'],
            'exp': datetime.utcnow() + timedelta(days=7)
        }, os.getenv('JWT_SECRET_KEY', 'dev-secret-key'), algorithm='HS256')

        return jsonify({
            'token': token,
            'user': {
                'user_id': user['user_id'],
                'username': user['username'],
                'email': user['email'],
                'full_name': user['full_name'],
                'user_role': user['user_role']
            }
        }), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/verify', methods=['GET'])
def verify_token():
    """Verify if token is valid"""
    try:
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            token = auth_header.split(" ")[1]

        if not token:
            return jsonify({'valid': False}), 401

        data = jwt.decode(
            token,
            os.getenv('JWT_SECRET_KEY', 'dev-secret-key'),
            algorithms=["HS256"]
        )

        # Fetch full user data from database
        db = Database()
        db.connect()
        query = "SELECT user_id, username, email, full_name, user_role FROM Users WHERE user_id = %s"
        user = db.fetch_one(query, (data['user_id'],))
        db.disconnect()

        if not user:
            return jsonify({'valid': False, 'error': 'User not found'}), 401

        return jsonify({
            'valid': True,
            'user': {
                'user_id': user['user_id'],
                'username': user['username'],
                'email': user['email'],
                'full_name': user['full_name'],
                'user_role': user['user_role']
            }
        }), 200

    except jwt.ExpiredSignatureError:
        return jsonify({'valid': False, 'error': 'Token expired'}), 401
    except jwt.InvalidTokenError:
        return jsonify({'valid': False, 'error': 'Invalid token'}), 401
