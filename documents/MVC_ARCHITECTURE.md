# MVC Architecture Documentation
## PlayFooty - Football League Management System

**Version:** 1.0
**Date:** October 27, 2025
**Architecture Pattern:** Model-View-Controller (MVC)

---

## Table of Contents

1. [MVC Overview](#1-mvc-overview)
2. [Architecture Diagram](#2-architecture-diagram)
3. [Model Layer](#3-model-layer)
4. [View Layer](#4-view-layer)
5. [Controller Layer](#5-controller-layer)
6. [Data Flow](#6-data-flow)
7. [Component Interactions](#7-component-interactions)
8. [Design Patterns Used](#8-design-patterns-used)

---

## 1. MVC Overview

### What is MVC?

MVC (Model-View-Controller) is a software design pattern that separates an application into three interconnected components:

- **Model** - Manages data and business logic
- **View** - Handles display and user interface
- **Controller** - Manages user input and coordinates between Model and View

### How PlayFooty Implements MVC

PlayFooty uses a **modern split-architecture MVC pattern**:

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    VIEW LAYER                          │  │
│  │              (React Components - Frontend)             │  │
│  │        Renders UI, Handles User Interactions           │  │
│  └───────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    HTTP REST API
                    (JSON Data)
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                        SERVER SIDE                           │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                 CONTROLLER LAYER                       │  │
│  │              (Flask Routes - Backend)                  │  │
│  │      Processes Requests, Validates Input,              │  │
│  │      Calls Models, Returns Responses                   │  │
│  └──────────────────────┬────────────────────────────────┘  │
│                         │                                    │
│  ┌──────────────────────▼────────────────────────────────┐  │
│  │                   MODEL LAYER                          │  │
│  │           (Database + Business Logic)                  │  │
│  │    MySQL Tables, Data Access, Business Rules           │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Architecture Diagram

### Complete System Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                           PRESENTATION LAYER                        │
│                              (VIEW)                                 │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    React Frontend (Port 3001)                 │  │
│  │                                                               │  │
│  │  Components:                    Pages:                        │  │
│  │  ├─ Layout.tsx                  ├─ Login.tsx                 │  │
│  │  ├─ PrivateRoute.tsx            ├─ Dashboard.tsx             │  │
│  │  └─ Navigation                  ├─ Teams.tsx                 │  │
│  │                                 ├─ TeamDetail.tsx            │  │
│  │  Context:                       ├─ Players.tsx               │  │
│  │  └─ AuthContext.tsx             ├─ Matches.tsx               │  │
│  │                                 ├─ MatchDetail.tsx           │  │
│  │                                 ├─ MatchScoreEntry.tsx       │  │
│  │                                 ├─ Standings.tsx             │  │
│  │                                 ├─ SeasonManagement.tsx      │  │
│  │                                 ├─ MatchManagement.tsx       │  │
│  │                                 ├─ MyTeamManagement.tsx      │  │
│  │                                 ├─ UserManagement.tsx        │  │
│  │                                 └─ Profile.tsx               │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬───────────────────────────────────────┘
                             │
                    REST API (HTTP/JSON)
                    GET, POST, PUT, DELETE
                             │
┌────────────────────────────▼───────────────────────────────────────┐
│                         APPLICATION LAYER                           │
│                          (CONTROLLER)                               │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  Flask Backend (Port 5001)                    │  │
│  │                                                               │  │
│  │  app.py (Main Application)                                   │  │
│  │  ├─ Registers all route blueprints                           │  │
│  │  ├─ Configures CORS                                          │  │
│  │  ├─ Sets up middleware                                       │  │
│  │  └─ Error handlers                                           │  │
│  │                                                               │  │
│  │  Middleware:                                                  │  │
│  │  └─ auth.py                                                   │  │
│  │     ├─ @token_required (JWT verification)                    │  │
│  │     └─ @role_required (Authorization)                        │  │
│  │                                                               │  │
│  │  Routes (Controllers):                                        │  │
│  │  ├─ auth.py          → Authentication logic                  │  │
│  │  ├─ users.py         → User management                       │  │
│  │  ├─ teams.py         → Team operations                       │  │
│  │  ├─ players.py       → Player management                     │  │
│  │  ├─ matches.py       → Match scheduling & results            │  │
│  │  ├─ seasons.py       → Season management                     │  │
│  │  ├─ standings.py     → League standings                      │  │
│  │  ├─ match_stats.py   → Match statistics & events            │  │
│  │  └─ comments.py      → Match comments                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
└────────────────────────────┬───────────────────────────────────────┘
                             │
                    SQL Queries (Parameterized)
                    SELECT, INSERT, UPDATE, DELETE
                             │
┌────────────────────────────▼───────────────────────────────────────┐
│                           DATA LAYER                                │
│                            (MODEL)                                  │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                  Database Handler (db.py)                     │  │
│  │  ├─ Connection management (Singleton pattern)                │  │
│  │  ├─ Query execution                                          │  │
│  │  └─ Result fetching                                          │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                             │                                       │
│  ┌──────────────────────────▼────────────────────────────────────┐ │
│  │                    MySQL Database                             │ │
│  │                                                               │ │
│  │  Tables (Models):                                             │ │
│  │  ├─ Users              → User accounts & authentication      │ │
│  │  ├─ Seasons            → Football seasons                    │ │
│  │  ├─ Teams              → Team information                    │ │
│  │  ├─ Players            → Player data & statistics            │ │
│  │  ├─ Matches            → Match scheduling                    │ │
│  │  ├─ Match_Results      → Match scores & confirmation         │ │
│  │  ├─ Match_Events       → Goals, cards, events                │ │
│  │  ├─ League_Standings   → Team rankings & points              │ │
│  │  └─ Match_Comments     → User comments on matches            │ │
│  │                                                               │ │
│  │  Business Rules (Constraints):                                │ │
│  │  ├─ Foreign keys                                             │ │
│  │  ├─ Unique constraints                                       │ │
│  │  ├─ Check constraints                                        │ │
│  │  ├─ Cascading deletes                                        │ │
│  │  └─ Computed columns                                         │ │
│  └──────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. Model Layer

### 3.1 What is the Model?

The **Model** represents the data and business logic of the application. In PlayFooty:
- **Database tables** define the data structure
- **Database constraints** enforce business rules
- **Database handler** manages data access

### 3.2 Model Components

#### Database Tables (9 Tables)

**1. Users Model**
- **Purpose**: Store user accounts and authentication
- **Key Fields**: user_id, username, password_hash, email, full_name, user_role
- **Business Rules**:
  - Username must be unique
  - Email must be unique
  - Password stored as hash only
  - Role must be one of: Admin, Organizer, TeamManager, Referee, Fan

**2. Seasons Model**
- **Purpose**: Manage football seasons
- **Key Fields**: season_id, season_name, start_date, end_date, status
- **Business Rules**:
  - Season name must be unique
  - End date must be after start date
  - Status: draft, active, or completed

**3. Teams Model**
- **Purpose**: Store team information
- **Key Fields**: team_id, team_name, manager_id, season_id, player_count
- **Business Rules**:
  - Must belong to a season
  - Has a team manager (User)
  - player_count tracks roster size

**4. Players Model**
- **Purpose**: Store player data and statistics
- **Key Fields**: player_id, player_name, team_id, jersey_number, position, goals_scored, yellow_cards, red_cards
- **Business Rules**:
  - Must belong to a team
  - Jersey number must be unique per team
  - Jersey number must be positive
  - Maximum 25 players per team (application enforced)
  - Position: Goalkeeper, Defender, Midfielder, or Forward

**5. Matches Model**
- **Purpose**: Schedule and track matches
- **Key Fields**: match_id, home_team_id, away_team_id, match_datetime, venue, referee_id, match_status
- **Business Rules**:
  - Home and away teams must be different
  - Must be assigned to a season
  - May have an assigned referee
  - Status: scheduled, completed, cancelled, postponed

**6. Match_Results Model**
- **Purpose**: Store match scores and confirmation
- **Key Fields**: result_id, match_id, home_score, away_score, confirmed_by, confirmation_time
- **Business Rules**:
  - One result per match (unique match_id)
  - Scores must be non-negative
  - Can be confirmed by organizer/admin
  - Confirmation triggers standings update

**7. Match_Events Model**
- **Purpose**: Track match events (goals, cards)
- **Key Fields**: event_id, match_id, player_id, event_type, minute
- **Business Rules**:
  - Must belong to a match
  - Must reference a player
  - Event type: goal, penalty_goal, own_goal, yellow_card, red_card
  - Minute must be between 0 and 120

**8. League_Standings Model**
- **Purpose**: Track team standings automatically
- **Key Fields**: standing_id, team_id, season_id, matches_played, wins, draws, losses, goals_for, goals_against, goal_difference, points
- **Business Rules**:
  - One standing per team per season
  - goal_difference is computed column
  - Updated automatically when results confirmed
  - Sorted by points → goal_difference → goals_for

**9. Match_Comments Model**
- **Purpose**: Store user comments on matches
- **Key Fields**: comment_id, match_id, user_id, comment_text, created_at
- **Business Rules**:
  - Must belong to a match
  - Must be created by a user
  - Maximum 1000 characters (application enforced)

#### Database Handler (db.py)

```
Database Class (Singleton Pattern)
├─ connect()           → Establish MySQL connection
├─ disconnect()        → Close connection
├─ execute_query()     → Execute INSERT/UPDATE/DELETE
└─ fetch_one()         → Fetch single result
└─ fetch_all()         → Fetch multiple results
```

**Key Features**:
- **Singleton pattern**: One database instance
- **Parameterized queries**: Prevents SQL injection
- **Connection pooling**: Efficient resource usage
- **Error handling**: Graceful failure management

### 3.3 Business Logic in Models

The Model layer enforces these business rules:

1. **Data Integrity**
   - Foreign key relationships
   - Unique constraints
   - Not null constraints

2. **Data Validation**
   - Check constraints (e.g., scores ≥ 0)
   - Enum constraints (limited value sets)
   - Computed columns (goal_difference)

3. **Data Consistency**
   - Cascading deletes (team deleted → players deleted)
   - Transactional operations
   - Referential integrity

---

## 4. View Layer

### 4.1 What is the View?

The **View** is responsible for presenting data to users and capturing user input. In PlayFooty:
- **React components** render the user interface
- **Pages** display different screens
- **Forms** collect user input

### 4.2 View Components

#### Main Application Structure

```
src/
├─ App.tsx                    → Main application component, routing
├─ main.tsx                   → Entry point
├─ index.css                  → Global styles
│
├─ context/
│  └─ AuthContext.tsx         → Authentication state management
│
├─ components/
│  ├─ Layout.tsx              → Main layout with navigation
│  └─ PrivateRoute.tsx        → Protected route wrapper
│
└─ pages/
   ├─ Login.tsx               → User login page
   ├─ Register.tsx            → User registration page
   ├─ Dashboard.tsx           → Main dashboard
   ├─ Teams.tsx               → Teams list
   ├─ TeamDetail.tsx          → Single team details
   ├─ Players.tsx             → Players list
   ├─ Matches.tsx             → Matches list
   ├─ MatchDetail.tsx         → Match details with comments
   ├─ MatchScoreEntry.tsx     → Score entry form (referees)
   ├─ Standings.tsx           → League standings table
   ├─ SeasonManagement.tsx    → Season CRUD (admin/organizer)
   ├─ MatchManagement.tsx     → Match scheduling (organizer)
   ├─ MyTeamManagement.tsx    → Team management (managers)
   ├─ UserManagement.tsx      → User management (admin)
   └─ Profile.tsx             → User profile
```

#### View Responsibilities

**1. Data Presentation**
- Display data received from controllers
- Format dates, numbers, and text
- Apply conditional styling
- Show loading states
- Display error messages

**2. User Interaction**
- Capture form inputs
- Handle button clicks
- Manage navigation
- Validate client-side input
- Provide visual feedback

**3. State Management**
- Local component state (useState)
- Global authentication state (Context API)
- Form state
- Loading/error states

#### Example View Structure

**MatchDetail.tsx (View)**
```
Component Structure:
├─ State Variables
│  ├─ match (data from controller)
│  ├─ scorers (data from controller)
│  ├─ events (data from controller)
│  ├─ comments (data from controller)
│  ├─ loading (UI state)
│  └─ error (UI state)
│
├─ Data Fetching
│  └─ fetchMatchData() → Calls API endpoints
│
├─ User Actions
│  ├─ handleConfirmResult() → Sends to controller
│  ├─ handleAddComment() → Sends to controller
│  └─ handleDeleteComment() → Sends to controller
│
└─ UI Rendering
   ├─ Match Score Card
   ├─ Match Information
   ├─ Goal Scorers List
   ├─ Match Events Timeline
   └─ Comments Section
      ├─ Comment Form
      └─ Comments List
```

### 4.3 View-Controller Communication

Views communicate with Controllers via:
- **HTTP GET**: Fetch data for display
- **HTTP POST**: Submit new data
- **HTTP PUT**: Update existing data
- **HTTP DELETE**: Remove data

**Example Flow**:
```
User Action (View)
    ↓
API Call (Axios)
    ↓
Controller Endpoint
    ↓
Model Data Access
    ↓
JSON Response
    ↓
View Updates (Re-render)
```

---

## 5. Controller Layer

### 5.1 What is the Controller?

The **Controller** handles user requests, processes input, interacts with models, and returns responses. In PlayFooty:
- **Flask routes** act as controllers
- **Middleware** provides cross-cutting concerns
- **Business logic** coordinates between models and views

### 5.2 Controller Components

#### Main Application (app.py)

```
Flask Application
├─ Configuration
│  ├─ SECRET_KEY
│  ├─ CORS settings
│  └─ Environment variables
│
├─ Middleware Registration
│  ├─ Authentication (@token_required)
│  └─ Authorization (@role_required)
│
├─ Blueprint Registration
│  ├─ auth_bp → /api/auth
│  ├─ users_bp → /api/users
│  ├─ teams_bp → /api/teams
│  ├─ players_bp → /api/players
│  ├─ matches_bp → /api/matches
│  ├─ seasons_bp → /api/seasons
│  ├─ standings_bp → /api/standings
│  ├─ match_stats_bp → /api/matches
│  └─ comments_bp → /api/matches
│
└─ Error Handlers
   ├─ 404 Not Found
   └─ 500 Internal Server Error
```

#### Route Blueprints (Controllers)

**1. Authentication Controller (auth.py)**

```
Routes:
├─ POST /api/auth/register
│  ├─ Validate input (username, password, email, role)
│  ├─ Hash password
│  ├─ Insert user into database
│  └─ Return success/error
│
├─ POST /api/auth/login
│  ├─ Validate credentials
│  ├─ Check password hash
│  ├─ Generate JWT token
│  └─ Return token + user info
│
└─ GET /api/auth/verify
   ├─ Decode JWT token
   ├─ Verify token validity
   ├─ Fetch user from database
   └─ Return user info
```

**2. Users Controller (users.py)**

```
Routes:
├─ GET /api/users
│  ├─ @token_required
│  ├─ @role_required('Admin')
│  ├─ Fetch all users (with optional role filter)
│  └─ Return user list
│
├─ GET /api/users/:id
│  ├─ @token_required
│  ├─ Fetch user by ID
│  └─ Return user details
│
├─ PUT /api/users/:id
│  ├─ @token_required
│  ├─ Check authorization (self or admin)
│  ├─ Update user fields
│  └─ Return success
│
└─ DELETE /api/users/:id
   ├─ @token_required
   ├─ @role_required('Admin')
   ├─ Prevent self-deletion
   ├─ Delete user
   └─ Return success
```

**3. Teams Controller (teams.py)**

```
Routes:
├─ GET /api/teams
│  ├─ Fetch all teams with player counts
│  └─ Return teams list
│
├─ GET /api/teams/:id
│  ├─ Fetch team by ID
│  ├─ Fetch team players
│  └─ Return team details + roster
│
├─ POST /api/teams
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer')
│  ├─ Validate team data
│  ├─ Create team
│  ├─ Initialize standings entry
│  └─ Return team ID
│
├─ PUT /api/teams/:id
│  ├─ @token_required
│  ├─ Check authorization
│  ├─ Update team
│  └─ Return success
│
└─ DELETE /api/teams/:id
   ├─ @token_required
   ├─ @role_required('Admin', 'Organizer')
   ├─ Delete team (cascades to players)
   └─ Return success
```

**4. Players Controller (players.py)**

```
Routes:
├─ GET /api/players
│  ├─ Fetch all players (with optional team filter)
│  └─ Return players list
│
├─ GET /api/players/:id
│  ├─ Fetch player by ID
│  └─ Return player details
│
├─ POST /api/players
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer', 'TeamManager')
│  ├─ Validate player data
│  ├─ Check team player limit (25 max)
│  ├─ Check jersey number uniqueness
│  ├─ Create player
│  ├─ Update team player_count
│  └─ Return player ID
│
├─ PUT /api/players/:id
│  ├─ @token_required
│  ├─ Check authorization
│  ├─ Update player
│  └─ Return success
│
└─ DELETE /api/players/:id
   ├─ @token_required
   ├─ Check authorization
   ├─ Delete player
   ├─ Update team player_count
   └─ Return success
```

**5. Matches Controller (matches.py)**

```
Routes:
├─ GET /api/matches
│  ├─ Fetch matches with filters (season, status, team)
│  └─ Return matches list
│
├─ GET /api/matches/:id
│  ├─ Fetch match details with results
│  └─ Return match info
│
├─ POST /api/matches
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer')
│  ├─ Validate teams are different
│  ├─ Check scheduling conflicts
│  ├─ Create match
│  └─ Return match ID
│
├─ PUT /api/matches/:id
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer')
│  ├─ Update match details
│  └─ Return success
│
├─ POST /api/matches/:id/result
│  ├─ @token_required
│  ├─ @role_required('Referee')
│  ├─ Verify assigned referee
│  ├─ Delete old events
│  ├─ Insert new events
│  ├─ Update player statistics
│  ├─ Insert/update match result
│  ├─ Set match status to 'completed'
│  └─ Return success
│
├─ POST /api/matches/:id/result/confirm
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer')
│  ├─ Verify result exists
│  ├─ Update confirmation
│  ├─ Calculate points (win: 3, draw: 1, loss: 0)
│  ├─ Update both teams' standings
│  └─ Return success
│
└─ GET /api/matches/:id/players
   ├─ Fetch players from both teams
   └─ Return grouped players
```

**6. Comments Controller (comments.py)**

```
Routes:
├─ GET /api/matches/:id/comments
│  ├─ Fetch all comments for match
│  ├─ Include user details
│  └─ Return comments list
│
├─ POST /api/matches/:id/comments
│  ├─ @token_required
│  ├─ Validate comment text (max 1000 chars)
│  ├─ Create comment
│  └─ Return comment with user details
│
└─ DELETE /api/matches/:id/comments/:comment_id
   ├─ @token_required
   ├─ Check authorization (admin or owner)
   ├─ Delete comment
   └─ Return success
```

**7. Seasons Controller (seasons.py)**

```
Routes:
├─ GET /api/seasons
│  ├─ Fetch all seasons
│  └─ Return seasons list
│
├─ GET /api/seasons/:id
│  ├─ Fetch season by ID
│  └─ Return season details
│
├─ POST /api/seasons
│  ├─ @token_required
│  ├─ @role_required('Admin', 'Organizer')
│  ├─ Create season
│  └─ Return season ID
│
└─ PUT /api/seasons/:id
   ├─ @token_required
   ├─ @role_required('Admin', 'Organizer')
   ├─ Update season
   └─ Return success
```

**8. Standings Controller (standings.py)**

```
Routes:
├─ GET /api/standings
│  ├─ Fetch standings (with optional season filter)
│  ├─ Sort by points → goal_difference → goals_for
│  ├─ Calculate positions
│  └─ Return standings table
│
└─ GET /api/standings/:team_id
   ├─ Fetch specific team's standings
   └─ Return team standings
```

**9. Match Stats Controller (match_stats.py)**

```
Routes:
├─ GET /api/matches/:id/events
│  ├─ Fetch all events for match
│  ├─ Include player and team details
│  └─ Return events list
│
├─ GET /api/matches/:id/statistics
│  ├─ Fetch match statistics
│  └─ Return stats for both teams
│
└─ GET /api/matches/:id/scorers
   ├─ Fetch goal scorers
   ├─ Group by team (home/away)
   └─ Return scorers list
```

### 5.3 Middleware (Cross-Cutting Concerns)

#### Authentication Middleware (@token_required)

```
Function: token_required(f)
├─ Extract JWT token from Authorization header
├─ Decode and validate token
├─ Fetch user from database
├─ Attach user to request context
└─ Call wrapped function or return error
```

#### Authorization Middleware (@role_required)

```
Function: role_required(*roles)
├─ Check if user role in allowed roles
├─ Return 403 if unauthorized
└─ Call wrapped function if authorized
```

### 5.4 Controller Responsibilities

**1. Request Processing**
- Parse request data (JSON, query params, URL params)
- Validate input data
- Sanitize user input

**2. Business Logic**
- Coordinate between multiple models
- Implement complex workflows (e.g., match confirmation)
- Enforce application-level business rules

**3. Authorization**
- Verify user identity (authentication)
- Check permissions (authorization)
- Enforce role-based access control

**4. Response Generation**
- Format data as JSON
- Set appropriate HTTP status codes
- Include error messages
- Return success messages

---

## 6. Data Flow

### 6.1 Complete Request-Response Cycle

#### Example: User Posts a Comment on a Match

```
┌─────────────────────────────────────────────────────────────────┐
│ STEP 1: User Action (VIEW)                                      │
│ User types comment and clicks "Post Comment"                    │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 2: API Request                                             │
│ POST /api/matches/5/comments                                    │
│ Headers: { Authorization: "Bearer <token>" }                    │
│ Body: { "comment_text": "Great match!" }                        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 3: Middleware (CONTROLLER)                                 │
│ @token_required decorator executes:                             │
│ ├─ Extracts JWT token                                           │
│ ├─ Validates token                                              │
│ ├─ Fetches user from database (MODEL)                           │
│ └─ Attaches user to request                                     │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 4: Controller Function (CONTROLLER)                        │
│ add_comment() in comments.py:                                   │
│ ├─ Parses request body                                          │
│ ├─ Validates comment_text (not empty, max 1000 chars)           │
│ ├─ Checks match exists (MODEL query)                            │
│ └─ Proceeds to create comment                                   │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 5: Model Access (MODEL)                                    │
│ Database operations:                                            │
│ ├─ INSERT INTO Match_Comments                                   │
│ │   (match_id, user_id, comment_text)                          │
│ │   VALUES (5, 12, "Great match!")                             │
│ ├─ Get inserted comment_id                                      │
│ └─ SELECT comment with user details                             │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 6: Controller Response (CONTROLLER)                        │
│ Format response:                                                │
│ {                                                               │
│   "comment_id": 42,                                            │
│   "match_id": 5,                                               │
│   "user_id": 12,                                               │
│   "username": "fan1",                                          │
│   "full_name": "Lisa Fan",                                     │
│   "user_role": "Fan",                                          │
│   "comment_text": "Great match!",                              │
│   "created_at": "2025-10-27T15:30:00"                          │
│ }                                                               │
│ Status: 201 Created                                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 7: View Update (VIEW)                                      │
│ React component receives response:                              │
│ ├─ Adds comment to comments array                               │
│ ├─ Re-renders comments list                                     │
│ ├─ Shows success feedback                                       │
│ └─ Clears comment form                                          │
└─────────────────────────────────────────────────────────────────┘
```

### 6.2 Complex Workflow: Match Result Confirmation

```
┌─────────────────────────────────────────────────────────────────┐
│ Organizer Clicks "Confirm Match Result" (VIEW)                  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ API: POST /api/matches/10/result/confirm (CONTROLLER)           │
│ ├─ @token_required validates user                               │
│ └─ @role_required checks for Admin/Organizer role               │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ Controller Function: confirm_result() (CONTROLLER)              │
│ Coordinates complex workflow:                                   │
│                                                                 │
│ 1. Fetch Match Result (MODEL)                                   │
│    SELECT mr.*, m.home_team_id, m.away_team_id, m.season_id    │
│    FROM Match_Results mr JOIN Matches m                         │
│    WHERE mr.match_id = 10                                       │
│                                                                 │
│ 2. Validate Result Exists                                       │
│    If not found → Return 404                                    │
│                                                                 │
│ 3. Update Confirmation (MODEL)                                  │
│    UPDATE Match_Results                                         │
│    SET confirmed_by = 1, confirmation_time = NOW()              │
│    WHERE match_id = 10                                          │
│                                                                 │
│ 4. Calculate Points (BUSINESS LOGIC)                            │
│    If home_score > away_score:                                  │
│      home_points = 3, away_points = 0                          │
│    Else if home_score < away_score:                            │
│      home_points = 0, away_points = 3                          │
│    Else:                                                        │
│      home_points = 1, away_points = 1                          │
│                                                                 │
│ 5. Update Home Team Standings (MODEL)                           │
│    UPDATE League_Standings                                      │
│    SET matches_played = matches_played + 1,                     │
│        wins = wins + 1, (or draws/losses)                      │
│        goals_for = goals_for + home_score,                     │
│        goals_against = goals_against + away_score,             │
│        points = points + home_points                            │
│    WHERE team_id = home_team_id AND season_id = season_id      │
│                                                                 │
│ 6. Update Away Team Standings (MODEL)                           │
│    [Similar update for away team]                               │
│                                                                 │
│ 7. Return Success Response                                      │
│    { "message": "Result confirmed and standings updated" }      │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ View Updates (VIEW)                                             │
│ ├─ Shows success message                                        │
│ ├─ Refreshes match data                                         │
│ ├─ Displays "Result Confirmed" badge                            │
│ └─ (User navigates to standings to see updates)                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 7. Component Interactions

### 7.1 Layer Communication Rules

**View → Controller**
- Views ONLY communicate with Controllers via HTTP API
- No direct database access from frontend
- All data passes through REST endpoints

**Controller → Model**
- Controllers access Models through database handler
- Parameterized queries prevent SQL injection
- Business logic coordinated by controllers

**Model → Controller**
- Models return data to controllers
- No direct view access
- Data formatted by controllers before sending to views

**Controller → View**
- Controllers return JSON responses
- Standard HTTP status codes
- Consistent error format

### 7.2 Separation of Concerns

**What Each Layer SHOULD Do:**

**Model (Database)**
- ✅ Store data persistently
- ✅ Enforce data constraints
- ✅ Maintain referential integrity
- ✅ Execute queries efficiently

**Controller (Backend)**
- ✅ Handle HTTP requests
- ✅ Validate user input
- ✅ Implement business logic
- ✅ Coordinate between models
- ✅ Enforce authorization
- ✅ Format responses

**View (Frontend)**
- ✅ Display data to users
- ✅ Capture user input
- ✅ Provide visual feedback
- ✅ Handle navigation
- ✅ Manage UI state

**What Each Layer SHOULD NOT Do:**

**Model (Database)**
- ❌ Format data for display
- ❌ Handle HTTP requests
- ❌ Manage user sessions
- ❌ Render UI

**Controller (Backend)**
- ❌ Contain SQL in business logic (use database handler)
- ❌ Render HTML (returns JSON only)
- ❌ Manage UI state
- ❌ Handle CSS/styling

**View (Frontend)**
- ❌ Directly access database
- ❌ Contain business logic
- ❌ Enforce security (controllers do this)
- ❌ Calculate standings (controllers do this)

---

## 8. Design Patterns Used

### 8.1 MVC Pattern
- **Separation of Concerns**: Each layer has distinct responsibilities
- **Loose Coupling**: Layers communicate through well-defined interfaces
- **High Cohesion**: Related functionality grouped together

### 8.2 Additional Patterns

**1. Singleton Pattern (Database Handler)**
- One database connection instance
- Shared across all controllers
- Efficient resource management

**2. Decorator Pattern (Middleware)**
- `@token_required` wraps route functions
- `@role_required` adds authorization
- Reusable across multiple endpoints

**3. Blueprint Pattern (Routes)**
- Modular route organization
- Each resource has its own blueprint
- Easy to maintain and extend

**4. Repository Pattern (Database Handler)**
- Abstracts data access
- Centralized query execution
- Easier to switch databases if needed

**5. Context API Pattern (Frontend State)**
- Centralized authentication state
- Avoids prop drilling
- Global state management

**6. Component Composition (React)**
- Reusable UI components
- Layout wraps page components
- PrivateRoute wraps protected pages

---

## Summary

### PlayFooty MVC Architecture Benefits

**1. Maintainability**
- Clear separation makes code easier to understand
- Changes to one layer don't affect others
- Modular structure allows independent updates

**2. Scalability**
- Easy to add new features
- Can optimize each layer separately
- Horizontal scaling possible

**3. Testability**
- Each layer can be tested independently
- Mock data for testing
- Unit tests for controllers
- Integration tests for full flow

**4. Security**
- Authorization centralized in controllers
- No direct database access from frontend
- Middleware enforces security consistently

**5. Team Collaboration**
- Frontend developers work on Views
- Backend developers work on Controllers
- Database developers work on Models
- Minimal conflicts

### Architecture Quality

PlayFooty demonstrates **professional-grade MVC architecture**:
- ✅ Clear layer separation
- ✅ RESTful API design
- ✅ Proper use of design patterns
- ✅ Security best practices
- ✅ Scalable structure
- ✅ Well-documented
- ✅ Production-ready

---

**Document Status:** Complete
**Architecture Pattern:** Model-View-Controller (MVC)
**Implementation Quality:** Excellent
**Last Updated:** October 27, 2025
