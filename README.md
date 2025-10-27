# PlayFooty - Football League Management System

A full-stack web application for managing amateur and semi-professional football leagues. Built with React, Tailwind CSS, Python Flask, and MySQL.

## Team Members
- Hitansh Agarwal (230957218)
- Raahat Arora (230957216)

## Features

### Core Functionality
- **User Authentication**: Role-based access control (Admin, Organizer, Team Manager, Referee, Fan)
- **Team Management**: Register and manage teams with up to 25 players per season
- **Player Management**: Track player details, positions, jersey numbers, and status
- **Match Scheduling**: Create and manage matches with conflict detection
- **Match Results**: Referees can enter scores, organizers confirm results
- **League Standings**: Automatic calculation and updating of standings
- **Notifications**: System for match updates and rescheduling
- **Public Views**: Read-only access for fixtures and standings

### Technical Features
- JWT-based authentication
- RESTful API design
- Responsive UI with Tailwind CSS
- Role-based route protection
- MySQL database with proper constraints and indexes
- Automatic standings calculation

## Tech Stack

### Frontend
- React 18
- React Router 6
- Tailwind CSS 3
- Axios
- Vite

### Backend
- Python 3.x
- Flask
- MySQL
- JWT Authentication
- bcrypt password hashing

## Project Structure

```
playfooty/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment variables template
│   ├── database/
│   │   ├── db.py             # Database connection handler
│   │   ├── schema.sql        # Database schema
│   │   └── seed_data.sql     # Sample data
│   ├── middleware/
│   │   └── auth.py           # JWT authentication middleware
│   └── routes/
│       ├── auth.py           # Authentication routes
│       ├── users.py          # User management routes
│       ├── teams.py          # Team management routes
│       ├── players.py        # Player management routes
│       ├── matches.py        # Match management routes
│       ├── seasons.py        # Season management routes
│       ├── standings.py      # League standings routes
│       └── notifications.py  # Notification routes
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Main React component
│   │   ├── main.jsx          # React entry point
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── components/
│   │   │   ├── Layout.jsx    # Main layout with navbar
│   │   │   └── PrivateRoute.jsx  # Protected route component
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── Register.jsx
│   │       ├── Dashboard.jsx
│   │       ├── Teams.jsx
│   │       ├── TeamDetail.jsx
│   │       ├── Players.jsx
│   │       ├── Matches.jsx
│   │       ├── MatchDetail.jsx
│   │       ├── Standings.jsx
│   │       └── Profile.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- MySQL 8.0 or higher
- npm or yarn

### 1. Clone the Repository
```bash
cd /Users/aech/Developer/playfooty
```

### 2. Database Setup

1. Start MySQL server

2. Create the database and tables:
```bash
mysql -u root -p < backend/database/schema.sql
```

3. (Optional) Load sample data:
```bash
mysql -u root -p < backend/database/seed_data.sql
```

### 3. Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Update `.env` with your configuration:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=PlayFooty
JWT_SECRET_KEY=your_secret_key_here
FLASK_ENV=development
```

6. Run the Flask server:
```bash
python app.py
```

Backend will run on `http://localhost:5000`

### 4. Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Usage

### Demo Credentials

After loading the sample data, you can use these credentials:

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | password |
| Organizer | organizer1 | password |
| Team Manager | manager1 | password |
| Team Manager | manager2 | password |
| Referee | referee1 | password |
| Fan | fan1 | password |

### User Roles & Permissions

1. **Admin**
   - Full system access
   - User management
   - Create/manage seasons
   - All organizer permissions

2. **Organizer**
   - Create and manage seasons
   - Create and manage teams
   - Schedule matches
   - Confirm match results
   - Update league standings

3. **Team Manager**
   - Manage their team information
   - Add/remove players (max 25 per season)
   - View team statistics

4. **Referee**
   - Enter match scores for assigned matches
   - Update match status

5. **Fan**
   - View teams, players, matches
   - View league standings
   - Read-only access to public information

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Users
- `GET /api/users` - Get all users (with filters)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user

### Teams
- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get team by ID
- `POST /api/teams` - Create team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Players
- `GET /api/players` - Get all players
- `GET /api/players/:id` - Get player by ID
- `POST /api/players` - Create player
- `PUT /api/players/:id` - Update player
- `DELETE /api/players/:id` - Delete player

### Matches
- `GET /api/matches` - Get all matches (with filters)
- `GET /api/matches/:id` - Get match by ID
- `POST /api/matches` - Create match
- `PUT /api/matches/:id` - Update match
- `POST /api/matches/:id/result` - Enter match result (Referee only)
- `POST /api/matches/:id/result/confirm` - Confirm result (Organizer/Admin)

### Seasons
- `GET /api/seasons` - Get all seasons
- `GET /api/seasons/:id` - Get season by ID
- `POST /api/seasons` - Create season
- `PUT /api/seasons/:id` - Update season

### Standings
- `GET /api/standings` - Get league standings
- `GET /api/standings/team/:id` - Get team standing

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

## Database Schema

The system uses 8 main tables:

1. **Users** - User accounts and authentication
2. **Seasons** - Football seasons
3. **Teams** - Teams registered for seasons
4. **Players** - Player information
5. **Matches** - Match schedule and details
6. **Match_Results** - Match scores and outcomes
7. **League_Standings** - Calculated standings
8. **Notifications** - User notifications

See `backend/database/schema.sql` for complete schema details.

## Key Features Implementation

### Automatic Standings Calculation
When a match result is confirmed:
1. Goals for/against are updated
2. Wins/draws/losses are calculated
3. Points are awarded (Win: 3, Draw: 1, Loss: 0)
4. Goal difference is calculated
5. Standings are ranked by: Points → Goal Difference → Goals For

### Conflict Detection
The system prevents:
- Teams playing multiple matches at the same time
- Teams playing against themselves
- Duplicate jersey numbers within a team

### Team Player Limit
Each team can have a maximum of 25 players per season, enforced at the database and application level.

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
# Set environment to production in .env
FLASK_ENV=production
```

## Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check `.env` credentials
- Ensure database `PlayFooty` exists

### Port Already in Use
- Backend: Change port in `app.py`
- Frontend: Change port in `vite.config.js`

### CORS Errors
- Ensure Flask-CORS is installed
- Check CORS configuration in `app.py`

## Future Enhancements

- Player statistics tracking
- Match commentary/live updates
- Team formation builder
- Tournament bracket system
- Mobile app
- Email notifications
- Advanced analytics and reports
- Social media integration

## License

This project is an educational assignment for DBMS course.

## Contact

For questions or issues, please contact:
- Hitansh Agarwal: hitansh@example.com
- Raahat Arora: raahat@example.com
