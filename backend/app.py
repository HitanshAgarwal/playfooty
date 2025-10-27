from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os

# Import route modules
from routes.auth import auth_bp
from routes.users import users_bp
from routes.teams import teams_bp
from routes.players import players_bp
from routes.matches import matches_bp
from routes.seasons import seasons_bp
from routes.standings import standings_bp
from routes.match_stats import match_stats_bp
from routes.comments import comments_bp

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'dev-secret-key')

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(users_bp, url_prefix='/api/users')
app.register_blueprint(teams_bp, url_prefix='/api/teams')
app.register_blueprint(players_bp, url_prefix='/api/players')
app.register_blueprint(matches_bp, url_prefix='/api/matches')
app.register_blueprint(seasons_bp, url_prefix='/api/seasons')
app.register_blueprint(standings_bp, url_prefix='/api/standings')
app.register_blueprint(match_stats_bp, url_prefix='/api/matches')
app.register_blueprint(comments_bp, url_prefix='/api/matches')

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'PlayFooty API is running'}), 200

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(
        host='0.0.0.0',
        port=5001,  # Changed from 5000 (macOS AirPlay uses 5000)
        debug=os.getenv('FLASK_ENV') == 'development'
    )
