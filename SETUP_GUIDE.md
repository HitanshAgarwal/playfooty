# PlayFooty - Quick Setup Guide

## Step-by-Step Installation

### 1. Prerequisites Check

Make sure you have installed:
- [ ] Python 3.8+ (`python3 --version`)
- [ ] Node.js 16+ (`node --version`)
- [ ] MySQL 8.0+ (`mysql --version`)
- [ ] Git (optional, for version control)

### 2. Database Setup (5 minutes)

```bash
# Start MySQL (if not running)
# On macOS:
brew services start mysql
# On Linux:
sudo systemctl start mysql
# On Windows: Start MySQL from Services

# Login to MySQL
mysql -u root -p

# Create database and user (optional)
CREATE DATABASE PlayFooty;
CREATE USER 'playfooty'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON PlayFooty.* TO 'playfooty'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Run schema file
mysql -u root -p PlayFooty < backend/database/schema.sql

# Load sample data (optional but recommended)
mysql -u root -p PlayFooty < backend/database/seed_data.sql
```

### 3. Backend Setup (5 minutes)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env file with your database credentials
# Use nano, vim, or any text editor:
nano .env
```

**Update .env with your settings:**
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=PlayFooty
JWT_SECRET_KEY=your_random_secret_key_here_make_it_long
FLASK_ENV=development
```

```bash
# Test backend
python app.py
# Should see: "Running on http://0.0.0.0:5000"
# Press Ctrl+C to stop
```

### 4. Frontend Setup (5 minutes)

```bash
# Open new terminal window
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
# This may take 2-3 minutes

# Start development server
npm run dev
# Should see: "Local: http://localhost:3000"
```

### 5. Verify Installation

1. Open browser to `http://localhost:3000`
2. You should see the PlayFooty login page
3. Use demo credentials:
   - Username: `admin`
   - Password: `password`

### 6. Quick Start Script (Alternative)

Instead of steps 3-4, you can use the quick start script:

```bash
# Make script executable (first time only)
chmod +x start.sh

# Run the script
./start.sh
```

This will start both backend and frontend automatically.

## Common Issues & Solutions

### Issue: "Can't connect to MySQL server"
**Solution:**
- Check if MySQL is running: `mysql.server status` (macOS) or `sudo systemctl status mysql` (Linux)
- Verify credentials in `.env` file
- Check if database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Issue: "Port 5000 already in use"
**Solution:**
- Kill process using port: `lsof -ti:5000 | xargs kill -9`
- Or change port in `backend/app.py`: `app.run(port=5001)`

### Issue: "Port 3000 already in use"
**Solution:**
- Change port in `frontend/vite.config.js`: `port: 3001`

### Issue: "Module not found" errors in Python
**Solution:**
- Ensure virtual environment is activated: `source venv/bin/activate`
- Reinstall requirements: `pip install -r requirements.txt`

### Issue: "npm install" fails
**Solution:**
- Clear npm cache: `npm cache clean --force`
- Delete node_modules: `rm -rf node_modules`
- Try again: `npm install`

### Issue: CORS errors in browser
**Solution:**
- Check that Flask-CORS is installed: `pip show Flask-CORS`
- Verify backend is running on port 5000
- Check proxy settings in `frontend/vite.config.js`

## Testing the Application

### 1. Test Authentication
- Go to `http://localhost:3000/login`
- Login with: admin / password
- Should redirect to dashboard

### 2. Test Teams
- Click "Teams" in navigation
- Should see "Thunder FC" and "Lightning United"
- Click on a team to view details and roster

### 3. Test Matches
- Click "Matches" in navigation
- Should see scheduled matches
- Filter by status

### 4. Test Standings
- Click "Standings" in navigation
- Should see league table with teams, points, and statistics

### 5. Test API Directly
```bash
# Health check
curl http://localhost:5000/api/health

# Get teams (no auth needed)
curl http://localhost:5000/api/teams

# Login and get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

## Demo User Accounts

| Username | Password | Role | Capabilities |
|----------|----------|------|--------------|
| admin | password | Admin | Full access |
| organizer1 | password | Organizer | Manage seasons, teams, matches |
| manager1 | password | Team Manager | Manage Thunder FC |
| manager2 | password | Team Manager | Manage Lightning United |
| referee1 | password | Referee | Enter match scores |
| fan1 | password | Fan | View-only access |

## Next Steps

1. **Explore Features**: Login with different roles to see permission differences
2. **Add Data**: Create new teams, players, and matches
3. **Run Queries**: Execute sample queries from `backend/database/sample_queries.sql`
4. **Customize**: Modify colors in `frontend/tailwind.config.js`
5. **Add Features**: Extend the application with new functionality

## Development Workflow

### Making Changes

**Backend:**
```bash
cd backend
source venv/bin/activate
# Make changes to Python files
# Flask will auto-reload in development mode
```

**Frontend:**
```bash
cd frontend
# Make changes to React files
# Vite will hot-reload automatically
```

### Database Changes
```bash
# After modifying schema.sql
mysql -u root -p PlayFooty < backend/database/schema.sql

# To reset database completely
mysql -u root -p -e "DROP DATABASE PlayFooty; CREATE DATABASE PlayFooty;"
mysql -u root -p PlayFooty < backend/database/schema.sql
mysql -u root -p PlayFooty < backend/database/seed_data.sql
```

## Production Deployment

### Backend
```bash
# Use production WSGI server
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend
```bash
# Build for production
npm run build

# Serve with nginx, Apache, or any static file server
# Built files will be in frontend/dist/
```

## Getting Help

- Check the main [README.md](README.md) for detailed documentation
- Review API endpoints in README
- Check database schema in `backend/database/schema.sql`
- Run sample queries from `backend/database/sample_queries.sql`

## Success Checklist

- [ ] Database created and seeded
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with demo credentials
- [ ] Can view teams and players
- [ ] Can view matches and standings
- [ ] API responds to health check

**If all items are checked, you're ready to go! 🎉**
