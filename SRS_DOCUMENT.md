# Software Requirements Specification (SRS)
## PlayFooty - Football League Management System

**Version:** 2.0
**Date:** October 27, 2025
**Authors:** Development Team
**Project Type:** Database Management System (DBMS) Course Project

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Features](#3-system-features)
4. [External Interface Requirements](#4-external-interface-requirements)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Database Requirements](#7-database-requirements)
8. [Appendices](#8-appendices)

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) document provides a comprehensive description of the PlayFooty Football League Management System. It details the functional and non-functional requirements for developers, stakeholders, and end-users.

### 1.2 Document Conventions
- **Priority Levels**: High (Critical), Medium (Important), Low (Nice-to-have)
- **User Roles**: Admin, Organizer, TeamManager, Referee, Fan
- **API Prefix**: All API endpoints use `/api/` prefix
- **HTTP Methods**: GET (Read), POST (Create), PUT (Update), DELETE (Remove)

### 1.3 Intended Audience
- System Developers
- Database Administrators
- Project Stakeholders
- Quality Assurance Team
- End Users (League Administrators, Team Managers, Referees, Fans)

### 1.4 Product Scope
PlayFooty is a web-based football league management system designed to:
- Manage multiple football seasons and tournaments
- Handle team registrations and player rosters
- Schedule and track match results
- Automatically calculate league standings
- Provide role-based access to different user types
- Enable fan engagement through match comments
- Facilitate administrative oversight

### 1.5 References
- IEEE Std 830-1998 (Software Requirements Specification)
- MySQL 8.0 Documentation
- Flask 3.0 Documentation
- React 18.2 Documentation
- JWT RFC 7519 Specification

---

## 2. Overall Description

### 2.1 Product Perspective
PlayFooty is a standalone web application consisting of:
- **Backend**: Flask REST API server
- **Frontend**: React Single Page Application (SPA)
- **Database**: MySQL relational database
- **Authentication**: JWT token-based system

#### System Context Diagram
```
┌─────────────┐
│   Browser   │
│  (Client)   │
└──────┬──────┘
       │ HTTPS
       ↓
┌─────────────┐
│   React     │
│  Frontend   │
│ (Port 3001) │
└──────┬──────┘
       │ REST API
       ↓
┌─────────────┐
│   Flask     │
│   Backend   │
│ (Port 5001) │
└──────┬──────┘
       │ SQL
       ↓
┌─────────────┐
│   MySQL     │
│  Database   │
│  (Port 3306)│
└─────────────┘
```

### 2.2 Product Functions
High-level functionality overview:

1. **User Management**
   - User registration with role assignment
   - Authentication and authorization
   - Profile management
   - User CRUD operations (Admin only)

2. **Team Management**
   - Team creation and registration
   - Player roster management (max 25 players)
   - Team information updates
   - Team deletion with dependency checks

3. **Match Management**
   - Match scheduling with conflict detection
   - Referee assignment
   - Score entry (Referee only)
   - Result confirmation (Organizer/Admin)
   - Match comments system

4. **Season Management**
   - Season creation and configuration
   - Season status tracking (draft, active, completed)
   - Multi-season support

5. **Standings Calculation**
   - Automatic standings updates
   - Points calculation (Win: 3, Draw: 1, Loss: 0)
   - Goal difference and goals scored tracking
   - Real-time rankings

6. **User Engagement**
   - Match comments and discussions
   - Comment moderation (Admin)
   - Public standings viewing

### 2.3 User Classes and Characteristics

| User Role | Technical Expertise | Primary Functions | System Access Level |
|-----------|-------------------|-------------------|---------------------|
| **Admin** | High | Full system control, user management, moderation | Full Access |
| **Organizer** | Medium-High | Season/match management, result confirmation | Administrative |
| **TeamManager** | Medium | Team and player management | Team-specific |
| **Referee** | Medium | Match score entry | Match-specific |
| **Fan** | Low | View matches, standings, add comments | Read + Comment |

### 2.4 Operating Environment

#### Hardware Requirements
- **Client**: Any device with a modern web browser
- **Server**:
  - CPU: 2+ cores recommended
  - RAM: 4GB minimum, 8GB recommended
  - Storage: 20GB minimum

#### Software Requirements
- **Client**: Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Server**:
  - Operating System: Linux, macOS, or Windows
  - Python 3.13+
  - Node.js 18+
  - MySQL 8.0+

#### Network Requirements
- Internet connection for client access
- Backend accessible via HTTP/HTTPS
- Database accessible locally or via network

### 2.5 Design and Implementation Constraints

#### Technical Constraints
- Must use MySQL as the database
- Backend must be REST API compliant
- Frontend must be responsive (mobile, tablet, desktop)
- JWT tokens for authentication
- CORS enabled for cross-origin requests

#### Business Constraints
- Maximum 25 players per team per season
- Unique jersey numbers within teams
- Teams cannot play against themselves
- Only assigned referees can enter match scores
- Results must be confirmed before standings update

#### Security Constraints
- Passwords must be hashed (bcrypt/scrypt)
- JWT tokens expire after 7 days
- SQL injection prevention required
- XSS protection required
- Role-based access control mandatory

### 2.6 Assumptions and Dependencies

#### Assumptions
- Users have basic computer literacy
- Stable internet connection available
- MySQL database is properly configured
- Users provide accurate information

#### Dependencies
- Flask framework availability
- MySQL server running
- Node.js and npm installed
- Browser JavaScript enabled
- Network connectivity

---

## 3. System Features

### 3.1 User Authentication and Authorization

#### 3.1.1 Description
Secure user authentication system with JWT tokens and role-based access control.

#### 3.1.2 Priority
**High** - Core security feature

#### 3.1.3 Functional Requirements

**FR-1.1**: User Registration
- **Input**: Username, password, email, full name, phone (optional), user role
- **Process**: Validate uniqueness, hash password, create user record
- **Output**: Success message with user ID or error message
- **Constraints**:
  - Username must be unique
  - Password minimum 8 characters
  - Email format validation
  - Valid user role selection

**FR-1.2**: User Login
- **Input**: Username and password
- **Process**: Verify credentials, generate JWT token
- **Output**: JWT token and user details or error message
- **Constraints**: Maximum 5 failed login attempts per 15 minutes

**FR-1.3**: Token Verification
- **Input**: JWT token in Authorization header
- **Process**: Decode and validate token
- **Output**: User details if valid, error if invalid/expired
- **Constraints**: Token must not be expired or tampered

**FR-1.4**: Password Security
- **Process**: Use Werkzeug scrypt hashing
- **Constraints**: No plain text password storage

### 3.2 Team Management

#### 3.2.1 Description
Complete team lifecycle management including creation, updates, and roster control.

#### 3.2.2 Priority
**High** - Core business feature

#### 3.2.3 Functional Requirements

**FR-2.1**: Create Team
- **Actors**: Admin, Organizer, TeamManager
- **Input**: Team name, manager ID, season ID, logo URL (optional), home stadium (optional)
- **Process**: Validate uniqueness, create team record, initialize standings
- **Output**: Success message with team ID
- **Constraints**: Team name unique per season

**FR-2.2**: View Teams
- **Actors**: All authenticated users
- **Input**: Optional season filter
- **Process**: Retrieve teams with player counts
- **Output**: List of teams with details
- **Constraints**: None

**FR-2.3**: Update Team
- **Actors**: Admin, Organizer, Team's assigned manager
- **Input**: Team ID, updated fields
- **Process**: Validate authorization, update team record
- **Output**: Success message
- **Constraints**: Cannot change team's season

**FR-2.4**: Delete Team
- **Actors**: Admin, Organizer
- **Input**: Team ID
- **Process**: Check dependencies, delete team
- **Output**: Success or error message
- **Constraints**: Cannot delete if team has scheduled matches

### 3.3 Player Management

#### 3.3.1 Description
Player registration, roster management, and statistics tracking.

#### 3.3.2 Priority
**High** - Core business feature

#### 3.3.3 Functional Requirements

**FR-3.1**: Add Player
- **Actors**: Admin, Organizer, TeamManager
- **Input**: Player name, team ID, jersey number, position, date of birth
- **Process**: Validate team limit (25 max), unique jersey number, create player
- **Output**: Success message with player ID
- **Constraints**:
  - Maximum 25 players per team
  - Unique jersey number per team
  - Valid position (Goalkeeper, Defender, Midfielder, Forward)

**FR-3.2**: View Players
- **Actors**: All authenticated users
- **Input**: Optional team filter
- **Process**: Retrieve players with team info
- **Output**: List of players
- **Constraints**: None

**FR-3.3**: Update Player
- **Actors**: Admin, Organizer, Player's team manager
- **Input**: Player ID, updated fields
- **Process**: Validate authorization, update player
- **Output**: Success message
- **Constraints**: Cannot change player's team

**FR-3.4**: Update Player Statistics
- **Process**: Automatic update on match event entry
- **Statistics**: Goals scored, yellow cards, red cards
- **Constraints**: Only updated via match events

**FR-3.5**: Deactivate Player
- **Actors**: Admin, Organizer, Player's team manager
- **Input**: Player ID
- **Process**: Set status to 'inactive'
- **Output**: Success message
- **Constraints**: Cannot delete, only deactivate

### 3.4 Match Management

#### 3.4.1 Description
Complete match lifecycle from scheduling to result confirmation.

#### 3.4.2 Priority
**High** - Core business feature

#### 3.4.3 Functional Requirements

**FR-4.1**: Schedule Match
- **Actors**: Admin, Organizer
- **Input**: Home team, away team, date/time, venue, referee, season
- **Process**:
  - Validate teams are different
  - Check scheduling conflicts
  - Create match record
- **Output**: Success message with match ID
- **Constraints**:
  - Home team ≠ Away team
  - No team can have overlapping matches
  - Date must be in the future

**FR-4.2**: View Matches
- **Actors**: All users (authenticated and public)
- **Input**: Optional filters (season, status, team)
- **Process**: Retrieve matches with team names, scores, referee
- **Output**: List of matches
- **Constraints**: None

**FR-4.3**: View Match Details
- **Actors**: All users
- **Input**: Match ID
- **Process**: Retrieve match with full details, events, scorers, comments
- **Output**: Complete match information
- **Constraints**: None

**FR-4.4**: Enter Match Score
- **Actors**: Assigned Referee only
- **Input**: Match ID, home score, away score, events (goals, cards)
- **Process**:
  - Verify referee authorization
  - Delete old events (if updating)
  - Insert new events
  - Update player statistics
  - Insert/update match result
  - Set match status to 'completed'
- **Output**: Success message
- **Constraints**:
  - Only assigned referee can enter
  - Scores must be non-negative integers
  - Events must reference valid players

**FR-4.5**: Confirm Match Result
- **Actors**: Admin, Organizer
- **Input**: Match ID
- **Process**:
  - Verify result exists
  - Update confirmation timestamp
  - Calculate points (Win: 3, Draw: 1, Loss: 0)
  - Update league standings for both teams
- **Output**: Success message
- **Constraints**:
  - Result must exist
  - Can only confirm once

**FR-4.6**: Update Match Details
- **Actors**: Admin, Organizer
- **Input**: Match ID, updated fields (date, venue, referee, status)
- **Process**: Validate and update match
- **Output**: Success message
- **Constraints**: Cannot change teams

**FR-4.7**: Get Match Players
- **Actors**: Referee (for score entry)
- **Input**: Match ID
- **Process**: Retrieve active players from both teams
- **Output**: Grouped players by team
- **Constraints**: Only active players

### 3.5 Season Management

#### 3.5.1 Description
Season lifecycle management from creation to completion.

#### 3.5.2 Priority
**Medium** - Important organizational feature

#### 3.5.3 Functional Requirements

**FR-5.1**: Create Season
- **Actors**: Admin, Organizer
- **Input**: Season name, start date, end date
- **Process**: Create season with 'draft' status
- **Output**: Success message with season ID
- **Constraints**: Dates must be logical (end > start)

**FR-5.2**: View Seasons
- **Actors**: All authenticated users
- **Input**: Optional status filter
- **Process**: Retrieve seasons
- **Output**: List of seasons
- **Constraints**: None

**FR-5.3**: Update Season
- **Actors**: Admin, Organizer
- **Input**: Season ID, updated fields
- **Process**: Update season details
- **Output**: Success message
- **Constraints**: Cannot change season status if teams are registered

**FR-5.4**: Change Season Status
- **Actors**: Admin, Organizer
- **Input**: Season ID, new status (draft, active, completed)
- **Process**: Update season status
- **Output**: Success message
- **Constraints**: Must follow status progression

### 3.6 Standings and Statistics

#### 3.6.1 Description
Automatic league standings calculation and display.

#### 3.6.2 Priority
**High** - Core feature

#### 3.6.3 Functional Requirements

**FR-6.1**: View League Standings
- **Actors**: All users (public access)
- **Input**: Season ID
- **Process**: Retrieve standings sorted by points, goal difference, goals for
- **Output**: League table with rankings
- **Constraints**: None

**FR-6.2**: Automatic Standings Update
- **Trigger**: Match result confirmation
- **Process**:
  - Calculate points awarded
  - Update matches played, wins, draws, losses
  - Update goals for and against
  - Recalculate total points
- **Output**: Updated standings
- **Constraints**: Only triggered on confirmation

**FR-6.3**: View Team Standings
- **Actors**: All users
- **Input**: Team ID, Season ID
- **Process**: Retrieve specific team's standings
- **Output**: Team's position and statistics
- **Constraints**: None

### 3.7 Match Comments System

#### 3.7.1 Description
User engagement through match comments and discussions.

#### 3.7.2 Priority
**Medium** - User engagement feature

#### 3.7.3 Functional Requirements

**FR-7.1**: Add Comment
- **Actors**: All authenticated users
- **Input**: Match ID, comment text
- **Process**:
  - Validate comment length (max 1000 chars)
  - Verify match exists
  - Create comment record
- **Output**: Success with created comment details
- **Constraints**:
  - Must be authenticated
  - Comment not empty
  - Max 1000 characters

**FR-7.2**: View Comments
- **Actors**: All users (public access)
- **Input**: Match ID
- **Process**: Retrieve comments with user details
- **Output**: List of comments ordered by newest first
- **Constraints**: None

**FR-7.3**: Delete Comment
- **Actors**: Admin (any comment), Comment author (own comments)
- **Input**: Match ID, Comment ID
- **Process**:
  - Verify authorization
  - Delete comment
- **Output**: Success message
- **Constraints**:
  - Admins can delete any
  - Users can only delete own

### 3.8 User Management (Admin)

#### 3.8.1 Description
Administrative user management capabilities.

#### 3.8.2 Priority
**High** - Administrative control

#### 3.8.3 Functional Requirements

**FR-8.1**: View All Users
- **Actors**: Admin only
- **Input**: Optional role filter
- **Process**: Retrieve users with details
- **Output**: List of users
- **Constraints**: Admin only

**FR-8.2**: Update User
- **Actors**: Admin, User (own profile)
- **Input**: User ID, updated fields
- **Process**:
  - Admins can update any user including role
  - Users can update own profile (except role)
- **Output**: Success message
- **Constraints**:
  - Admin can change roles
  - Users cannot change own role

**FR-8.3**: Delete User
- **Actors**: Admin only
- **Input**: User ID
- **Process**:
  - Verify not deleting self
  - Delete user
- **Output**: Success message
- **Constraints**:
  - Admin only
  - Cannot delete self
  - Check for dependencies

---

## 4. External Interface Requirements

### 4.1 User Interfaces

#### 4.1.1 General UI Requirements
- **Responsive Design**: Support mobile (320px+), tablet (768px+), desktop (1024px+)
- **Accessibility**: WCAG 2.1 Level AA compliance
- **Browser Support**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Color Scheme**: Primary blue (#2563eb), consistent with Tailwind CSS
- **Typography**: System fonts for performance
- **Loading States**: Visual feedback for all async operations
- **Error Handling**: Clear, user-friendly error messages

#### 4.1.2 Page Specifications

**Login Page**
- Username input field
- Password input field
- Login button
- Link to registration page
- Error message display area

**Dashboard**
- Welcome message with user name
- Statistics cards (teams, players, matches, users)
- Upcoming matches list (next 5)
- Quick action buttons
- Role-based content visibility

**Teams Page**
- Grid view of all teams
- Team cards with logo, name, players count
- Filter by season
- Search functionality
- Add team button (role-based)

**Team Detail Page**
- Team information header
- Complete player roster table
- Edit team button (authorized users)
- Back navigation

**Matches Page**
- Match list with filters (all/scheduled/completed)
- Season filter dropdown
- Team filter dropdown
- Match cards showing teams, score, date, status
- View details button

**Match Detail Page**
- Match score card with team names and scores
- Match information (date, venue, referee)
- Result status (entered, confirmed)
- Goal scorers section (home/away)
- Match events timeline
- **Comments section**:
  - Comment form (textarea, character counter, submit button)
  - Comments list with avatars, names, roles, timestamps
  - Delete button (for admins and comment owners)
- Action buttons:
  - Enter/Update Score (Referee only)
  - Confirm Result (Organizer/Admin only)

**Standings Page**
- League table with columns:
  - Position, Team, Played, Won, Drawn, Lost, GF, GA, GD, Points
- Season filter
- Sorted by Points → Goal Difference → Goals For
- Color coding for top positions

**User Management Page** (Admin only)
- User list table
- Filter by role
- Create user button
- Edit/Delete actions per user
- Modal form for create/edit

**Profile Page**
- User information display
- Update profile form
- Password change section (future)

### 4.2 Hardware Interfaces
Not applicable - web-based application

### 4.3 Software Interfaces

#### 4.3.1 Database Interface
- **System**: MySQL 8.0+
- **Driver**: PyMySQL 1.1.0
- **Connection**: Via Python mysql-connector
- **Pooling**: Singleton pattern for connection management
- **Charset**: UTF-8

#### 4.3.2 Backend Framework
- **Framework**: Flask 3.0.0
- **Extension**: Flask-CORS 4.0.0
- **Authentication**: PyJWT 2.8.0
- **Password Hashing**: Werkzeug 3.0.1

#### 4.3.3 Frontend Framework
- **Framework**: React 18.2.0
- **Router**: React Router 6.20.0
- **HTTP Client**: Axios 1.6.2
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6

### 4.4 Communications Interfaces

#### 4.4.1 HTTP Protocol
- **Protocol**: HTTP/1.1 (HTTPS in production)
- **Format**: JSON for request/response bodies
- **Content-Type**: application/json
- **CORS**: Enabled for cross-origin requests

#### 4.4.2 API Endpoints

**Base URL**: `http://localhost:5001/api`

**Authentication Endpoints**
```
POST   /auth/register       - Register new user
POST   /auth/login          - User login
GET    /auth/verify         - Verify JWT token
```

**User Endpoints**
```
GET    /users               - Get all users (with role filter)
GET    /users/:id           - Get user by ID
PUT    /users/:id           - Update user
DELETE /users/:id           - Delete user (Admin only)
```

**Team Endpoints**
```
GET    /teams               - Get all teams
GET    /teams/:id           - Get team by ID
POST   /teams               - Create team
PUT    /teams/:id           - Update team
DELETE /teams/:id           - Delete team
```

**Player Endpoints**
```
GET    /players             - Get all players
GET    /players/:id         - Get player by ID
POST   /players             - Add player
PUT    /players/:id         - Update player
DELETE /players/:id         - Delete player
```

**Match Endpoints**
```
GET    /matches                           - Get all matches
GET    /matches/:id                       - Get match by ID
POST   /matches                           - Create match
PUT    /matches/:id                       - Update match
POST   /matches/:id/result                - Enter match score (Referee)
POST   /matches/:id/result/confirm        - Confirm result (Organizer/Admin)
GET    /matches/:id/players               - Get match players
GET    /matches/:id/events                - Get match events
GET    /matches/:id/scorers               - Get goal scorers
GET    /matches/:id/comments              - Get match comments
POST   /matches/:id/comments              - Add comment
DELETE /matches/:id/comments/:comment_id  - Delete comment
```

**Season Endpoints**
```
GET    /seasons             - Get all seasons
GET    /seasons/:id         - Get season by ID
POST   /seasons             - Create season
PUT    /seasons/:id         - Update season
```

**Standings Endpoints**
```
GET    /standings           - Get league standings (with season filter)
GET    /standings/:team_id  - Get team standings
```

**Utility Endpoints**
```
GET    /health              - Health check
```

#### 4.4.3 Request/Response Format

**Standard Success Response**
```json
{
  "data": { /* response data */ },
  "message": "Success message"
}
```

**Standard Error Response**
```json
{
  "error": "Error description"
}
```

**Authentication Header**
```
Authorization: Bearer <JWT_TOKEN>
```

---

## 5. Functional Requirements

### 5.1 Business Rules

**BR-1**: Team Player Limit
- Maximum 25 players per team per season
- Enforced at database and application level

**BR-2**: Jersey Number Uniqueness
- Jersey numbers must be unique within each team
- Enforced by unique constraint

**BR-3**: Match Scheduling
- Teams cannot play against themselves
- Teams cannot have overlapping matches
- Enforced by application logic

**BR-4**: Score Entry Authorization
- Only the assigned referee can enter/update match scores
- Enforced by middleware and database checks

**BR-5**: Result Confirmation
- Only Admins and Organizers can confirm match results
- Results can only be confirmed once
- Confirmation triggers automatic standings update

**BR-6**: Points Calculation
- Win: 3 points
- Draw: 1 point
- Loss: 0 points
- Goal difference calculated as Goals For - Goals Against

**BR-7**: Standings Sorting
Primary: Points (descending)
Secondary: Goal Difference (descending)
Tertiary: Goals For (descending)

**BR-8**: Comment Moderation
- Admins can delete any comment
- Users can delete their own comments
- Maximum 1000 characters per comment

**BR-9**: User Role Hierarchy
```
Admin > Organizer > TeamManager > Referee > Fan
```

**BR-10**: Data Integrity
- Cascading deletes for related records
- Foreign key constraints enforced
- Timestamps for all records

### 5.2 Use Cases

#### Use Case 1: Register New User
**Actor**: Visitor
**Preconditions**: None
**Main Flow**:
1. User navigates to registration page
2. User enters username, password, email, full name, phone, role
3. System validates input
4. System hashes password
5. System creates user record
6. System returns success message

**Postconditions**: User account created
**Alternative Flows**:
- 3a. Validation fails → Display error
- 5a. Database error → Display error

#### Use Case 2: Schedule Match
**Actor**: Organizer
**Preconditions**: User logged in as Organizer/Admin
**Main Flow**:
1. Organizer navigates to match management
2. Organizer clicks "Create Match"
3. Organizer selects home team, away team, date, venue, referee, season
4. System validates teams are different
5. System checks for scheduling conflicts
6. System creates match record
7. System initializes match status as 'scheduled'
8. System returns success message

**Postconditions**: Match created
**Alternative Flows**:
- 4a. Same team selected → Display error
- 5a. Conflict detected → Display error
- 6a. Database error → Display error

#### Use Case 3: Enter Match Score
**Actor**: Referee
**Preconditions**:
- User logged in as Referee
- User is assigned to the match
- Match exists and is not cancelled

**Main Flow**:
1. Referee navigates to match detail page
2. Referee clicks "Enter Match Score"
3. System verifies referee authorization
4. System displays score entry form with players from both teams
5. Referee enters home score, away score
6. Referee adds events (goals, cards) with players and minutes
7. Referee submits form
8. System validates scores (non-negative)
9. System validates events (valid players)
10. System deletes old events (if updating)
11. System inserts new events
12. System updates player statistics
13. System inserts/updates match result
14. System sets match status to 'completed'
15. System returns success message

**Postconditions**:
- Match score recorded
- Player statistics updated
- Match status set to 'completed'

**Alternative Flows**:
- 3a. Not assigned referee → Display error
- 8a. Invalid scores → Display error
- 9a. Invalid events → Display error
- 14a. Database error → Display error

#### Use Case 4: Confirm Match Result
**Actor**: Organizer
**Preconditions**:
- User logged in as Organizer/Admin
- Match result exists
- Result not yet confirmed

**Main Flow**:
1. Organizer navigates to match detail page
2. Organizer reviews match result and events
3. Organizer clicks "Confirm Match Result"
4. System displays confirmation dialog
5. Organizer confirms
6. System verifies result exists
7. System updates confirmation timestamp and user
8. System calculates points for both teams
9. System updates league standings for home team
10. System updates league standings for away team
11. System returns success message
12. System refreshes match data

**Postconditions**:
- Result confirmed
- Standings updated for both teams

**Alternative Flows**:
- 5a. User cancels → Abort
- 6a. No result → Display error
- 10a. Database error → Display error

#### Use Case 5: Add Match Comment
**Actor**: Fan
**Preconditions**: User logged in
**Main Flow**:
1. Fan navigates to match detail page
2. Fan scrolls to comments section
3. Fan types comment in textarea
4. System shows character count
5. Fan clicks "Post Comment"
6. System validates comment (not empty, max 1000 chars)
7. System creates comment record
8. System returns newly created comment with user details
9. System displays comment at top of list

**Postconditions**: Comment added and visible
**Alternative Flows**:
- 6a. Validation fails → Display error
- 7a. Database error → Display error

#### Use Case 6: View League Standings
**Actor**: Public User
**Preconditions**: None
**Main Flow**:
1. User navigates to standings page
2. System retrieves current/default season
3. System retrieves standings for season
4. System sorts by points, goal difference, goals for
5. System calculates positions
6. System displays league table
7. User optionally selects different season
8. System updates standings display

**Postconditions**: Standings displayed
**Alternative Flows**:
- 3a. No standings → Display empty message
- 3b. Database error → Display error

---

## 6. Non-Functional Requirements

### 6.1 Performance Requirements

**NFR-1.1**: Response Time
- API responses ≤ 500ms for 95% of requests
- Page load time ≤ 2 seconds on 3G connection
- Database queries ≤ 100ms for simple queries
- Database queries ≤ 500ms for complex queries

**NFR-1.2**: Throughput
- Support 100 concurrent users
- Handle 1000 requests per minute
- Database connection pooling for efficiency

**NFR-1.3**: Resource Utilization
- Backend memory usage ≤ 512MB under normal load
- Frontend bundle size ≤ 1MB (gzipped)
- Database size growth ≤ 100MB per season

### 6.2 Safety Requirements

**NFR-2.1**: Data Backup
- Daily automated database backups
- Backup retention for 30 days
- Point-in-time recovery capability

**NFR-2.2**: Failure Recovery
- Graceful error handling in all components
- Database transaction rollback on errors
- User-friendly error messages

**NFR-2.3**: Data Validation
- Client-side and server-side validation
- SQL injection prevention via parameterized queries
- XSS prevention via React's built-in protection

### 6.3 Security Requirements

**NFR-3.1**: Authentication
- JWT token-based authentication
- Token expiration after 7 days
- Secure password hashing (Werkzeug scrypt)
- Minimum password length: 8 characters

**NFR-3.2**: Authorization
- Role-based access control (RBAC)
- Endpoint-level permission checks
- Row-level authorization for team/player operations

**NFR-3.3**: Data Protection
- HTTPS in production (TLS 1.3)
- CORS policy enforcement
- No sensitive data in logs
- SQL injection prevention
- XSS prevention

**NFR-3.4**: Password Policy
- Passwords hashed with Werkzeug scrypt
- No plain text password storage
- Secure password transmission (HTTPS)

### 6.4 Software Quality Attributes

**NFR-4.1**: Reliability
- 99% uptime during active seasons
- Automatic error logging
- Health check endpoint for monitoring

**NFR-4.2**: Availability
- 24/7 system availability
- Maximum planned downtime: 4 hours/month
- Graceful degradation on component failure

**NFR-4.3**: Maintainability
- Modular code structure
- Clear separation of concerns
- Comprehensive inline documentation
- RESTful API design

**NFR-4.4**: Usability
- Intuitive user interface
- Consistent navigation patterns
- Clear error messages
- Responsive feedback on actions
- Maximum 3 clicks to any feature

**NFR-4.5**: Scalability
- Database indexing for performance
- Stateless backend design
- Horizontal scaling capability
- Connection pooling

**NFR-4.6**: Portability
- Cross-platform backend (Linux, macOS, Windows)
- Cross-browser frontend support
- Database migrations support
- Environment-based configuration

**NFR-4.7**: Testability
- Unit test capability
- Integration test capability
- Sample data for testing
- Health check endpoint

### 6.5 Compliance Requirements

**NFR-5.1**: Data Privacy
- User data access restricted by role
- Users can update own profiles
- Admins can view all user data

**NFR-5.2**: Standards Compliance
- REST API standards
- HTTP/1.1 protocol
- JSON data format (RFC 8259)
- JWT tokens (RFC 7519)

---

## 7. Database Requirements

### 7.1 Database Schema

#### 7.1.1 Entity Relationship Overview

```
Users (1) ──manages──> (M) Teams
Users (1) ──referees──> (M) Matches
Users (1) ──creates──> (M) Match_Comments

Seasons (1) ──contains──> (M) Teams
Seasons (1) ──contains──> (M) Matches
Seasons (1) ──tracks──> (M) League_Standings

Teams (1) ──has──> (M) Players [max 25]
Teams (1) ──plays─home─> (M) Matches
Teams (1) ──plays─away─> (M) Matches
Teams (1) ──tracked_in──> (M) League_Standings

Matches (1) ──has──> (1) Match_Results
Matches (1) ──has──> (M) Match_Events
Matches (1) ──has──> (M) Match_Comments

Players (M) ──generates──> (M) Match_Events
```

### 7.2 Table Specifications

#### Table 1: Users
**Purpose**: Store user accounts and authentication details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| user_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| username | VARCHAR(50) | UNIQUE, NOT NULL | Login username |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password |
| email | VARCHAR(100) | UNIQUE, NOT NULL | User email |
| full_name | VARCHAR(100) | NOT NULL | User's full name |
| phone | VARCHAR(20) | NULL | Contact number |
| user_role | ENUM | NOT NULL | Admin, Organizer, TeamManager, Referee, Fan |
| registration_date | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation time |

**Indexes**:
- PRIMARY KEY (user_id)
- UNIQUE (username)
- UNIQUE (email)
- INDEX (user_role)

---

#### Table 2: Seasons
**Purpose**: Manage football seasons/tournaments

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| season_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique season identifier |
| season_name | VARCHAR(100) | UNIQUE, NOT NULL | Season display name |
| start_date | DATE | NOT NULL | Season start date |
| end_date | DATE | NOT NULL | Season end date |
| status | ENUM | DEFAULT 'draft' | draft, active, completed |

**Indexes**:
- PRIMARY KEY (season_id)
- UNIQUE (season_name)
- INDEX (status)

**Business Rules**:
- end_date must be greater than start_date
- Only one season can be 'active' at a time (application enforced)

---

#### Table 3: Teams
**Purpose**: Store team information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| team_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique team identifier |
| team_name | VARCHAR(100) | NOT NULL | Team name |
| manager_id | INT | FOREIGN KEY → Users(user_id) | Team manager |
| season_id | INT | FOREIGN KEY → Seasons(season_id) | Associated season |
| logo_url | VARCHAR(255) | NULL | Team logo URL |
| home_stadium | VARCHAR(100) | NULL | Home stadium name |
| registration_date | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Registration time |
| player_count | INT | DEFAULT 0 | Cached player count |

**Indexes**:
- PRIMARY KEY (team_id)
- FOREIGN KEY (manager_id) REFERENCES Users(user_id)
- FOREIGN KEY (season_id) REFERENCES Seasons(season_id)
- INDEX (season_id)
- INDEX (manager_id)

**Business Rules**:
- team_name must be unique per season (application enforced)
- player_count updated automatically

---

#### Table 4: Players
**Purpose**: Store player information and statistics

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| player_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique player identifier |
| player_name | VARCHAR(100) | NOT NULL | Player full name |
| team_id | INT | FOREIGN KEY → Teams(team_id) | Associated team |
| jersey_number | INT | NOT NULL, CHECK (> 0) | Jersey number |
| position | ENUM | NOT NULL | Goalkeeper, Defender, Midfielder, Forward |
| date_of_birth | DATE | NULL | Player DOB |
| goals_scored | INT | DEFAULT 0 | Total goals |
| yellow_cards | INT | DEFAULT 0 | Total yellow cards |
| red_cards | INT | DEFAULT 0 | Total red cards |
| status | ENUM | DEFAULT 'active' | active, inactive, suspended |

**Indexes**:
- PRIMARY KEY (player_id)
- FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE
- UNIQUE (team_id, jersey_number)
- INDEX (team_id)

**Business Rules**:
- Maximum 25 players per team (application enforced)
- jersey_number must be unique per team
- Statistics updated automatically via match events

---

#### Table 5: Matches
**Purpose**: Store match information

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| match_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique match identifier |
| home_team_id | INT | FOREIGN KEY → Teams(team_id) | Home team |
| away_team_id | INT | FOREIGN KEY → Teams(team_id) | Away team |
| match_datetime | DATETIME | NOT NULL | Match date and time |
| venue | VARCHAR(100) | NULL | Match venue |
| referee_id | INT | FOREIGN KEY → Users(user_id) | Assigned referee |
| season_id | INT | FOREIGN KEY → Seasons(season_id) | Associated season |
| match_status | ENUM | DEFAULT 'scheduled' | scheduled, completed, cancelled, postponed |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |

**Indexes**:
- PRIMARY KEY (match_id)
- FOREIGN KEY (home_team_id) REFERENCES Teams(team_id)
- FOREIGN KEY (away_team_id) REFERENCES Teams(team_id)
- FOREIGN KEY (referee_id) REFERENCES Users(user_id)
- FOREIGN KEY (season_id) REFERENCES Seasons(season_id)
- INDEX (season_id)
- INDEX (match_status)
- INDEX (match_datetime)

**Business Rules**:
- home_team_id ≠ away_team_id (application enforced)
- No overlapping matches for same team (application enforced)

---

#### Table 6: Match_Results
**Purpose**: Store match scores and confirmation

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| result_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique result identifier |
| match_id | INT | FOREIGN KEY → Matches(match_id), UNIQUE | Associated match |
| home_score | INT | NOT NULL, CHECK (≥ 0) | Home team score |
| away_score | INT | NOT NULL, CHECK (≥ 0) | Away team score |
| entry_time | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Score entry time |
| confirmed_by | INT | FOREIGN KEY → Users(user_id), NULL | Confirming user |
| confirmation_time | TIMESTAMP | NULL | Confirmation time |

**Indexes**:
- PRIMARY KEY (result_id)
- FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE
- FOREIGN KEY (confirmed_by) REFERENCES Users(user_id)
- UNIQUE (match_id)

**Business Rules**:
- Only one result per match
- Scores must be non-negative
- Confirmation triggers standings update

---

#### Table 7: Match_Events
**Purpose**: Store match events (goals, cards)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| event_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique event identifier |
| match_id | INT | FOREIGN KEY → Matches(match_id) | Associated match |
| player_id | INT | FOREIGN KEY → Players(player_id) | Player involved |
| event_type | ENUM | NOT NULL | goal, penalty_goal, own_goal, yellow_card, red_card |
| minute | INT | NOT NULL, CHECK (≥ 0 AND ≤ 120) | Event minute |

**Indexes**:
- PRIMARY KEY (event_id)
- FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE
- FOREIGN KEY (player_id) REFERENCES Players(player_id)
- INDEX (match_id)
- INDEX (event_type)

**Business Rules**:
- Minute must be between 0 and 120
- Player must be from one of the match teams (application enforced)

---

#### Table 8: League_Standings
**Purpose**: Track team standings in each season

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| standing_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique standing identifier |
| team_id | INT | FOREIGN KEY → Teams(team_id) | Associated team |
| season_id | INT | FOREIGN KEY → Seasons(season_id) | Associated season |
| matches_played | INT | DEFAULT 0 | Total matches played |
| wins | INT | DEFAULT 0 | Total wins |
| draws | INT | DEFAULT 0 | Total draws |
| losses | INT | DEFAULT 0 | Total losses |
| goals_for | INT | DEFAULT 0 | Total goals scored |
| goals_against | INT | DEFAULT 0 | Total goals conceded |
| goal_difference | INT | GENERATED ALWAYS AS (goals_for - goals_against) | Calculated GD |
| points | INT | DEFAULT 0 | Total points |

**Indexes**:
- PRIMARY KEY (standing_id)
- FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE
- FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE
- UNIQUE (team_id, season_id)
- INDEX (season_id)
- INDEX (points)

**Business Rules**:
- Updated automatically on match result confirmation
- Sorted by points DESC, goal_difference DESC, goals_for DESC
- goal_difference is a computed column

---

#### Table 9: Match_Comments
**Purpose**: Store user comments on matches

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| comment_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique comment identifier |
| match_id | INT | FOREIGN KEY → Matches(match_id) | Associated match |
| user_id | INT | FOREIGN KEY → Users(user_id) | Comment author |
| comment_text | TEXT | NOT NULL | Comment content |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Comment creation time |

**Indexes**:
- PRIMARY KEY (comment_id)
- FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE
- FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
- INDEX (match_id)
- INDEX (user_id)

**Business Rules**:
- Maximum 1000 characters per comment (application enforced)
- Comment cannot be empty
- Admins can delete any comment
- Users can delete own comments

---

### 7.3 Database Integrity Constraints

#### Referential Integrity
- All foreign keys enforce ON DELETE CASCADE or ON DELETE RESTRICT
- Orphaned records automatically cleaned up
- Transaction support for multi-table operations

#### Domain Constraints
- ENUM types for limited value sets
- CHECK constraints for value ranges
- NOT NULL constraints where applicable

#### Entity Integrity
- All tables have PRIMARY KEY
- AUTO_INCREMENT for surrogate keys
- UNIQUE constraints for natural keys

#### Semantic Constraints (Application Layer)
- Business rule enforcement in API layer
- Validation before database operations
- Meaningful error messages

---

## 8. Appendices

### 8.1 Glossary

| Term | Definition |
|------|------------|
| **Admin** | User with full system access and control |
| **CORS** | Cross-Origin Resource Sharing - security feature |
| **Fan** | Regular user with read-only access plus commenting |
| **GD** | Goal Difference (Goals For - Goals Against) |
| **JWT** | JSON Web Token - authentication standard |
| **Organizer** | User who manages seasons and matches |
| **RBAC** | Role-Based Access Control |
| **Referee** | User authorized to enter match scores |
| **REST** | Representational State Transfer - API design |
| **SPA** | Single Page Application |
| **TeamManager** | User who manages a specific team |

### 8.2 Acronyms and Abbreviations

| Acronym | Expansion |
|---------|-----------|
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete |
| DBMS | Database Management System |
| FK | Foreign Key |
| GF | Goals For |
| GA | Goals Against |
| HTTP | Hypertext Transfer Protocol |
| HTTPS | HTTP Secure |
| JSON | JavaScript Object Notation |
| ORM | Object-Relational Mapping |
| PK | Primary Key |
| SQL | Structured Query Language |
| TLS | Transport Layer Security |
| UI | User Interface |
| UX | User Experience |
| WCAG | Web Content Accessibility Guidelines |
| XSS | Cross-Site Scripting |

### 8.3 Sample Data Requirements

For testing and demonstration purposes, the system should include:

- **5 Users**: One for each role (Admin, Organizer, TeamManager, Referee, Fan)
- **2 Seasons**: One active, one completed
- **8 Teams**: Distributed across seasons
- **150+ Players**: ~20 players per team
- **20+ Matches**: Mix of scheduled, completed, and confirmed
- **50+ Match Events**: Goals and cards
- **10+ Comments**: Across various matches

### 8.4 Demo Credentials

```
Admin:
  Username: admin
  Password: admin123
  Role: Admin

Organizer:
  Username: organizer1
  Password: organizer123
  Role: Organizer

Team Manager:
  Username: manager1
  Password: manager123
  Role: TeamManager

Referee:
  Username: referee1
  Password: referee123
  Role: Referee

Fan:
  Username: fan1
  Password: fan123
  Role: Fan
```

### 8.5 System Architecture Diagram

```
┌──────────────────────────────────────────────────────────┐
│                     Client Layer                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │    React Application (Port 3001)                 │   │
│  │  - Components  - Pages  - Context  - Routing    │   │
│  └──────────────────────────────────────────────────┘   │
└───────────────────┬──────────────────────────────────────┘
                    │ HTTPS/HTTP (REST API)
                    │ JSON Request/Response
                    ↓
┌──────────────────────────────────────────────────────────┐
│                   Application Layer                      │
│  ┌──────────────────────────────────────────────────┐   │
│  │       Flask Backend (Port 5001)                  │   │
│  │  ┌────────────┐  ┌────────────┐  ┌───────────┐ │   │
│  │  │   Routes   │  │ Middleware │  │   Utils   │ │   │
│  │  │ (8 modules)│  │   (Auth)   │  │ (Helpers) │ │   │
│  │  └────────────┘  └────────────┘  └───────────┘ │   │
│  └──────────────────────────────────────────────────┘   │
└───────────────────┬──────────────────────────────────────┘
                    │ SQL Queries
                    │ Connection Pool
                    ↓
┌──────────────────────────────────────────────────────────┐
│                     Data Layer                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │         MySQL Database (Port 3306)               │   │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌─────────┐  │   │
│  │  │ Users  │ │ Teams  │ │Players │ │ Matches │  │   │
│  │  └────────┘ └────────┘ └────────┘ └─────────┘  │   │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌─────────┐  │   │
│  │  │Seasons │ │Standing│ │Results │ │Comments │  │   │
│  │  └────────┘ └────────┘ └────────┘ └─────────┘  │   │
│  │  ┌────────┐                                      │   │
│  │  │ Events │                                      │   │
│  │  └────────┘                                      │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

### 8.6 Technology Stack Details

#### Backend Dependencies
```
Flask==3.0.0
Flask-CORS==4.0.0
PyJWT==2.8.0
PyMySQL==1.1.0
python-dotenv==1.0.0
Werkzeug==3.0.1
```

#### Frontend Dependencies
```
react@18.2.0
react-dom@18.2.0
react-router-dom@6.20.0
axios@1.6.2
tailwindcss@3.3.6
vite@5.0.8
```

### 8.7 File Structure

```
playfooty/
├── backend/
│   ├── app.py                          # Main application
│   ├── requirements.txt                # Python dependencies
│   ├── .env.example                    # Environment template
│   ├── database/
│   │   └── db.py                       # Database handler
│   ├── middleware/
│   │   └── auth.py                    # JWT middleware
│   ├── routes/
│   │   ├── auth.py                    # Authentication routes
│   │   ├── users.py                   # User management
│   │   ├── teams.py                   # Team management
│   │   ├── players.py                 # Player management
│   │   ├── matches.py                 # Match management
│   │   ├── seasons.py                 # Season management
│   │   ├── standings.py               # Standings routes
│   │   ├── match_stats.py             # Match statistics
│   │   └── comments.py                # Comments routes
│   └── migrations/
│       ├── add_match_comments.sql     # Comments migration
│       └── run_migration.py           # Migration runner
├── frontend/
│   ├── src/
│   │   ├── main.tsx                   # Entry point
│   │   ├── App.tsx                    # Main component
│   │   ├── index.css                  # Global styles
│   │   ├── context/
│   │   │   └── AuthContext.tsx        # Auth context
│   │   ├── components/
│   │   │   ├── Layout.tsx             # Main layout
│   │   │   └── PrivateRoute.tsx       # Protected routes
│   │   └── pages/
│   │       ├── Login.tsx              # Login page
│   │       ├── Register.tsx           # Registration page
│   │       ├── Dashboard.tsx          # Dashboard
│   │       ├── Teams.tsx              # Teams list
│   │       ├── TeamDetail.tsx         # Team details
│   │       ├── Players.tsx            # Players list
│   │       ├── Matches.tsx            # Matches list
│   │       ├── MatchDetail.tsx        # Match details + comments
│   │       ├── MatchScoreEntry.tsx    # Score entry form
│   │       ├── Standings.tsx          # League standings
│   │       ├── Profile.tsx            # User profile
│   │       ├── SeasonManagement.tsx   # Season management
│   │       ├── MatchManagement.tsx    # Match management
│   │       ├── MyTeamManagement.tsx   # Team management
│   │       └── UserManagement.tsx     # User management (Admin)
│   ├── package.json                   # Dependencies
│   ├── vite.config.ts                # Vite config
│   └── tailwind.config.js            # Tailwind config
├── README.md                          # Main documentation
├── SETUP_GUIDE.md                    # Setup instructions
├── PROJECT_SUMMARY.md                # Project summary
└── SRS_DOCUMENT.md                   # This document
```

### 8.8 Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-10-01 | Development Team | Initial SRS creation |
| 1.5 | 2025-10-15 | Development Team | Added user management features |
| 2.0 | 2025-10-27 | Development Team | Added match comments system, updated all sections |

### 8.9 Future Enhancements

**Planned for Version 3.0:**
1. Real-time match updates via WebSockets
2. Advanced statistics and analytics dashboard
3. Email notifications for important events
4. Player performance ratings
5. Tournament bracket system
6. Mobile application (iOS/Android)
7. Export functionality (PDF reports)
8. Dark mode UI theme
9. Multi-language support
10. Advanced search and filtering

**Technical Improvements:**
1. Unit and integration tests
2. CI/CD pipeline setup
3. Docker containerization
4. Redis caching layer
5. GraphQL API option
6. Elasticsearch for advanced search
7. S3 integration for file uploads
8. CDN integration for static assets

---

## Document Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Lead | | | |
| Technical Lead | | | |
| Database Administrator | | | |
| QA Lead | | | |
| Stakeholder | | | |

---

**End of Software Requirements Specification**

**Document Status:** Complete
**Version:** 2.0
**Last Updated:** October 27, 2025
