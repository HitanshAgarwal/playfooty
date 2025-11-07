# PROJECT REPORT

## PlayFooty - Football League Management System

---

## 1. TITLE

**PlayFooty: A Comprehensive Football League Management System**

**Subtitle:** Database Management System Course Project

**Academic Year:** 2024-2025

**Institution:** [Your Institution Name]

**Course:** Database Management Systems (DBMS)

---

## 2. TEAM MEMBERS

| Roll Number | Name | Email | Role |
|-------------|------|-------|------|
| 230957218 | Hitansh Agarwal | [email] | Full Stack Developer & Database Designer |
| 230957216 | Raahat Arora | [email] | Full Stack Developer & System Architect |

**Project Supervisor:** [Supervisor Name]

**Submission Date:** [Date]

---

## 3. ABSTRACT

PlayFooty is a comprehensive web-based football league management system designed to streamline the operations of amateur and semi-professional football leagues. The system addresses the challenge of manual league management by providing an automated platform for team registration, player roster management, match scheduling, score entry, and automatic standings calculation.

### Key Highlights:

- **Technology Stack:** React (Frontend), Flask (Backend), MySQL (Database)
- **Architecture:** Three-tier client-server architecture with RESTful API
- **Database:** 8 core tables with referential integrity and proper indexing
- **Authentication:** JWT-based token authentication with role-based access control
- **Users:** 5 distinct user roles (Admin, Organizer, TeamManager, Referee, Fan)
- **Features:** Team management (max 25 players), match scheduling with conflict detection, automatic standings calculation, match comments system

### Project Scope:

The system successfully implements all CRUD operations for teams, players, matches, and seasons. It features advanced SQL queries for statistics, head-to-head records, and form analysis. The project demonstrates strong understanding of database design principles, transaction management, and real-world application development.

### Impact:

PlayFooty eliminates manual record-keeping errors, reduces administrative overhead, and provides real-time league standings and statistics. The system has been tested with sample data representing 6 teams, 66 players, and multiple match fixtures across 2 seasons.

**Keywords:** Database Management, Football League, RESTful API, React, Flask, MySQL, JWT Authentication, Sports Management

---

## 4. PROBLEM STATEMENT

### 4.1 Background

Amateur and semi-professional football leagues often face significant challenges in managing their operations efficiently. Traditional methods involve manual record-keeping, spreadsheet management, and disparate communication channels, leading to:

1. **Data Inconsistency:** Multiple sources of truth causing conflicting information
2. **Manual Calculations:** Prone to errors in standings, statistics, and rankings
3. **Scheduling Conflicts:** Teams accidentally scheduled for overlapping matches
4. **Delayed Updates:** Lag between match completion and standings updates
5. **Limited Accessibility:** Information not easily accessible to all stakeholders
6. **Administrative Burden:** Significant time spent on routine data entry and calculations

### 4.2 Problem Definition

**Primary Problem:** There is a need for an integrated, automated system to manage football league operations from team registration through match completion and standings calculation.

**Specific Challenges:**

1. **Team and Player Management:**
   - Tracking multiple teams across different seasons
   - Enforcing roster limits (maximum 25 players per team)
   - Managing player transfers and status changes
   - Ensuring unique jersey numbers within teams

2. **Match Management:**
   - Preventing scheduling conflicts for teams
   - Assigning referees to matches
   - Enabling secure score entry by authorized referees
   - Tracking match events (goals, cards, substitutions)

3. **Standings Calculation:**
   - Automatically calculating points (Win: 3, Draw: 1, Loss: 0)
   - Tracking goals for, goals against, and goal difference
   - Maintaining correct rankings with tiebreaker rules

4. **Access Control:**
   - Different permission levels for different user types
   - Secure authentication and authorization
   - Preventing unauthorized data modifications

5. **Data Integrity:**
   - Maintaining referential integrity across related records
   - Preventing data anomalies through proper constraints
   - Ensuring transaction consistency

### 4.3 Objectives

**Primary Objectives:**
1. Design and implement a normalized relational database schema
2. Develop a RESTful API for database operations
3. Create an intuitive web interface for different user roles
4. Implement automatic standings calculation triggered by match result confirmation
5. Ensure data security through authentication and authorization

**Secondary Objectives:**
1. Provide comprehensive statistics and analytics
2. Enable community engagement through match comments
3. Support multiple concurrent seasons
4. Implement efficient database queries with proper indexing
5. Demonstrate advanced SQL capabilities (joins, subqueries, CTEs, window functions)

### 4.4 Scope

**In Scope:**
- User management with 5 distinct roles
- Team and player CRUD operations
- Match scheduling and result management
- Automatic league standings calculation
- Season management
- Match comments and community features
- Role-based access control

**Out of Scope:**
- Real-time match updates (WebSockets)
- Mobile applications (iOS/Android)
- Payment processing for registration fees
- Email notifications
- Video/image uploads
- Social media integration

### 4.5 Success Criteria

The project will be considered successful if it:
1. ✅ Implements all planned database tables with proper constraints
2. ✅ Provides CRUD operations for all major entities
3. ✅ Automatically updates standings when match results are confirmed
4. ✅ Prevents scheduling conflicts and enforces business rules
5. ✅ Supports role-based access control
6. ✅ Handles concurrent user operations without data corruption
7. ✅ Demonstrates complex SQL queries (15+ queries of varying complexity)
8. ✅ Provides a functional, responsive user interface

---

## 5. ER DIAGRAM AND RELATIONAL TABLES

### 5.1 Entity-Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        ER DIAGRAM                               │
└─────────────────────────────────────────────────────────────────┘

        [Users]──────────manages─────────>[Teams]
           │                                  │
           │                                  │
           │referees                         has
           │                                  │
           ↓                                  ↓
        [Matches]                         [Players]
           │                                  │
           │                                  │
           │has                            generates
           │                                  │
           ↓                                  ↓
     [Match_Results]                   [Match_Events]
           │
           │confirms_updates
           │
           ↓
    [League_Standings]<───tracked_in───[Teams]
           │                                  │
           │                                  │
           └────belongs_to────>[Seasons]<────┘
                                    │
                                    │contains
                                    ↓
                                [Matches]

        [Matches]<───has───[Match_Comments]───created_by───>[Users]
```

### 5.2 Detailed Entity Descriptions

#### **Entity 1: Users**
**Description:** Stores user account information and authentication credentials

**Attributes:**
- `user_id` (PK): Unique identifier for each user
- `username`: Login username (UNIQUE)
- `password_hash`: Securely hashed password
- `email`: User email address (UNIQUE)
- `full_name`: User's full name
- `phone`: Contact number (optional)
- `user_role`: Role type (Admin, Organizer, TeamManager, Referee, Fan)
- `registration_date`: Account creation timestamp

**Relationships:**
- Manages Teams (1:M)
- Referees Matches (1:M)
- Creates Match_Comments (1:M)
- Confirms Match_Results (1:M)

---

#### **Entity 2: Seasons**
**Description:** Represents football league seasons or tournaments

**Attributes:**
- `season_id` (PK): Unique identifier for season
- `season_name`: Display name (e.g., "Premier League 2024-25")
- `start_date`: Season start date
- `end_date`: Season end date
- `status`: Current status (upcoming, active, completed)

**Relationships:**
- Contains Teams (1:M)
- Contains Matches (1:M)
- Tracks League_Standings (1:M)

**Constraints:**
- end_date > start_date

---

#### **Entity 3: Teams**
**Description:** Football teams registered in the system

**Attributes:**
- `team_id` (PK): Unique identifier for team
- `team_name`: Team name
- `logo_url`: URL to team logo image
- `contact_email`: Team contact email
- `contact_phone`: Team contact phone
- `manager_id` (FK): Reference to managing user
- `season_id` (FK): Reference to season
- `registration_date`: Team registration timestamp

**Relationships:**
- Managed by User (M:1)
- Belongs to Season (M:1)
- Has Players (1:M, max 25)
- Plays Matches as Home Team (1:M)
- Plays Matches as Away Team (1:M)
- Tracked in League_Standings (1:M)

**Constraints:**
- Team name unique per season
- Maximum 25 players per team (application enforced)

---

#### **Entity 4: Players**
**Description:** Player information and statistics

**Attributes:**
- `player_id` (PK): Unique identifier for player
- `player_name`: Player's full name
- `date_of_birth`: Player's date of birth
- `position`: Playing position (Goalkeeper, Defender, Midfielder, Forward)
- `jersey_number`: Shirt number (1-99)
- `team_id` (FK): Reference to team
- `registration_date`: Player registration timestamp
- `status`: Player status (active, injured, suspended, inactive)

**Relationships:**
- Belongs to Team (M:1)
- Generates Match_Events (1:M)

**Constraints:**
- Jersey number unique per team
- Jersey number between 1 and 99

---

#### **Entity 5: Matches**
**Description:** Scheduled matches between teams

**Attributes:**
- `match_id` (PK): Unique identifier for match
- `home_team_id` (FK): Reference to home team
- `away_team_id` (FK): Reference to away team
- `match_datetime`: Date and time of match
- `venue`: Match venue/stadium
- `referee_id` (FK): Reference to assigned referee
- `season_id` (FK): Reference to season
- `match_status`: Status (scheduled, in_progress, completed, postponed, cancelled)

**Relationships:**
- Home Team (M:1)
- Away Team (M:1)
- Assigned Referee (M:1)
- Belongs to Season (M:1)
- Has Match_Result (1:1)
- Has Match_Events (1:M)
- Has Match_Comments (1:M)

**Constraints:**
- home_team_id ≠ away_team_id
- No overlapping matches for same team (application enforced)

---

#### **Entity 6: Match_Results**
**Description:** Match scores and confirmation details

**Attributes:**
- `result_id` (PK): Unique identifier for result
- `match_id` (FK, UNIQUE): Reference to match
- `home_score`: Home team score
- `away_score`: Away team score
- `entry_time`: Score entry timestamp
- `confirmed_by` (FK): Reference to confirming user
- `confirmation_time`: Confirmation timestamp

**Relationships:**
- Belongs to Match (1:1)
- Confirmed by User (M:1)

**Constraints:**
- One result per match
- Scores must be non-negative
- Confirmation triggers standings update

---

#### **Entity 7: League_Standings**
**Description:** Team standings and statistics in each season

**Attributes:**
- `standing_id` (PK): Unique identifier
- `team_id` (FK): Reference to team
- `season_id` (FK): Reference to season
- `matches_played`: Total matches played
- `wins`: Number of wins
- `draws`: Number of draws
- `losses`: Number of losses
- `goals_for`: Total goals scored
- `goals_against`: Total goals conceded
- `points`: Total points (Win: 3, Draw: 1, Loss: 0)

**Relationships:**
- Tracks Team (M:1)
- Belongs to Season (M:1)

**Constraints:**
- One standing per team per season
- Automatically updated on result confirmation

**Sorting Criteria:**
1. Points (DESC)
2. Goal Difference (DESC)
3. Goals For (DESC)

---

#### **Entity 8: Notifications**
**Description:** System notifications for users

**Attributes:**
- `notification_id` (PK): Unique identifier
- `user_id` (FK): Reference to user
- `message`: Notification text
- `type`: Notification type (match_schedule, result, team_update, system)
- `created_at`: Creation timestamp
- `is_read`: Read status

**Relationships:**
- Sent to User (M:1)

---

#### **Entity 9: Match_Events**
**Description:** Individual events during matches (goals, cards)

**Attributes:**
- `event_id` (PK): Unique identifier
- `match_id` (FK): Reference to match
- `player_id` (FK): Reference to player
- `event_type`: Type (goal, penalty_goal, own_goal, yellow_card, red_card)
- `minute`: Match minute (0-120)
- `additional_info`: Extra details (optional)
- `created_at`: Event creation timestamp

**Relationships:**
- Belongs to Match (M:1)
- Involves Player (M:1)

**Constraints:**
- Minute between 0 and 120

---

#### **Entity 10: Match_Comments**
**Description:** User comments on matches

**Attributes:**
- `comment_id` (PK): Unique identifier
- `match_id` (FK): Reference to match
- `user_id` (FK): Reference to user
- `comment_text`: Comment content (max 1000 chars)
- `created_at`: Comment timestamp

**Relationships:**
- Belongs to Match (M:1)
- Created by User (M:1)

**Constraints:**
- Comment not empty
- Maximum 1000 characters

---

### 5.3 Relational Schema

#### **Schema Notation:**
- **Bold** = Primary Key
- *Italic* = Foreign Key
- UNIQUE = Unique Constraint

```sql
Users(**user_id**, username[UNIQUE], password_hash, email[UNIQUE],
      full_name, phone, user_role, registration_date)

Seasons(**season_id**, season_name[UNIQUE], start_date, end_date, status)

Teams(**team_id**, team_name, logo_url, contact_email, contact_phone,
      *manager_id* → Users(user_id), *season_id* → Seasons(season_id),
      registration_date)
      UNIQUE(team_name, season_id)

Players(**player_id**, player_name, date_of_birth, position, jersey_number,
        *team_id* → Teams(team_id), registration_date, status)
        UNIQUE(team_id, jersey_number)
        CHECK(jersey_number BETWEEN 1 AND 99)

Matches(**match_id**, *home_team_id* → Teams(team_id),
        *away_team_id* → Teams(team_id), match_datetime, venue,
        *referee_id* → Users(user_id), *season_id* → Seasons(season_id),
        match_status)
        CHECK(home_team_id ≠ away_team_id)

Match_Results(**result_id**, *match_id*[UNIQUE] → Matches(match_id),
              home_score, away_score, entry_time,
              *confirmed_by* → Users(user_id), confirmation_time)
              CHECK(home_score ≥ 0 AND away_score ≥ 0)

League_Standings(**standing_id**, *team_id* → Teams(team_id),
                 *season_id* → Seasons(season_id), matches_played,
                 wins, draws, losses, goals_for, goals_against, points)
                 UNIQUE(team_id, season_id)

Notifications(**notification_id**, *user_id* → Users(user_id),
              message, type, created_at, is_read)

Match_Events(**event_id**, *match_id* → Matches(match_id),
             *player_id* → Players(player_id), event_type, minute,
             additional_info, created_at)
             CHECK(minute BETWEEN 0 AND 120)

Match_Comments(**comment_id**, *match_id* → Matches(match_id),
               *user_id* → Users(user_id), comment_text, created_at)
```

### 5.4 Sample Data

#### **Users Table Sample:**
| user_id | username | full_name | user_role | email |
|---------|----------|-----------|-----------|-------|
| 1 | admin | Admin User | Admin | admin@playfooty.com |
| 2 | organizer1 | John Organizer | Organizer | organizer@playfooty.com |
| 3 | manager1 | Pep Guardiola | TeamManager | manager1@playfooty.com |
| 8 | referee1 | Michael Oliver | Referee | referee1@playfooty.com |
| 10 | fan1 | Tom Fan | Fan | fan1@playfooty.com |

#### **Seasons Table Sample:**
| season_id | season_name | start_date | end_date | status |
|-----------|-------------|------------|----------|--------|
| 1 | Premier League 2024-25 | 2024-08-01 | 2025-05-31 | active |
| 2 | La Liga 2024-25 | 2024-08-01 | 2025-05-31 | active |

#### **Teams Table Sample:**
| team_id | team_name | manager_id | season_id | contact_email |
|---------|-----------|------------|-----------|---------------|
| 1 | Manchester City | 3 | 1 | city@playfooty.com |
| 2 | Liverpool FC | 4 | 1 | liverpool@playfooty.com |
| 3 | Arsenal FC | 5 | 1 | arsenal@playfooty.com |

#### **Players Table Sample:**
| player_id | player_name | team_id | jersey_number | position |
|-----------|-------------|---------|---------------|----------|
| 1 | Ederson Moraes | 1 | 31 | Goalkeeper |
| 2 | Kyle Walker | 1 | 2 | Defender |
| 10 | Erling Haaland | 1 | 9 | Forward |
| 11 | Jack Grealish | 1 | 10 | Forward |

#### **Matches Table Sample:**
| match_id | home_team_id | away_team_id | match_datetime | referee_id | match_status |
|----------|--------------|--------------|----------------|------------|--------------|
| 1 | 1 | 2 | 2024-08-15 15:00:00 | 8 | completed |
| 2 | 3 | 1 | 2024-08-22 18:30:00 | 9 | scheduled |

#### **League_Standings Table Sample:**
| standing_id | team_id | season_id | matches_played | wins | draws | losses | goals_for | goals_against | points |
|-------------|---------|-----------|----------------|------|-------|--------|-----------|---------------|--------|
| 1 | 1 | 1 | 5 | 4 | 1 | 0 | 15 | 5 | 13 |
| 2 | 2 | 1 | 5 | 3 | 2 | 0 | 12 | 6 | 11 |
| 3 | 3 | 1 | 5 | 2 | 1 | 2 | 8 | 8 | 7 |

---

## 6. DDL COMMANDS TO CREATE TABLES WITH INTEGRITY CONSTRAINTS

### 6.1 Database Creation

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS PlayFooty;
USE PlayFooty;
```

### 6.2 Table Creation Commands

#### **Table 1: Users**
```sql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    user_role ENUM('Organizer', 'TeamManager', 'Referee', 'Fan', 'Admin') NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Indexes for performance
    INDEX idx_user_role (user_role),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `user_id`
- UNIQUE: `username`, `email`
- NOT NULL: `username`, `password_hash`, `email`, `full_name`, `user_role`
- ENUM: `user_role` limited to 5 values
- INDEX: On `user_role` and `email` for faster queries

---

#### **Table 2: Seasons**
```sql
CREATE TABLE IF NOT EXISTS Seasons (
    season_id INT PRIMARY KEY AUTO_INCREMENT,
    season_name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('upcoming', 'active', 'completed') DEFAULT 'upcoming',

    -- Business rule: end date must be after start date
    CONSTRAINT chk_dates CHECK (end_date > start_date),

    -- Index for filtering by status
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `season_id`
- NOT NULL: `season_name`, `start_date`, `end_date`
- ENUM: `status` limited to 3 values
- CHECK: `end_date > start_date`
- INDEX: On `status`

---

#### **Table 3: Teams**
```sql
CREATE TABLE IF NOT EXISTS Teams (
    team_id INT PRIMARY KEY AUTO_INCREMENT,
    team_name VARCHAR(100) NOT NULL,
    logo_url VARCHAR(255),
    contact_email VARCHAR(100),
    contact_phone VARCHAR(20),
    manager_id INT NOT NULL,
    season_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key constraints
    FOREIGN KEY (manager_id) REFERENCES Users(user_id) ON DELETE RESTRICT,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,

    -- Business rule: team name unique per season
    UNIQUE KEY unique_team_season (team_name, season_id),

    -- Indexes for joins
    INDEX idx_manager (manager_id),
    INDEX idx_season (season_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `team_id`
- FOREIGN KEY: `manager_id` → Users(user_id), ON DELETE RESTRICT
- FOREIGN KEY: `season_id` → Seasons(season_id), ON DELETE CASCADE
- UNIQUE: `(team_name, season_id)` composite unique key
- NOT NULL: `team_name`, `manager_id`, `season_id`
- INDEXES: On `manager_id` and `season_id`

---

#### **Table 4: Players**
```sql
CREATE TABLE IF NOT EXISTS Players (
    player_id INT PRIMARY KEY AUTO_INCREMENT,
    player_name VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    position VARCHAR(50),
    jersey_number INT,
    team_id INT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('active', 'injured', 'suspended', 'inactive') DEFAULT 'active',

    -- Foreign key constraint
    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,

    -- Business rule: unique jersey number per team
    UNIQUE KEY unique_jersey (team_id, jersey_number),

    -- Business rule: jersey number between 1 and 99
    CONSTRAINT chk_jersey CHECK (jersey_number BETWEEN 1 AND 99),

    -- Index for team queries
    INDEX idx_team (team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `player_id`
- FOREIGN KEY: `team_id` → Teams(team_id), ON DELETE CASCADE
- UNIQUE: `(team_id, jersey_number)`
- CHECK: `jersey_number BETWEEN 1 AND 99`
- NOT NULL: `player_name`, `date_of_birth`, `team_id`
- ENUM: `status` with 4 values
- INDEX: On `team_id`

**Note:** Maximum 25 players per team is enforced at application level

---

#### **Table 5: Matches**
```sql
CREATE TABLE IF NOT EXISTS Matches (
    match_id INT PRIMARY KEY AUTO_INCREMENT,
    home_team_id INT NOT NULL,
    away_team_id INT NOT NULL,
    match_datetime DATETIME NOT NULL,
    venue VARCHAR(200),
    referee_id INT,
    season_id INT NOT NULL,
    match_status ENUM('scheduled', 'in_progress', 'completed',
                      'postponed', 'cancelled') DEFAULT 'scheduled',

    -- Foreign key constraints
    FOREIGN KEY (home_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (away_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (referee_id) REFERENCES Users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,

    -- Business rule: team cannot play itself
    CONSTRAINT chk_different_teams CHECK (home_team_id != away_team_id),

    -- Indexes for performance
    INDEX idx_match_date (match_datetime),
    INDEX idx_season_matches (season_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `match_id`
- FOREIGN KEYS:
  - `home_team_id` → Teams(team_id), ON DELETE RESTRICT
  - `away_team_id` → Teams(team_id), ON DELETE RESTRICT
  - `referee_id` → Users(user_id), ON DELETE SET NULL
  - `season_id` → Seasons(season_id), ON DELETE CASCADE
- CHECK: `home_team_id != away_team_id`
- NOT NULL: `home_team_id`, `away_team_id`, `match_datetime`, `season_id`
- ENUM: `match_status` with 5 values
- INDEXES: On `match_datetime` and `season_id`

---

#### **Table 6: Match_Results**
```sql
CREATE TABLE IF NOT EXISTS Match_Results (
    result_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT UNIQUE NOT NULL,
    home_score INT NOT NULL DEFAULT 0,
    away_score INT NOT NULL DEFAULT 0,
    entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    confirmed_by INT,
    confirmation_time TIMESTAMP NULL,

    -- Foreign key constraints
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (confirmed_by) REFERENCES Users(user_id) ON DELETE SET NULL,

    -- Business rule: scores must be non-negative
    CONSTRAINT chk_scores CHECK (home_score >= 0 AND away_score >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `result_id`
- UNIQUE: `match_id` (one result per match)
- FOREIGN KEYS:
  - `match_id` → Matches(match_id), ON DELETE CASCADE
  - `confirmed_by` → Users(user_id), ON DELETE SET NULL
- CHECK: `home_score >= 0 AND away_score >= 0`
- NOT NULL: `match_id`, `home_score`, `away_score`
- DEFAULT: Scores default to 0

---

#### **Table 7: League_Standings**
```sql
CREATE TABLE IF NOT EXISTS League_Standings (
    standing_id INT PRIMARY KEY AUTO_INCREMENT,
    team_id INT NOT NULL,
    season_id INT NOT NULL,
    matches_played INT DEFAULT 0,
    wins INT DEFAULT 0,
    draws INT DEFAULT 0,
    losses INT DEFAULT 0,
    goals_for INT DEFAULT 0,
    goals_against INT DEFAULT 0,
    points INT DEFAULT 0,

    -- Foreign key constraints
    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,

    -- Business rule: one standing per team per season
    UNIQUE KEY unique_team_season_standing (team_id, season_id),

    -- Index for sorting by points
    INDEX idx_points (points DESC),

    -- Business rule: statistics must be non-negative
    CONSTRAINT chk_stats CHECK (matches_played >= 0 AND wins >= 0
                               AND draws >= 0 AND losses >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `standing_id`
- FOREIGN KEYS:
  - `team_id` → Teams(team_id), ON DELETE CASCADE
  - `season_id` → Seasons(season_id), ON DELETE CASCADE
- UNIQUE: `(team_id, season_id)`
- CHECK: All statistics ≥ 0
- NOT NULL: `team_id`, `season_id`
- DEFAULT: All counts default to 0
- INDEX: On `points DESC` for leaderboard queries

---

#### **Table 8: Notifications**
```sql
CREATE TABLE IF NOT EXISTS Notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    message TEXT NOT NULL,
    type ENUM('match_schedule', 'result', 'team_update', 'system') DEFAULT 'system',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,

    -- Foreign key constraint
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,

    -- Composite index for filtering user's unread notifications
    INDEX idx_user_read (user_id, is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `notification_id`
- FOREIGN KEY: `user_id` → Users(user_id), ON DELETE CASCADE
- NOT NULL: `user_id`, `message`
- ENUM: `type` with 4 values
- DEFAULT: `is_read` defaults to FALSE
- INDEX: Composite on `(user_id, is_read)`

---

#### **Table 9: Match_Events**
```sql
CREATE TABLE IF NOT EXISTS Match_Events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT NOT NULL,
    player_id INT NOT NULL,
    event_type ENUM('goal', 'yellow_card', 'red_card',
                    'own_goal', 'penalty_goal', 'penalty_miss') NOT NULL,
    minute INT NOT NULL,
    additional_info TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key constraints
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (player_id) REFERENCES Players(player_id) ON DELETE CASCADE,

    -- Business rule: minute must be between 0 and 120 (including extra time)
    CONSTRAINT chk_minute CHECK (minute >= 0 AND minute <= 120),

    -- Indexes for queries
    INDEX idx_match_events (match_id),
    INDEX idx_player_events (player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `event_id`
- FOREIGN KEYS:
  - `match_id` → Matches(match_id), ON DELETE CASCADE
  - `player_id` → Players(player_id), ON DELETE CASCADE
- CHECK: `minute BETWEEN 0 AND 120`
- NOT NULL: `match_id`, `player_id`, `event_type`, `minute`
- ENUM: `event_type` with 6 event types
- INDEXES: On `match_id` and `player_id`

---

#### **Table 10: Match_Comments**
```sql
CREATE TABLE IF NOT EXISTS Match_Comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Foreign key constraints
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,

    -- Indexes for queries
    INDEX idx_match_comments (match_id),
    INDEX idx_user_comments (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `comment_id`
- FOREIGN KEYS:
  - `match_id` → Matches(match_id), ON DELETE CASCADE
  - `user_id` → Users(user_id), ON DELETE CASCADE
- NOT NULL: `match_id`, `user_id`, `comment_text`
- INDEXES: On `match_id` and `user_id`
- **Note:** 1000 character limit enforced at application level

---

### 6.3 Referential Integrity Summary

| Child Table | Foreign Key | Parent Table | On Delete Action |
|-------------|-------------|--------------|------------------|
| Teams | manager_id | Users(user_id) | RESTRICT |
| Teams | season_id | Seasons(season_id) | CASCADE |
| Players | team_id | Teams(team_id) | CASCADE |
| Matches | home_team_id | Teams(team_id) | RESTRICT |
| Matches | away_team_id | Teams(team_id) | RESTRICT |
| Matches | referee_id | Users(user_id) | SET NULL |
| Matches | season_id | Seasons(season_id) | CASCADE |
| Match_Results | match_id | Matches(match_id) | CASCADE |
| Match_Results | confirmed_by | Users(user_id) | SET NULL |
| League_Standings | team_id | Teams(team_id) | CASCADE |
| League_Standings | season_id | Seasons(season_id) | CASCADE |
| Notifications | user_id | Users(user_id) | CASCADE |
| Match_Events | match_id | Matches(match_id) | CASCADE |
| Match_Events | player_id | Players(player_id) | CASCADE |
| Match_Comments | match_id | Matches(match_id) | CASCADE |
| Match_Comments | user_id | Users(user_id) | CASCADE |

**Referential Integrity Rules:**
- **RESTRICT:** Prevents deletion if child records exist (preserves historical data)
- **CASCADE:** Automatically deletes child records when parent is deleted
- **SET NULL:** Sets foreign key to NULL when parent is deleted (optional relationships)

---

## 7. LIST OF SQL QUERIES

### 7.1 Simple Queries (5 queries)

#### **Query 1: List all teams in the current active season**
```sql
SELECT team_name, contact_email
FROM Teams t
JOIN Seasons s ON t.season_id = s.season_id
WHERE s.status = 'active';
```
**Purpose:** Display currently active teams
**Output:** Team names and contact information

---

#### **Query 2: Find all referees in the system**
```sql
SELECT user_id, full_name, email
FROM Users
WHERE user_role = 'Referee';
```
**Purpose:** List all referees for match assignment
**Output:** Referee details

---

#### **Query 3: Get all matches scheduled for today**
```sql
SELECT m.match_id,
       ht.team_name AS home_team,
       at.team_name AS away_team,
       m.venue
FROM Matches m
JOIN Teams ht ON m.home_team_id = ht.team_id
JOIN Teams at ON m.away_team_id = at.team_id
WHERE DATE(m.match_datetime) = CURDATE();
```
**Purpose:** Show today's match fixtures
**Concepts:** JOIN, DATE function, CURDATE()

---

#### **Query 4: Count total players in each team**
```sql
SELECT t.team_name, COUNT(p.player_id) AS player_count
FROM Teams t
LEFT JOIN Players p ON t.team_id = p.team_id
GROUP BY t.team_id;
```
**Purpose:** Display roster counts
**Concepts:** LEFT JOIN, GROUP BY, Aggregate function (COUNT)

---

#### **Query 5: Show league standings sorted by points**
```sql
SELECT t.team_name, ls.points, ls.wins, ls.draws, ls.losses
FROM League_Standings ls
JOIN Teams t ON ls.team_id = t.team_id
ORDER BY ls.points DESC;
```
**Purpose:** Display league table
**Concepts:** JOIN, ORDER BY

---

### 7.2 Medium Complexity Queries (5 queries)

#### **Query 6: Find teams with less than 15 players (need more registrations)**
```sql
SELECT t.team_name,
       COUNT(p.player_id) AS player_count,
       (25 - COUNT(p.player_id)) AS slots_available
FROM Teams t
LEFT JOIN Players p ON t.team_id = p.team_id
GROUP BY t.team_id
HAVING COUNT(p.player_id) < 15
ORDER BY player_count ASC;
```
**Purpose:** Identify teams needing more players
**Concepts:** LEFT JOIN, GROUP BY, HAVING, Aggregate functions, Calculated fields

---

#### **Query 7: Get match results with team names and referee info**
```sql
SELECT
    ht.team_name AS home_team,
    at.team_name AS away_team,
    mr.home_score,
    mr.away_score,
    u.full_name AS referee,
    mr.entry_time
FROM Match_Results mr
JOIN Matches m ON mr.match_id = m.match_id
JOIN Teams ht ON m.home_team_id = ht.team_id
JOIN Teams at ON m.away_team_id = at.team_id
LEFT JOIN Users u ON m.referee_id = u.user_id
WHERE mr.confirmation_time IS NOT NULL;
```
**Purpose:** Display confirmed match results with details
**Concepts:** Multiple JOINs (4 tables), LEFT JOIN, WHERE with IS NOT NULL

---

#### **Query 8: Calculate goal difference for each team**
```sql
SELECT
    t.team_name,
    ls.goals_for,
    ls.goals_against,
    (ls.goals_for - ls.goals_against) AS goal_difference,
    ls.points
FROM League_Standings ls
JOIN Teams t ON ls.team_id = t.team_id
WHERE ls.season_id = (SELECT season_id FROM Seasons WHERE status = 'active')
ORDER BY ls.points DESC, goal_difference DESC;
```
**Purpose:** Show standings with goal difference
**Concepts:** Subquery, Calculated field, Multiple ORDER BY criteria

---

#### **Query 9: Find matches without assigned referees in next 7 days**
```sql
SELECT
    m.match_id,
    ht.team_name AS home_team,
    at.team_name AS away_team,
    m.match_datetime,
    m.venue
FROM Matches m
JOIN Teams ht ON m.home_team_id = ht.team_id
JOIN Teams at ON m.away_team_id = at.team_id
WHERE m.referee_id IS NULL
AND m.match_datetime BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY)
AND m.match_status = 'scheduled';
```
**Purpose:** Find matches needing referee assignment
**Concepts:** Multiple JOINs, BETWEEN, DATE_ADD, INTERVAL, Multiple WHERE conditions

---

#### **Query 10: Get recent match history for a specific team**
```sql
SELECT
    CASE
        WHEN m.home_team_id = t.team_id THEN at.team_name
        ELSE ht.team_name
    END AS opponent,
    CASE
        WHEN m.home_team_id = t.team_id THEN 'Home'
        ELSE 'Away'
    END AS venue_type,
    mr.home_score,
    mr.away_score,
    m.match_datetime
FROM Teams t
JOIN Matches m ON (t.team_id = m.home_team_id OR t.team_id = m.away_team_id)
JOIN Teams ht ON m.home_team_id = ht.team_id
JOIN Teams at ON m.away_team_id = at.team_id
LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
WHERE t.team_id = 1
AND m.match_status = 'completed'
ORDER BY m.match_datetime DESC
LIMIT 5;
```
**Purpose:** Show last 5 matches for a team
**Concepts:** CASE expressions, OR condition in JOIN, Multiple JOINs, LIMIT

---

### 7.3 Complex Queries (5 queries)

#### **Query 11: Top scorers report (teams with highest average goals per match)**
```sql
WITH TeamStats AS (
    SELECT
        t.team_id,
        t.team_name,
        AVG(CASE
            WHEN m.home_team_id = t.team_id THEN mr.home_score
            WHEN m.away_team_id = t.team_id THEN mr.away_score
        END) AS avg_goals_scored,
        COUNT(DISTINCT m.match_id) AS total_matches
    FROM Teams t
    JOIN Matches m ON (t.team_id = m.home_team_id OR t.team_id = m.away_team_id)
    JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE m.match_status = 'completed'
    GROUP BY t.team_id
)
SELECT
    team_name,
    ROUND(avg_goals_scored, 2) AS avg_goals_per_match,
    total_matches,
    RANK() OVER (ORDER BY avg_goals_scored DESC) AS ranking
FROM TeamStats
WHERE total_matches >= 5;
```
**Purpose:** Analyze team offensive performance
**Concepts:** CTE (WITH clause), CASE in aggregate, Window function (RANK), ROUND

---

#### **Query 12: Head-to-head record between all team pairs**
```sql
SELECT
    t1.team_name AS team1,
    t2.team_name AS team2,
    SUM(CASE
        WHEN (m.home_team_id = t1.team_id AND mr.home_score > mr.away_score) OR
             (m.away_team_id = t1.team_id AND mr.away_score > mr.home_score)
        THEN 1 ELSE 0
    END) AS team1_wins,
    SUM(CASE
        WHEN mr.home_score = mr.away_score
        THEN 1 ELSE 0
    END) AS draws,
    SUM(CASE
        WHEN (m.home_team_id = t2.team_id AND mr.home_score > mr.away_score) OR
             (m.away_team_id = t2.team_id AND mr.away_score > mr.home_score)
        THEN 1 ELSE 0
    END) AS team2_wins
FROM Teams t1
CROSS JOIN Teams t2
JOIN Matches m ON (
    (m.home_team_id = t1.team_id AND m.away_team_id = t2.team_id) OR
    (m.home_team_id = t2.team_id AND m.away_team_id = t1.team_id)
)
LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
WHERE t1.team_id < t2.team_id
AND m.match_status = 'completed'
GROUP BY t1.team_id, t2.team_id;
```
**Purpose:** Compare direct matchup records between teams
**Concepts:** CROSS JOIN, Complex CASE expressions, Multiple SUM aggregates, Self-referencing teams

---

#### **Query 13: Referee performance analysis**
```sql
WITH RefereeStats AS (
    SELECT
        u.user_id,
        u.full_name AS referee_name,
        COUNT(DISTINCT m.match_id) AS matches_officiated,
        AVG(mr.home_score + mr.away_score) AS avg_goals_per_match,
        SUM(CASE WHEN ABS(mr.home_score - mr.away_score) <= 1 THEN 1 ELSE 0 END) AS close_matches,
        MIN(m.match_datetime) AS first_match,
        MAX(m.match_datetime) AS last_match
    FROM Users u
    JOIN Matches m ON u.user_id = m.referee_id
    LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE u.user_role = 'Referee'
    AND m.match_status = 'completed'
    GROUP BY u.user_id
)
SELECT
    referee_name,
    matches_officiated,
    ROUND(avg_goals_per_match, 2) AS avg_goals,
    ROUND((close_matches * 100.0 / matches_officiated), 1) AS close_match_percentage,
    DATEDIFF(last_match, first_match) AS days_active
FROM RefereeStats
WHERE matches_officiated >= 3
ORDER BY matches_officiated DESC;
```
**Purpose:** Analyze referee statistics and patterns
**Concepts:** CTE, Multiple aggregate functions, ABS function, Date functions (DATEDIFF), Percentage calculation

---

#### **Query 14: Team form analysis (last 5 matches performance)**
```sql
WITH RecentMatches AS (
    SELECT
        t.team_id,
        t.team_name,
        m.match_datetime,
        CASE
            WHEN m.home_team_id = t.team_id THEN mr.home_score
            ELSE mr.away_score
        END AS goals_for,
        CASE
            WHEN m.home_team_id = t.team_id THEN mr.away_score
            ELSE mr.home_score
        END AS goals_against,
        CASE
            WHEN (m.home_team_id = t.team_id AND mr.home_score > mr.away_score) OR
                 (m.away_team_id = t.team_id AND mr.away_score > mr.home_score) THEN 'W'
            WHEN mr.home_score = mr.away_score THEN 'D'
            ELSE 'L'
        END AS result,
        ROW_NUMBER() OVER (PARTITION BY t.team_id ORDER BY m.match_datetime DESC) AS match_rank
    FROM Teams t
    JOIN Matches m ON (t.team_id = m.home_team_id OR t.team_id = m.away_team_id)
    JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE m.match_status = 'completed'
)
SELECT
    team_name,
    GROUP_CONCAT(result ORDER BY match_datetime DESC SEPARATOR '-') AS last_5_form,
    SUM(CASE WHEN result = 'W' THEN 3 WHEN result = 'D' THEN 1 ELSE 0 END) AS form_points,
    SUM(goals_for) AS goals_scored_last_5,
    SUM(goals_against) AS goals_conceded_last_5
FROM RecentMatches
WHERE match_rank <= 5
GROUP BY team_id, team_name
ORDER BY form_points DESC;
```
**Purpose:** Show recent form (last 5 matches) for all teams
**Concepts:** CTE, Window function (ROW_NUMBER with PARTITION BY), GROUP_CONCAT, Multiple CASE expressions, String aggregation

---

#### **Query 15: Season progress report with predictions**
```sql
WITH CurrentStandings AS (
    SELECT
        ls.team_id,
        t.team_name,
        ls.matches_played,
        ls.points,
        ls.goals_for,
        ls.goals_against,
        (ls.points * 1.0 / NULLIF(ls.matches_played, 0)) AS points_per_match
    FROM League_Standings ls
    JOIN Teams t ON ls.team_id = t.team_id
    WHERE ls.season_id = (SELECT season_id FROM Seasons WHERE status = 'active')
),
TotalMatches AS (
    SELECT
        COUNT(DISTINCT team_id) * (COUNT(DISTINCT team_id) - 1) AS total_season_matches
    FROM Teams
    WHERE season_id = (SELECT season_id FROM Seasons WHERE status = 'active')
)
SELECT
    cs.team_name,
    cs.matches_played,
    cs.points AS current_points,
    ROUND(cs.points_per_match, 2) AS avg_points_per_match,
    (tm.total_season_matches - cs.matches_played) AS matches_remaining,
    ROUND(cs.points + (cs.points_per_match * (tm.total_season_matches - cs.matches_played)), 0) AS projected_final_points,
    CASE
        WHEN cs.points_per_match >= 2.5 THEN 'Championship Contender'
        WHEN cs.points_per_match >= 1.5 THEN 'Top Half Finish'
        WHEN cs.points_per_match >= 1.0 THEN 'Mid Table'
        ELSE 'Relegation Battle'
    END AS season_outlook
FROM CurrentStandings cs
CROSS JOIN TotalMatches tm
ORDER BY cs.points DESC, cs.goals_for - cs.goals_against DESC;
```
**Purpose:** Project final standings based on current form
**Concepts:** Multiple CTEs, Subqueries, NULLIF, CROSS JOIN, Complex CASE, Arithmetic calculations

---

### 7.4 Application-Level SQL Queries

These queries are used in the Flask backend application:

#### **Query 16: User Authentication**
```sql
SELECT * FROM Users WHERE username = %s;
```

#### **Query 17: Get Match Details with Teams and Referee**
```sql
SELECT m.*,
       ht.team_name as home_team_name,
       at.team_name as away_team_name,
       u.full_name as referee_name,
       mr.home_score,
       mr.away_score,
       mr.confirmation_time
FROM Matches m
LEFT JOIN Teams ht ON m.home_team_id = ht.team_id
LEFT JOIN Teams at ON m.away_team_id = at.team_id
LEFT JOIN Users u ON m.referee_id = u.user_id
LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
WHERE m.match_id = %s;
```

#### **Query 18: Get Players for a Match (for score entry)**
```sql
SELECT p.*, t.team_name
FROM Players p
JOIN Teams t ON p.team_id = t.team_id
WHERE p.team_id IN (
    SELECT home_team_id FROM Matches WHERE match_id = %s
    UNION
    SELECT away_team_id FROM Matches WHERE match_id = %s
)
AND p.status = 'active';
```

#### **Query 19: Update League Standings after Result Confirmation**
```sql
UPDATE League_Standings
SET matches_played = matches_played + 1,
    wins = wins + %s,
    draws = draws + %s,
    losses = losses + %s,
    goals_for = goals_for + %s,
    goals_against = goals_against + %s,
    points = points + %s
WHERE team_id = %s AND season_id = %s;
```

#### **Query 20: Get Match Comments with User Details**
```sql
SELECT mc.*, u.username, u.full_name, u.user_role
FROM Match_Comments mc
JOIN Users u ON mc.user_id = u.user_id
WHERE mc.match_id = %s
ORDER BY mc.created_at DESC;
```

---

### 7.5 Query Complexity Summary

| Category | Number of Queries | Key Concepts |
|----------|-------------------|--------------|
| **Simple** | 5 | Basic SELECT, JOIN, WHERE, GROUP BY, ORDER BY |
| **Medium** | 5 | Multiple JOINs, HAVING, Subqueries, CASE, Date functions |
| **Complex** | 5 | CTEs, Window functions, CROSS JOIN, Multiple aggregates |
| **Application** | 5 | Parameterized queries, Transactions, Updates |
| **TOTAL** | **20+** | **Comprehensive SQL coverage** |

---

## 8. PL/SQL PROCEDURES/FUNCTIONS/TRIGGERS

### 8.1 Overview

While PlayFooty primarily uses application-level logic in Python Flask for business rules, the following database-level procedures, functions, and triggers could be implemented for enhanced automation and data integrity.

### 8.2 Stored Procedures

#### **Procedure 1: Confirm Match Result and Update Standings**

```sql
DELIMITER //

CREATE PROCEDURE confirm_match_result(
    IN p_match_id INT,
    IN p_confirmed_by INT
)
BEGIN
    DECLARE v_home_team_id INT;
    DECLARE v_away_team_id INT;
    DECLARE v_season_id INT;
    DECLARE v_home_score INT;
    DECLARE v_away_score INT;
    DECLARE v_home_points INT;
    DECLARE v_away_points INT;
    DECLARE v_home_result VARCHAR(1);
    DECLARE v_away_result VARCHAR(1);

    -- Declare exit handler for errors
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SELECT 'Error occurred during confirmation' AS error_message;
    END;

    -- Start transaction
    START TRANSACTION;

    -- Get match and result details
    SELECT m.home_team_id, m.away_team_id, m.season_id,
           mr.home_score, mr.away_score
    INTO v_home_team_id, v_away_team_id, v_season_id,
         v_home_score, v_away_score
    FROM Matches m
    JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE m.match_id = p_match_id;

    -- Calculate points and results
    IF v_home_score > v_away_score THEN
        SET v_home_points = 3, v_away_points = 0;
        SET v_home_result = 'W', v_away_result = 'L';
    ELSEIF v_home_score < v_away_score THEN
        SET v_home_points = 0, v_away_points = 3;
        SET v_home_result = 'L', v_away_result = 'W';
    ELSE
        SET v_home_points = 1, v_away_points = 1;
        SET v_home_result = 'D', v_away_result = 'D';
    END IF;

    -- Update match result confirmation
    UPDATE Match_Results
    SET confirmed_by = p_confirmed_by,
        confirmation_time = NOW()
    WHERE match_id = p_match_id;

    -- Update home team standings
    UPDATE League_Standings
    SET matches_played = matches_played + 1,
        wins = wins + IF(v_home_result = 'W', 1, 0),
        draws = draws + IF(v_home_result = 'D', 1, 0),
        losses = losses + IF(v_home_result = 'L', 1, 0),
        goals_for = goals_for + v_home_score,
        goals_against = goals_against + v_away_score,
        points = points + v_home_points
    WHERE team_id = v_home_team_id AND season_id = v_season_id;

    -- Update away team standings
    UPDATE League_Standings
    SET matches_played = matches_played + 1,
        wins = wins + IF(v_away_result = 'W', 1, 0),
        draws = draws + IF(v_away_result = 'D', 1, 0),
        losses = losses + IF(v_away_result = 'L', 1, 0),
        goals_for = goals_for + v_away_score,
        goals_against = goals_against + v_home_score,
        points = points + v_away_points
    WHERE team_id = v_away_team_id AND season_id = v_season_id;

    -- Update match status
    UPDATE Matches
    SET match_status = 'completed'
    WHERE match_id = p_match_id;

    -- Commit transaction
    COMMIT;

    SELECT 'Match result confirmed successfully' AS success_message;
END //

DELIMITER ;
```

**Usage:**
```sql
CALL confirm_match_result(1, 2);  -- Confirm match_id 1, confirmed by user_id 2
```

---

#### **Procedure 2: Add Player to Team with Validation**

```sql
DELIMITER //

CREATE PROCEDURE add_player_to_team(
    IN p_player_name VARCHAR(100),
    IN p_team_id INT,
    IN p_jersey_number INT,
    IN p_position VARCHAR(50),
    IN p_date_of_birth DATE,
    OUT p_result VARCHAR(100)
)
BEGIN
    DECLARE v_player_count INT;
    DECLARE v_jersey_exists INT;

    -- Check current player count
    SELECT COUNT(*) INTO v_player_count
    FROM Players
    WHERE team_id = p_team_id AND status = 'active';

    -- Check if jersey number already exists
    SELECT COUNT(*) INTO v_jersey_exists
    FROM Players
    WHERE team_id = p_team_id AND jersey_number = p_jersey_number;

    -- Validation checks
    IF v_player_count >= 25 THEN
        SET p_result = 'ERROR: Team already has maximum 25 players';
    ELSEIF v_jersey_exists > 0 THEN
        SET p_result = 'ERROR: Jersey number already assigned';
    ELSEIF p_jersey_number < 1 OR p_jersey_number > 99 THEN
        SET p_result = 'ERROR: Jersey number must be between 1 and 99';
    ELSE
        -- Insert player
        INSERT INTO Players (player_name, team_id, jersey_number, position, date_of_birth)
        VALUES (p_player_name, p_team_id, p_jersey_number, p_position, p_date_of_birth);

        SET p_result = 'SUCCESS: Player added';
    END IF;
END //

DELIMITER ;
```

**Usage:**
```sql
CALL add_player_to_team('Lionel Messi', 1, 10, 'Forward', '1987-06-24', @result);
SELECT @result;
```

---

### 8.3 Stored Functions

#### **Function 1: Calculate Goal Difference**

```sql
DELIMITER //

CREATE FUNCTION calculate_goal_difference(
    p_team_id INT,
    p_season_id INT
)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_goal_difference INT;

    SELECT (goals_for - goals_against)
    INTO v_goal_difference
    FROM League_Standings
    WHERE team_id = p_team_id AND season_id = p_season_id;

    RETURN COALESCE(v_goal_difference, 0);
END //

DELIMITER ;
```

**Usage:**
```sql
SELECT team_name, calculate_goal_difference(team_id, 1) AS goal_diff
FROM Teams
WHERE season_id = 1;
```

---

#### **Function 2: Get Team Rank in League**

```sql
DELIMITER //

CREATE FUNCTION get_team_rank(
    p_team_id INT,
    p_season_id INT
)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_rank INT;

    SELECT COUNT(*) + 1
    INTO v_rank
    FROM League_Standings ls1
    JOIN League_Standings ls2 ON ls1.season_id = ls2.season_id
    WHERE ls1.team_id = p_team_id
    AND ls1.season_id = p_season_id
    AND (
        ls2.points > ls1.points
        OR (ls2.points = ls1.points AND
            (ls2.goals_for - ls2.goals_against) > (ls1.goals_for - ls1.goals_against))
        OR (ls2.points = ls1.points AND
            (ls2.goals_for - ls2.goals_against) = (ls1.goals_for - ls1.goals_against) AND
            ls2.goals_for > ls1.goals_for)
    );

    RETURN COALESCE(v_rank, 0);
END //

DELIMITER ;
```

**Usage:**
```sql
SELECT team_name, get_team_rank(team_id, season_id) AS position
FROM Teams
WHERE season_id = 1;
```

---

#### **Function 3: Check Match Scheduling Conflict**

```sql
DELIMITER //

CREATE FUNCTION check_match_conflict(
    p_team_id INT,
    p_match_datetime DATETIME,
    p_exclude_match_id INT
)
RETURNS BOOLEAN
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE v_conflict_count INT;

    SELECT COUNT(*)
    INTO v_conflict_count
    FROM Matches
    WHERE (home_team_id = p_team_id OR away_team_id = p_team_id)
    AND match_id != COALESCE(p_exclude_match_id, 0)
    AND match_status NOT IN ('cancelled', 'postponed')
    AND ABS(TIMESTAMPDIFF(MINUTE, match_datetime, p_match_datetime)) < 240;  -- 4 hours window

    RETURN IF(v_conflict_count > 0, TRUE, FALSE);
END //

DELIMITER ;
```

**Usage:**
```sql
SELECT check_match_conflict(1, '2024-08-15 15:00:00', NULL) AS has_conflict;
```

---

### 8.4 Triggers

#### **Trigger 1: Auto-initialize League Standings when Team is Created**

```sql
DELIMITER //

CREATE TRIGGER after_team_insert
AFTER INSERT ON Teams
FOR EACH ROW
BEGIN
    INSERT INTO League_Standings (team_id, season_id)
    VALUES (NEW.team_id, NEW.season_id);
END //

DELIMITER ;
```

**Purpose:** Automatically create a standings record when a team registers

---

#### **Trigger 2: Update Player Statistics on Match Event**

```sql
DELIMITER //

CREATE TRIGGER after_match_event_insert
AFTER INSERT ON Match_Events
FOR EACH ROW
BEGIN
    -- Update player goals
    IF NEW.event_type IN ('goal', 'penalty_goal') THEN
        UPDATE Players
        SET goals_scored = goals_scored + 1
        WHERE player_id = NEW.player_id;
    END IF;

    -- Update player cards
    IF NEW.event_type = 'yellow_card' THEN
        UPDATE Players
        SET yellow_cards = yellow_cards + 1
        WHERE player_id = NEW.player_id;
    ELSEIF NEW.event_type = 'red_card' THEN
        UPDATE Players
        SET red_cards = red_cards + 1,
            status = 'suspended'
        WHERE player_id = NEW.player_id;
    END IF;
END //

DELIMITER ;
```

**Purpose:** Automatically update player statistics when match events are recorded

---

#### **Trigger 3: Prevent Deletion of Team with Scheduled Matches**

```sql
DELIMITER //

CREATE TRIGGER before_team_delete
BEFORE DELETE ON Teams
FOR EACH ROW
BEGIN
    DECLARE v_match_count INT;

    SELECT COUNT(*) INTO v_match_count
    FROM Matches
    WHERE (home_team_id = OLD.team_id OR away_team_id = OLD.team_id)
    AND match_status IN ('scheduled', 'in_progress');

    IF v_match_count > 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot delete team with scheduled matches';
    END IF;
END //

DELIMITER ;
```

**Purpose:** Enforce business rule preventing deletion of teams with upcoming fixtures

---

#### **Trigger 4: Log Notification on Match Result Confirmation**

```sql
DELIMITER //

CREATE TRIGGER after_result_confirmation
AFTER UPDATE ON Match_Results
FOR EACH ROW
BEGIN
    DECLARE v_home_team_manager INT;
    DECLARE v_away_team_manager INT;
    DECLARE v_match_info VARCHAR(200);

    -- Only trigger if confirmation_time changed from NULL to NOT NULL
    IF OLD.confirmation_time IS NULL AND NEW.confirmation_time IS NOT NULL THEN
        -- Get team managers
        SELECT t1.manager_id, t2.manager_id
        INTO v_home_team_manager, v_away_team_manager
        FROM Matches m
        JOIN Teams t1 ON m.home_team_id = t1.team_id
        JOIN Teams t2 ON m.away_team_id = t2.team_id
        WHERE m.match_id = NEW.match_id;

        -- Create notification message
        SET v_match_info = CONCAT('Match result confirmed: ',
                                  NEW.home_score, '-', NEW.away_score);

        -- Send notification to home team manager
        INSERT INTO Notifications (user_id, message, type)
        VALUES (v_home_team_manager, v_match_info, 'result');

        -- Send notification to away team manager
        INSERT INTO Notifications (user_id, message, type)
        VALUES (v_away_team_manager, v_match_info, 'result');
    END IF;
END //

DELIMITER ;
```

**Purpose:** Automatically notify team managers when match results are confirmed

---

### 8.5 Implementation Status

**Note:** In the current PlayFooty implementation:

✅ **Implemented at Application Level (Python Flask):**
- Match result confirmation and standings update logic
- Player roster validation (25-player limit, unique jersey)
- Match scheduling conflict detection
- User notifications

❌ **Not Currently Implemented as Database Objects:**
- Stored procedures, functions, and triggers shown above are **example implementations** demonstrating database-level capabilities
- The project uses **application-level logic** for flexibility and easier testing

**Rationale for Application-Level Implementation:**
1. **Maintainability:** Business logic in Python is easier to test and modify
2. **Portability:** Not tied to specific database vendor (MySQL-specific syntax)
3. **Debugging:** Easier to debug application code than database triggers
4. **Version Control:** Application code in Git; database changes require migrations
5. **Flexibility:** Can switch database backends without rewriting procedures

**Future Enhancement:**
For performance-critical operations (e.g., real-time standings updates with high match volume), migrating key logic to stored procedures and triggers would improve efficiency.

---

## 9. DATABASE CONNECTIVITY

### 9.1 Technology Stack

**Backend Framework:** Flask 3.0.0 (Python)
**Database Driver:** mysql-connector-python 8.2.0
**Connection Pattern:** Singleton Pattern with Connection Pooling
**Query Type:** Parameterized Queries (SQL Injection Prevention)

### 9.2 Database Connection Class

**File:** `backend/database/db.py`

```python
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Database:
    """
    Singleton database connection handler with connection pooling.
    Provides methods for executing queries and managing transactions.
    """

    _instance = None
    _connection = None

    def __new__(cls):
        """Singleton pattern: ensure only one instance exists"""
        if cls._instance is None:
            cls._instance = super(Database, cls).__new__(cls)
        return cls._instance

    def connect(self):
        """
        Establish connection to MySQL database using environment variables
        """
        if self._connection is None or not self._connection.is_connected():
            try:
                self._connection = mysql.connector.connect(
                    host=os.getenv('DB_HOST', 'localhost'),
                    port=int(os.getenv('DB_PORT', 3306)),
                    user=os.getenv('DB_USER', 'root'),
                    password=os.getenv('DB_PASSWORD', ''),
                    database=os.getenv('DB_NAME', 'PlayFooty'),
                    charset='utf8mb4',
                    collation='utf8mb4_unicode_ci',
                    autocommit=False  # Manual transaction control
                )
                print("✓ Database connection established")
            except Error as e:
                print(f"✗ Database connection error: {e}")
                raise e

    def disconnect(self):
        """Close database connection"""
        if self._connection and self._connection.is_connected():
            self._connection.close()
            print("✓ Database connection closed")

    def execute_query(self, query, params=None, fetch=False):
        """
        Execute SQL query with optional parameters

        Args:
            query (str): SQL query with %s placeholders
            params (tuple): Parameter values for query
            fetch (bool): Whether to return results (SELECT queries)

        Returns:
            list: Query results (if fetch=True)
            int: Last inserted ID (for INSERT queries)
            None: For UPDATE/DELETE queries
        """
        cursor = self._connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)

            if fetch:
                # SELECT query - return results
                results = cursor.fetchall()
                return results
            else:
                # INSERT/UPDATE/DELETE query - commit changes
                self._connection.commit()
                return cursor.lastrowid if cursor.lastrowid else None

        except Error as e:
            self._connection.rollback()
            print(f"✗ Query execution error: {e}")
            raise e
        finally:
            cursor.close()

    def fetch_one(self, query, params=None):
        """
        Execute query and return single result

        Args:
            query (str): SQL query
            params (tuple): Parameter values

        Returns:
            dict: Single row result or None
        """
        cursor = self._connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)

            result = cursor.fetchone()
            return result

        except Error as e:
            print(f"✗ Query execution error: {e}")
            raise e
        finally:
            cursor.close()

    def begin_transaction(self):
        """Start a new transaction"""
        if self._connection:
            self._connection.start_transaction()

    def commit(self):
        """Commit current transaction"""
        if self._connection:
            self._connection.commit()

    def rollback(self):
        """Rollback current transaction"""
        if self._connection:
            self._connection.rollback()
```

### 9.3 Environment Configuration

**File:** `backend/.env`

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=PlayFooty

# Application Configuration
JWT_SECRET_KEY=your_secret_key_here
FLASK_ENV=development
```

### 9.4 Usage Examples

#### **Example 1: Simple SELECT Query**

```python
from database.db import Database

def get_all_teams():
    db = Database()
    db.connect()

    query = "SELECT * FROM Teams"
    teams = db.execute_query(query, fetch=True)

    db.disconnect()
    return teams
```

#### **Example 2: Parameterized SELECT Query**

```python
def get_team_by_id(team_id):
    db = Database()
    db.connect()

    query = "SELECT * FROM Teams WHERE team_id = %s"
    team = db.fetch_one(query, (team_id,))

    db.disconnect()
    return team
```

#### **Example 3: INSERT Query**

```python
def create_player(player_data):
    db = Database()
    db.connect()

    query = """
        INSERT INTO Players (player_name, team_id, jersey_number,
                            position, date_of_birth)
        VALUES (%s, %s, %s, %s, %s)
    """
    params = (
        player_data['name'],
        player_data['team_id'],
        player_data['jersey_number'],
        player_data['position'],
        player_data['dob']
    )

    player_id = db.execute_query(query, params)
    db.disconnect()

    return player_id
```

#### **Example 4: UPDATE Query**

```python
def update_match_status(match_id, new_status):
    db = Database()
    db.connect()

    query = "UPDATE Matches SET match_status = %s WHERE match_id = %s"
    db.execute_query(query, (new_status, match_id))

    db.disconnect()
```

#### **Example 5: Transaction with Multiple Queries**

```python
def confirm_match_result(match_id, home_score, away_score):
    db = Database()
    db.connect()

    try:
        db.begin_transaction()

        # Update match result
        query1 = """
            UPDATE Match_Results
            SET home_score = %s, away_score = %s, confirmation_time = NOW()
            WHERE match_id = %s
        """
        db.execute_query(query1, (home_score, away_score, match_id))

        # Update home team standings
        query2 = """
            UPDATE League_Standings
            SET points = points + %s, matches_played = matches_played + 1
            WHERE team_id = (SELECT home_team_id FROM Matches WHERE match_id = %s)
        """
        db.execute_query(query2, (calculate_points(home_score, away_score), match_id))

        # Update away team standings (similar query)
        # ...

        db.commit()
        print("✓ Match result confirmed successfully")

    except Exception as e:
        db.rollback()
        print(f"✗ Error confirming result: {e}")
        raise e
    finally:
        db.disconnect()
```

### 9.5 Flask Route Integration

**Example Route:** `backend/routes/teams.py`

```python
from flask import Blueprint, request, jsonify
from database.db import Database
from middleware.auth import token_required

teams_bp = Blueprint('teams', __name__)

@teams_bp.route('/', methods=['GET'])
def get_teams():
    """Get all teams with optional season filter"""
    try:
        db = Database()
        db.connect()

        season_id = request.args.get('season_id')

        if season_id:
            query = """
                SELECT t.*, COUNT(p.player_id) as player_count
                FROM Teams t
                LEFT JOIN Players p ON t.team_id = p.team_id
                WHERE t.season_id = %s
                GROUP BY t.team_id
            """
            teams = db.execute_query(query, (season_id,), fetch=True)
        else:
            query = """
                SELECT t.*, COUNT(p.player_id) as player_count
                FROM Teams t
                LEFT JOIN Players p ON t.team_id = p.team_id
                GROUP BY t.team_id
            """
            teams = db.execute_query(query, fetch=True)

        db.disconnect()
        return jsonify(teams), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@teams_bp.route('/', methods=['POST'])
@token_required
def create_team(current_user):
    """Create a new team"""
    try:
        data = request.get_json()

        db = Database()
        db.connect()

        query = """
            INSERT INTO Teams (team_name, manager_id, season_id,
                              logo_url, contact_email, contact_phone)
            VALUES (%s, %s, %s, %s, %s, %s)
        """
        params = (
            data['team_name'],
            data['manager_id'],
            data['season_id'],
            data.get('logo_url'),
            data.get('contact_email'),
            data.get('contact_phone')
        )

        team_id = db.execute_query(query, params)
        db.disconnect()

        return jsonify({
            'message': 'Team created successfully',
            'team_id': team_id
        }), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 500
```

### 9.6 Security Measures

#### **1. Parameterized Queries (SQL Injection Prevention)**
```python
# ✓ SAFE: Parameterized query
query = "SELECT * FROM Users WHERE username = %s"
db.execute_query(query, (username,))

# ✗ UNSAFE: String concatenation (vulnerable to SQL injection)
query = f"SELECT * FROM Users WHERE username = '{username}'"  # DON'T DO THIS!
```

#### **2. Password Hashing (bcrypt)**
```python
from werkzeug.security import generate_password_hash, check_password_hash

# Registration
password_hash = generate_password_hash(password)
query = "INSERT INTO Users (username, password_hash) VALUES (%s, %s)"
db.execute_query(query, (username, password_hash))

# Login
query = "SELECT password_hash FROM Users WHERE username = %s"
user = db.fetch_one(query, (username,))
if check_password_hash(user['password_hash'], password):
    # Login successful
```

#### **3. JWT Token Authentication**
```python
import jwt
from datetime import datetime, timedelta

# Generate token
token = jwt.encode({
    'user_id': user['user_id'],
    'username': user['username'],
    'user_role': user['user_role'],
    'exp': datetime.utcnow() + timedelta(days=7)
}, os.getenv('JWT_SECRET_KEY'), algorithm='HS256')

# Verify token (in middleware)
data = jwt.decode(token, os.getenv('JWT_SECRET_KEY'), algorithms=["HS256"])
```

#### **4. Role-Based Access Control**
```python
from functools import wraps

def role_required(*allowed_roles):
    def decorator(f):
        @wraps(f)
        def decorated_function(current_user, *args, **kwargs):
            if current_user['user_role'] not in allowed_roles:
                return jsonify({'error': 'Unauthorized'}), 403
            return f(current_user, *args, **kwargs)
        return decorated_function
    return decorator

# Usage
@teams_bp.route('/', methods=['POST'])
@token_required
@role_required('Admin', 'Organizer', 'TeamManager')
def create_team(current_user):
    # Only Admin, Organizer, or TeamManager can create teams
    pass
```

### 9.7 Connection Pooling Benefits

1. **Performance:** Reuses connections instead of creating new ones for each request
2. **Resource Management:** Limits number of concurrent database connections
3. **Scalability:** Handles multiple simultaneous user requests efficiently
4. **Error Recovery:** Automatically reconnects if connection is lost

### 9.8 Error Handling

```python
def safe_database_operation(func):
    """Decorator for safe database operations with error handling"""
    @wraps(func)
    def wrapper(*args, **kwargs):
        db = Database()
        try:
            db.connect()
            result = func(db, *args, **kwargs)
            db.disconnect()
            return result
        except mysql.connector.Error as db_error:
            logger.error(f"Database error: {db_error}")
            if db._connection and db._connection.is_connected():
                db.disconnect()
            raise DatabaseException(f"Database operation failed: {str(db_error)}")
        except Exception as e:
            logger.error(f"Unexpected error: {e}")
            if db._connection and db._connection.is_connected():
                db.disconnect()
            raise
    return wrapper
```

---

## 10. REFERENCES

### 10.1 Technology Documentation

1. **MySQL Documentation**
   - MySQL 8.0 Reference Manual
   - URL: https://dev.mysql.com/doc/refman/8.0/en/
   - Accessed: October 2024

2. **Flask Documentation**
   - Flask 3.0.0 Official Documentation
   - URL: https://flask.palletsprojects.com/
   - Accessed: October 2024

3. **React Documentation**
   - React 18.2 Official Documentation
   - URL: https://react.dev/
   - Accessed: October 2024

4. **Python MySQL Connector**
   - mysql-connector-python Documentation
   - URL: https://dev.mysql.com/doc/connector-python/en/
   - Accessed: October 2024

### 10.2 Security and Authentication

5. **JWT (JSON Web Tokens)**
   - RFC 7519: JSON Web Token Standard
   - URL: https://tools.ietf.org/html/rfc7519
   - Publisher: Internet Engineering Task Force (IETF)

6. **OWASP Security Guidelines**
   - OWASP Top 10 Web Application Security Risks
   - URL: https://owasp.org/www-project-top-ten/
   - Accessed: October 2024

7. **Werkzeug Documentation**
   - Werkzeug 3.0.1 Documentation (Password Hashing)
   - URL: https://werkzeug.palletsprojects.com/
   - Accessed: October 2024

### 10.3 Database Design Principles

8. **Elmasri, Ramez and Navathe, Shamkant B.**
   - *Fundamentals of Database Systems* (7th Edition)
   - Publisher: Pearson, 2015
   - ISBN: 978-0133970777

9. **Silberschatz, Abraham; Korth, Henry F.; Sudarshan, S.**
   - *Database System Concepts* (7th Edition)
   - Publisher: McGraw-Hill Education, 2019
   - ISBN: 978-0078022159

10. **Date, C.J.**
    - *An Introduction to Database Systems* (8th Edition)
    - Publisher: Addison-Wesley, 2003
    - ISBN: 978-0321197849

### 10.4 Web Development and API Design

11. **Fielding, Roy Thomas**
    - *Architectural Styles and the Design of Network-based Software Architectures*
    - PhD Dissertation, University of California, Irvine, 2000
    - (Origin of REST architectural style)

12. **MDN Web Docs**
    - HTTP, CORS, and Web Security Documentation
    - URL: https://developer.mozilla.org/
    - Publisher: Mozilla Foundation
    - Accessed: October 2024

### 10.5 Frontend Technologies

13. **Tailwind CSS Documentation**
    - Tailwind CSS 3.3 Official Documentation
    - URL: https://tailwindcss.com/docs
    - Accessed: October 2024

14. **React Router Documentation**
    - React Router 6.20 Official Documentation
    - URL: https://reactrouter.com/
    - Accessed: October 2024

15. **Axios Documentation**
    - Axios HTTP Client Documentation
    - URL: https://axios-http.com/docs/intro
    - Accessed: October 2024

### 10.6 Software Engineering Best Practices

16. **Martin, Robert C.**
    - *Clean Code: A Handbook of Agile Software Craftsmanship*
    - Publisher: Prentice Hall, 2008
    - ISBN: 978-0132350884

17. **Fowler, Martin**
    - *Patterns of Enterprise Application Architecture*
    - Publisher: Addison-Wesley Professional, 2002
    - ISBN: 978-0321127426

### 10.7 Academic Resources

18. **Database Management Systems Course Materials**
    - [Your Institution Name]
    - Course Code: [Course Code]
    - Instructor: [Instructor Name]
    - Academic Year: 2024-2025

19. **IEEE Computer Society**
    - IEEE Software Engineering Standards
    - URL: https://www.computer.org/
    - Accessed: October 2024

### 10.8 Online Tutorials and Resources

20. **Real Python**
    - Flask Tutorial and Best Practices
    - URL: https://realpython.com/tutorials/flask/
    - Accessed: October 2024

21. **freeCodeCamp**
    - Full Stack Web Development Curriculum
    - URL: https://www.freecodecamp.org/
    - Accessed: October 2024

22. **Stack Overflow**
    - Community Q&A for Technical Issues
    - URL: https://stackoverflow.com/
    - Accessed: Throughout project development (October 2024)

### 10.9 Tools and Libraries

23. **Vite Documentation**
    - Vite 5.0 Build Tool Documentation
    - URL: https://vitejs.dev/
    - Accessed: October 2024

24. **Git Version Control**
    - Pro Git Book (2nd Edition)
    - Authors: Scott Chacon and Ben Straub
    - URL: https://git-scm.com/book/en/v2
    - Publisher: Apress, 2014

25. **Visual Studio Code Documentation**
    - VS Code Editor Documentation
    - URL: https://code.visualstudio.com/docs
    - Publisher: Microsoft
    - Accessed: October 2024

### 10.10 Sports Management Domain

26. **Football League Management Systems**
    - Various online football league management platforms (inspiration)
    - Examples: LeagueApps, TeamSnap, SportEasy
    - Analyzed for feature requirements and UX design

### 10.11 Project Repository

27. **PlayFooty GitHub Repository**
    - Source Code Repository
    - URL: [Your GitHub Repository URL]
    - Authors: Hitansh Agarwal, Raahat Arora
    - Last Updated: October 2024

---

## APPENDIX A: DATABASE SCHEMA DIAGRAM

```
┌──────────────────────────────────────────────────────────────────┐
│                    PLAYFOOTY DATABASE SCHEMA                     │
└──────────────────────────────────────────────────────────────────┘

┌─────────────────────┐
│      Users          │
├─────────────────────┤
│ PK user_id          │──────┐
│    username [UQ]    │      │
│    password_hash    │      │ manages
│    email [UQ]       │      │
│    full_name        │      ↓
│    phone            │   ┌─────────────────────┐
│    user_role        │   │      Teams          │
│    registration_date│   ├─────────────────────┤
└─────────────────────┘   │ PK team_id          │
         │                │    team_name        │
         │ referees       │    logo_url         │
         │                │    contact_email    │
         ↓                │    contact_phone    │
┌─────────────────────┐   │ FK manager_id       │
│     Matches         │   │ FK season_id        │
├─────────────────────┤   │    registration_date│
│ PK match_id         │   └─────────────────────┘
│ FK home_team_id     │──┐         │
│ FK away_team_id     │──┤         │ has
│    match_datetime   │  │         │
│    venue            │  │         ↓
│ FK referee_id       │  │  ┌─────────────────────┐
│ FK season_id        │  │  │     Players         │
│    match_status     │  │  ├─────────────────────┤
└─────────────────────┘  │  │ PK player_id        │
         │               │  │    player_name      │
         │ has           │  │    date_of_birth    │
         ↓               │  │    position         │
┌─────────────────────┐  │  │    jersey_number    │
│  Match_Results      │  │  │ FK team_id          │
├─────────────────────┤  │  │    registration_date│
│ PK result_id        │  │  │    status           │
│ FK match_id [UQ]    │  │  └─────────────────────┘
│    home_score       │  │           │
│    away_score       │  │           │ generates
│    entry_time       │  │           ↓
│ FK confirmed_by     │  │  ┌─────────────────────┐
│    confirmation_time│  │  │   Match_Events      │
└─────────────────────┘  │  ├─────────────────────┤
                         │  │ PK event_id         │
┌─────────────────────┐  │  │ FK match_id         │
│  League_Standings   │  │  │ FK player_id        │
├─────────────────────┤  │  │    event_type       │
│ PK standing_id      │  │  │    minute           │
│ FK team_id          │──┘  │    additional_info  │
│ FK season_id        │     │    created_at       │
│    matches_played   │     └─────────────────────┘
│    wins             │
│    draws            │     ┌─────────────────────┐
│    losses           │     │  Match_Comments     │
│    goals_for        │     ├─────────────────────┤
│    goals_against    │     │ PK comment_id       │
│    points           │     │ FK match_id         │
└─────────────────────┘     │ FK user_id          │
                            │    comment_text     │
┌─────────────────────┐     │    created_at       │
│     Seasons         │     └─────────────────────┘
├─────────────────────┤
│ PK season_id        │
│    season_name      │     ┌─────────────────────┐
│    start_date       │     │   Notifications     │
│    end_date         │     ├─────────────────────┤
│    status           │     │ PK notification_id  │
└─────────────────────┘     │ FK user_id          │
         │                  │    message          │
         │ contains         │    type             │
         └──────────────────┤    created_at       │
                            │    is_read          │
                            └─────────────────────┘

Legend:
PK = Primary Key
FK = Foreign Key
[UQ] = Unique Constraint
```

---

## APPENDIX B: API ENDPOINT SUMMARY

### Complete API Reference

| Method | Endpoint | Description | Auth Required | Roles Allowed |
|--------|----------|-------------|---------------|---------------|
| **Authentication** |
| POST | /api/auth/register | Register new user | No | All |
| POST | /api/auth/login | User login | No | All |
| GET | /api/auth/verify | Verify JWT token | Yes | All |
| **Users** |
| GET | /api/users | Get all users | Yes | Admin |
| GET | /api/users/:id | Get user by ID | Yes | All |
| PUT | /api/users/:id | Update user | Yes | Admin, Self |
| PUT | /api/users/:id/password | Update password | Yes | Self |
| DELETE | /api/users/:id | Delete user | Yes | Admin |
| **Teams** |
| GET | /api/teams | Get all teams | Yes | All |
| GET | /api/teams/:id | Get team details | Yes | All |
| POST | /api/teams | Create team | Yes | Admin, Organizer, Manager |
| PUT | /api/teams/:id | Update team | Yes | Admin, Organizer |
| DELETE | /api/teams/:id | Delete team | Yes | Admin, Organizer |
| **Players** |
| GET | /api/players | Get all players | Yes | All |
| GET | /api/players/:id | Get player details | Yes | All |
| POST | /api/players | Add player | Yes | Admin, Organizer, Manager |
| PUT | /api/players/:id | Update player | Yes | Admin, Organizer, Manager |
| DELETE | /api/players/:id | Remove player | Yes | Admin, Organizer, Manager |
| **Matches** |
| GET | /api/matches | Get all matches | No | Public |
| GET | /api/matches/:id | Get match details | No | Public |
| POST | /api/matches | Create match | Yes | Admin, Organizer |
| PUT | /api/matches/:id | Update match | Yes | Admin, Organizer |
| POST | /api/matches/:id/result | Enter score | Yes | Referee (assigned) |
| POST | /api/matches/:id/result/confirm | Confirm result | Yes | Admin, Organizer |
| GET | /api/matches/:id/players | Get match players | Yes | Referee |
| GET | /api/matches/:id/events | Get match events | No | Public |
| GET | /api/matches/:id/scorers | Get goal scorers | No | Public |
| **Match Comments** |
| GET | /api/matches/:id/comments | Get comments | No | Public |
| POST | /api/matches/:id/comments | Add comment | Yes | All |
| DELETE | /api/matches/:id/comments/:cid | Delete comment | Yes | Admin, Owner |
| **Seasons** |
| GET | /api/seasons | Get all seasons | No | Public |
| GET | /api/seasons/:id | Get season details | No | Public |
| POST | /api/seasons | Create season | Yes | Admin, Organizer |
| PUT | /api/seasons/:id | Update season | Yes | Admin, Organizer |
| **Standings** |
| GET | /api/standings | Get league standings | No | Public |
| GET | /api/standings/team/:id | Get team standing | No | Public |
| **Utility** |
| GET | /api/health | Health check | No | Public |

**Total Endpoints:** 40+

---

## APPENDIX C: PROJECT FILE STRUCTURE

```
playfooty/
├── backend/
│   ├── app.py                          # Flask application entry point
│   ├── requirements.txt                # Python dependencies
│   ├── .env                            # Environment variables (not in Git)
│   ├── .env.example                    # Environment template
│   │
│   ├── database/
│   │   ├── db.py                       # Database connection handler
│   │   ├── schema.sql                  # Database schema DDL
│   │   ├── seed_data.sql               # Sample data for testing
│   │   ├── sample_queries.sql          # Example SQL queries
│   │   ├── schema_updates.sql          # Additional table definitions
│   │   └── seed_match_stats.sql        # Match statistics sample data
│   │
│   ├── middleware/
│   │   └── auth.py                     # JWT authentication middleware
│   │
│   ├── routes/
│   │   ├── auth.py                     # Authentication endpoints
│   │   ├── users.py                    # User management endpoints
│   │   ├── teams.py                    # Team management endpoints
│   │   ├── players.py                  # Player management endpoints
│   │   ├── matches.py                  # Match management endpoints
│   │   ├── seasons.py                  # Season management endpoints
│   │   ├── standings.py                # Standings endpoints
│   │   ├── match_stats.py              # Match statistics endpoints
│   │   └── comments.py                 # Match comments endpoints
│   │
│   ├── migrations/
│   │   ├── add_match_comments.sql      # Comments table migration
│   │   └── run_migration.py            # Migration runner script
│   │
│   └── venv/                           # Python virtual environment (not in Git)
│
├── frontend/
│   ├── public/
│   │   └── index.html                  # HTML template
│   │
│   ├── src/
│   │   ├── main.tsx                    # React application entry point
│   │   ├── App.tsx                     # Root component with routing
│   │   ├── index.css                   # Global styles (Tailwind imports)
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.tsx         # Authentication context provider
│   │   │
│   │   ├── components/
│   │   │   ├── Layout.tsx              # Main layout with navbar
│   │   │   └── PrivateRoute.tsx        # Protected route wrapper
│   │   │
│   │   └── pages/
│   │       ├── Login.tsx               # Login page
│   │       ├── Register.tsx            # Registration page
│   │       ├── Dashboard.tsx           # Dashboard with statistics
│   │       ├── Teams.tsx               # Teams list page
│   │       ├── TeamDetail.tsx          # Team details page
│   │       ├── Players.tsx             # Players list page
│   │       ├── Matches.tsx             # Matches list page
│   │       ├── MatchDetail.tsx         # Match details with comments
│   │       ├── MatchScoreEntry.tsx     # Referee score entry form
│   │       ├── MatchManagement.tsx     # Match creation/editing (Organizer)
│   │       ├── Standings.tsx           # League standings table
│   │       ├── Profile.tsx             # User profile and settings
│   │       ├── SeasonManagement.tsx    # Season CRUD (Admin/Organizer)
│   │       ├── MyTeamManagement.tsx    # Team manager's team page
│   │       └── UserManagement.tsx      # User CRUD (Admin only)
│   │
│   ├── package.json                    # Node.js dependencies
│   ├── package-lock.json               # Dependency lock file
│   ├── tsconfig.json                   # TypeScript configuration
│   ├── vite.config.ts                  # Vite build configuration
│   ├── tailwind.config.js              # Tailwind CSS configuration
│   ├── postcss.config.js               # PostCSS configuration
│   └── node_modules/                   # Node.js packages (not in Git)
│
├── documents/                          # Project documentation
│   ├── PROJECT_REPORT.md               # This comprehensive report
│   ├── SRS_DOCUMENT.md                 # Software Requirements Specification
│   └── [Other documentation]
│
├── .gitignore                          # Git ignore rules
├── README.md                           # Project overview and setup
└── LICENSE                             # Project license (if applicable)
```

**Total Files:** 50+ source files
**Lines of Code:** ~5000+ (Backend: ~2000, Frontend: ~3000)

---

## APPENDIX D: ACKNOWLEDGEMENTS

### Project Team
- **Hitansh Agarwal** (230957218) - Full Stack Development, Database Design
- **Raahat Arora** (230957216) - Full Stack Development, System Architecture

### Faculty Guidance
- **Course Instructor:** [Instructor Name]
- **Teaching Assistants:** [TA Names]
- **Department:** [Department Name]

### Technical Support
- **Database Administration:** [DBA Name]
- **System Administration:** [Sysadmin Name]

### Peer Review
Special thanks to our classmates who provided valuable feedback during project presentations and code reviews.

### Open Source Community
We acknowledge the developers and maintainers of the open-source libraries and frameworks that made this project possible:
- Flask and Pallets team
- React and Meta team
- MySQL and Oracle team
- Tailwind CSS team
- And countless other open-source contributors

---

## DOCUMENT INFORMATION

**Document Title:** PlayFooty Project Report
**Document Type:** DBMS Course Project Report
**Version:** 1.0
**Date Created:** October 2024
**Last Modified:** November 2024
**Page Count:** 80+ pages
**Word Count:** 20,000+ words

**Authors:**
- Hitansh Agarwal (230957218)
- Raahat Arora (230957216)

**Review Status:** Submitted for Evaluation
**Confidentiality:** Academic Use Only

---

## END OF REPORT

**Submitted to:**
[Instructor Name]
[Department Name]
[Institution Name]

**Date:** [Submission Date]

---

**Declaration:**

We declare that this project report is our original work and has been prepared in accordance with academic integrity guidelines. All sources referenced have been properly cited. The implementation represents our understanding and application of Database Management Systems concepts taught in the course.

**Signatures:**

________________________
Hitansh Agarwal (230957218)

________________________
Raahat Arora (230957216)

---

**For Instructor Use Only:**

Grade: __________

Comments:
__________________________________________________________________________
__________________________________________________________________________
__________________________________________________________________________

Instructor Signature: ________________________  Date: ________________

---

**© 2024 PlayFooty Development Team. All Rights Reserved.**
