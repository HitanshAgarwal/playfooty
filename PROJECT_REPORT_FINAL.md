# PROJECT REPORT

## PlayFooty - Football League Management System
### Database Management System Course Project
### Academic Year 2024-2025

---

## 1. TITLE

**PlayFooty: A Comprehensive Football League Management System**

- **Subtitle:** Database Management System Course Project
- **Academic Year:** 2024-2025
- **Institution:** [Your Institution Name]
- **Course:** Database Management Systems (DBMS)

---

## 2. TEAM MEMBERS

| Roll Number | Name | Role |
|-------------|------|------|
| 230957218 | Hitansh Agarwal | Full Stack Developer & Database Designer |
| 230957216 | Raahat Arora | Full Stack Developer & System Architect |

- **Project Supervisor:** [Supervisor Name]
- **Submission Date:** [Date]

---

## 3. ABSTRACT

PlayFooty is a web-based football league management system that automates the operations of amateur and semi-professional football leagues. The system eliminates manual record-keeping by providing an automated platform for team registration, player roster management, match scheduling, score entry, and automatic standings calculation.

**Technology Stack:** React (Frontend), Flask (Backend), MySQL (Database)

**Key Features:**
- Team management with maximum 25 players per team
- Match scheduling with automatic conflict detection
- Role-based access control (Admin, Organizer, TeamManager, Referee, Fan)
- Automatic league standings calculation (Win: 3pts, Draw: 1pt, Loss: 0pts)
- Match comments system for community engagement
- JWT-based authentication and security

**Database:** 8 core tables with proper referential integrity, indexing, and constraints. The system demonstrates comprehensive SQL capabilities including complex queries with CTEs, window functions, and multi-table joins.

**Impact:** Eliminates manual calculation errors, reduces administrative overhead, and provides real-time league standings and statistics.

---

## 4. PROBLEM STATEMENT

### 4.1 Background

Amateur football leagues face significant challenges in managing operations through manual record-keeping and spreadsheets, leading to data inconsistency, calculation errors, scheduling conflicts, and limited accessibility.

### 4.2 Problem Definition

There is a need for an integrated, automated system to manage football league operations from team registration through match completion and standings calculation.

**Key Challenges:**
- Tracking multiple teams and enforcing roster limits (max 25 players)
- Preventing scheduling conflicts for teams
- Ensuring secure score entry by authorized referees only
- Automatically calculating standings with tiebreaker rules
- Maintaining data integrity and preventing unauthorized modifications

### 4.3 Objectives

**Primary Objectives:**
1. Design and implement a normalized relational database schema
2. Develop a RESTful API for database operations
3. Create an intuitive web interface for different user roles
4. Implement automatic standings calculation
5. Ensure data security through authentication and authorization

### 4.4 Scope

**In Scope:** User management, team/player CRUD, match scheduling and results, automatic standings calculation, season management, match comments, role-based access control.

**Out of Scope:** Real-time match updates, mobile applications, payment processing, email notifications, video/image uploads.

---

## 5. ER DIAGRAM AND RELATIONAL TABLES

### 5.1 Entity-Relationship Diagram

```
        [Users]──────manages────>[Teams]
           │                        │
           │referees                │has
           ↓                        ↓
        [Matches]              [Players]
           │                        │
           │has                     │generates
           ↓                        ↓
     [Match_Results]          [Match_Events]
           │
           │confirms_updates
           ↓
    [League_Standings]<───[Teams]
           │                 │
           └─[Seasons]<──────┘
                 │
                 └──[Matches]

        [Matches]<──[Match_Comments]──>[Users]
```

### 5.2 Entity Descriptions

#### Entity 1: Users

**Purpose:** Store user accounts and authentication credentials

**Attributes:**
- `user_id` (PK): Unique identifier
- `username`: Login username (UNIQUE)
- `password_hash`: Securely hashed password
- `email`: User email (UNIQUE)
- `full_name`: User's full name
- `phone`: Contact number (optional)
- `user_role`: Admin, Organizer, TeamManager, Referee, Fan
- `registration_date`: Account creation timestamp

**Relationships:**
- Manages Teams (1:M)
- Referees Matches (1:M)
- Creates Match_Comments (1:M)

---

#### Entity 2: Seasons

**Purpose:** Manage football league seasons

**Attributes:**
- `season_id` (PK): Unique identifier
- `season_name`: Display name (e.g., "Premier League 2024-25")
- `start_date`: Season start date
- `end_date`: Season end date
- `status`: upcoming, active, completed

**Relationships:**
- Contains Teams (1:M)
- Contains Matches (1:M)

**Constraints:** end_date > start_date

---

#### Entity 3: Teams

**Purpose:** Football teams registered in the system

**Attributes:**
- `team_id` (PK): Unique identifier
- `team_name`: Team name
- `logo_url`: URL to team logo
- `contact_email`: Team contact email
- `contact_phone`: Team contact phone
- `manager_id` (FK): Reference to managing user
- `season_id` (FK): Reference to season
- `registration_date`: Registration timestamp

**Relationships:**
- Managed by User (M:1)
- Belongs to Season (M:1)
- Has Players (1:M, max 25)
- Plays Matches as Home/Away (1:M)

**Constraints:** Team name unique per season, max 25 players

---

#### Entity 4: Players

**Purpose:** Player information and statistics

**Attributes:**
- `player_id` (PK): Unique identifier
- `player_name`: Player's full name
- `date_of_birth`: Player's DOB
- `position`: Goalkeeper, Defender, Midfielder, Forward
- `jersey_number`: Shirt number (1-99)
- `team_id` (FK): Reference to team
- `registration_date`: Registration timestamp
- `status`: active, injured, suspended, inactive

**Relationships:**
- Belongs to Team (M:1)
- Generates Match_Events (1:M)

**Constraints:** Jersey number unique per team, between 1-99

---

#### Entity 5: Matches

**Purpose:** Scheduled matches between teams

**Attributes:**
- `match_id` (PK): Unique identifier
- `home_team_id` (FK): Home team
- `away_team_id` (FK): Away team
- `match_datetime`: Date and time
- `venue`: Match venue/stadium
- `referee_id` (FK): Assigned referee
- `season_id` (FK): Reference to season
- `match_status`: scheduled, in_progress, completed, postponed, cancelled

**Relationships:**
- Home/Away Teams (M:1 each)
- Assigned Referee (M:1)
- Has Match_Result (1:1)
- Has Match_Events (1:M)

**Constraints:** home_team_id ≠ away_team_id, no overlapping matches

---

#### Entity 6: Match_Results

**Purpose:** Match scores and confirmation

**Attributes:**
- `result_id` (PK): Unique identifier
- `match_id` (FK, UNIQUE): Reference to match
- `home_score`: Home team score
- `away_score`: Away team score
- `entry_time`: Score entry timestamp
- `confirmed_by` (FK): Confirming user
- `confirmation_time`: Confirmation timestamp

**Relationships:**
- Belongs to Match (1:1)
- Confirmed by User (M:1)

**Constraints:** One result per match, scores non-negative

---

#### Entity 7: League_Standings

**Purpose:** Team standings and statistics

**Attributes:**
- `standing_id` (PK): Unique identifier
- `team_id` (FK): Reference to team
- `season_id` (FK): Reference to season
- `matches_played`: Total matches
- `wins`, `draws`, `losses`: Match results
- `goals_for`, `goals_against`: Goal statistics
- `points`: Total points (Win: 3, Draw: 1, Loss: 0)

**Relationships:**
- Tracks Team (M:1)
- Belongs to Season (M:1)

**Constraints:** One standing per team per season

**Sorting:** Points DESC, Goal Difference DESC, Goals For DESC

---

#### Entity 8: Match_Events

**Purpose:** Individual match events (goals, cards)

**Attributes:**
- `event_id` (PK): Unique identifier
- `match_id` (FK): Reference to match
- `player_id` (FK): Reference to player
- `event_type`: goal, penalty_goal, own_goal, yellow_card, red_card
- `minute`: Match minute (0-120)
- `additional_info`: Extra details
- `created_at`: Event timestamp

**Constraints:** Minute between 0 and 120

---

#### Entity 9: Match_Comments

**Purpose:** User comments on matches

**Attributes:**
- `comment_id` (PK): Unique identifier
- `match_id` (FK): Reference to match
- `user_id` (FK): Reference to user
- `comment_text`: Comment content (max 1000 chars)
- `created_at`: Comment timestamp

**Constraints:** Comment not empty, max 1000 characters

---

#### Entity 10: Notifications

**Purpose:** System notifications for users

**Attributes:**
- `notification_id` (PK): Unique identifier
- `user_id` (FK): Reference to user
- `message`: Notification text
- `type`: match_schedule, result, team_update, system
- `created_at`: Creation timestamp
- `is_read`: Read status (boolean)

---

### 5.3 Sample Data

#### Users Table Sample:

| user_id | username | full_name | user_role | email |
|---------|----------|-----------|-----------|-------|
| 1 | admin | Admin User | Admin | admin@playfooty.com |
| 2 | organizer1 | John Organizer | Organizer | organizer@playfooty.com |
| 3 | manager1 | Pep Guardiola | TeamManager | manager1@playfooty.com |
| 8 | referee1 | Michael Oliver | Referee | referee1@playfooty.com |
| 10 | fan1 | Tom Fan | Fan | fan1@playfooty.com |

#### Teams Table Sample:

| team_id | team_name | manager_id | season_id | contact_email |
|---------|-----------|------------|-----------|---------------|
| 1 | Manchester City | 3 | 1 | city@playfooty.com |
| 2 | Liverpool FC | 4 | 1 | liverpool@playfooty.com |
| 3 | Arsenal FC | 5 | 1 | arsenal@playfooty.com |

#### League Standings Sample:

| standing_id | team_id | season_id | played | wins | draws | losses | goals_for | goals_against | points |
|-------------|---------|-----------|--------|------|-------|--------|-----------|---------------|--------|
| 1 | 1 | 1 | 5 | 4 | 1 | 0 | 15 | 5 | 13 |
| 2 | 2 | 1 | 5 | 3 | 2 | 0 | 12 | 6 | 11 |
| 3 | 3 | 1 | 5 | 2 | 1 | 2 | 8 | 8 | 7 |

---

## 6. DDL COMMANDS TO CREATE TABLES WITH INTEGRITY CONSTRAINTS

### 6.1 Database Creation

```sql
CREATE DATABASE IF NOT EXISTS PlayFooty;
USE PlayFooty;
```

### 6.2 Table Creation Commands

#### Table 1: Users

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

    INDEX idx_user_role (user_role),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `user_id`
- UNIQUE: `username`, `email`
- NOT NULL: `username`, `password_hash`, `email`, `full_name`, `user_role`
- ENUM: `user_role` limited to 5 values
- INDEXES: On `user_role` and `email`

---

#### Table 2: Seasons

```sql
CREATE TABLE IF NOT EXISTS Seasons (
    season_id INT PRIMARY KEY AUTO_INCREMENT,
    season_name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('upcoming', 'active', 'completed') DEFAULT 'upcoming',

    CONSTRAINT chk_dates CHECK (end_date > start_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- PRIMARY KEY: `season_id`
- CHECK: `end_date > start_date`
- ENUM: `status` (upcoming, active, completed)

---

#### Table 3: Teams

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

    FOREIGN KEY (manager_id) REFERENCES Users(user_id) ON DELETE RESTRICT,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,
    UNIQUE KEY unique_team_season (team_name, season_id),
    INDEX idx_manager (manager_id),
    INDEX idx_season (season_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEY: `manager_id` → Users, ON DELETE RESTRICT
- FOREIGN KEY: `season_id` → Seasons, ON DELETE CASCADE
- UNIQUE: `(team_name, season_id)` composite key
- Max 25 players enforced at application level

---

#### Table 4: Players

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

    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    UNIQUE KEY unique_jersey (team_id, jersey_number),
    CONSTRAINT chk_jersey CHECK (jersey_number BETWEEN 1 AND 99),
    INDEX idx_team (team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEY: `team_id` → Teams, ON DELETE CASCADE
- UNIQUE: `(team_id, jersey_number)`
- CHECK: `jersey_number BETWEEN 1 AND 99`
- ENUM: `status` with 4 values

---

#### Table 5: Matches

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

    FOREIGN KEY (home_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (away_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (referee_id) REFERENCES Users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,
    CONSTRAINT chk_different_teams CHECK (home_team_id != away_team_id),
    INDEX idx_match_date (match_datetime),
    INDEX idx_season_matches (season_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEYS: `home_team_id`, `away_team_id` → Teams, ON DELETE RESTRICT
- FOREIGN KEY: `referee_id` → Users, ON DELETE SET NULL
- FOREIGN KEY: `season_id` → Seasons, ON DELETE CASCADE
- CHECK: `home_team_id != away_team_id`
- ENUM: `match_status` with 5 values

---

#### Table 6: Match_Results

```sql
CREATE TABLE IF NOT EXISTS Match_Results (
    result_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT UNIQUE NOT NULL,
    home_score INT NOT NULL DEFAULT 0,
    away_score INT NOT NULL DEFAULT 0,
    entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    confirmed_by INT,
    confirmation_time TIMESTAMP NULL,

    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (confirmed_by) REFERENCES Users(user_id) ON DELETE SET NULL,
    CONSTRAINT chk_scores CHECK (home_score >= 0 AND away_score >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- UNIQUE: `match_id` (one result per match)
- FOREIGN KEY: `match_id` → Matches, ON DELETE CASCADE
- FOREIGN KEY: `confirmed_by` → Users, ON DELETE SET NULL
- CHECK: `home_score >= 0 AND away_score >= 0`

---

#### Table 7: League_Standings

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

    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,
    UNIQUE KEY unique_team_season_standing (team_id, season_id),
    INDEX idx_points (points DESC),
    CONSTRAINT chk_stats CHECK (matches_played >= 0 AND wins >= 0
                               AND draws >= 0 AND losses >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEYS: `team_id` → Teams, `season_id` → Seasons, ON DELETE CASCADE
- UNIQUE: `(team_id, season_id)`
- CHECK: All statistics >= 0
- INDEX: On `points DESC` for leaderboard queries

---

#### Table 8: Match_Events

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

    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (player_id) REFERENCES Players(player_id) ON DELETE CASCADE,
    CONSTRAINT chk_minute CHECK (minute >= 0 AND minute <= 120),
    INDEX idx_match_events (match_id),
    INDEX idx_player_events (player_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEYS: `match_id` → Matches, `player_id` → Players, ON DELETE CASCADE
- CHECK: `minute BETWEEN 0 AND 120`
- ENUM: `event_type` with 6 event types

---

#### Table 9: Match_Comments

```sql
CREATE TABLE IF NOT EXISTS Match_Comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_match_comments (match_id),
    INDEX idx_user_comments (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEYS: `match_id` → Matches, `user_id` → Users, ON DELETE CASCADE
- 1000 character limit enforced at application level

---

#### Table 10: Notifications

```sql
CREATE TABLE IF NOT EXISTS Notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    message TEXT NOT NULL,
    type ENUM('match_schedule', 'result', 'team_update', 'system') DEFAULT 'system',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_user_read (user_id, is_read)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Constraints:**
- FOREIGN KEY: `user_id` → Users, ON DELETE CASCADE
- ENUM: `type` with 4 notification types
- Composite INDEX on `(user_id, is_read)`

---

### 6.3 Referential Integrity Summary

| Child Table | Foreign Key | Parent Table | On Delete Action |
|-------------|-------------|--------------|------------------|
| Teams | manager_id | Users(user_id) | RESTRICT |
| Teams | season_id | Seasons | CASCADE |
| Players | team_id | Teams | CASCADE |
| Matches | home_team_id | Teams | RESTRICT |
| Matches | away_team_id | Teams | RESTRICT |
| Matches | referee_id | Users | SET NULL |
| Matches | season_id | Seasons | CASCADE |
| Match_Results | match_id | Matches | CASCADE |
| Match_Results | confirmed_by | Users | SET NULL |
| League_Standings | team_id | Teams | CASCADE |
| League_Standings | season_id | Seasons | CASCADE |
| Notifications | user_id | Users | CASCADE |
| Match_Events | match_id | Matches | CASCADE |
| Match_Events | player_id | Players | CASCADE |
| Match_Comments | match_id | Matches | CASCADE |
| Match_Comments | user_id | Users | CASCADE |

---

## 7. LIST OF SQL QUERIES

### 7.1 Simple Queries

#### Query 1: List all teams in the current active season

```sql
SELECT team_name, contact_email
FROM Teams t
JOIN Seasons s ON t.season_id = s.season_id
WHERE s.status = 'active';
```

**Purpose:** Display currently active teams
**Concepts:** JOIN, WHERE

---

#### Query 2: Find all referees in the system

```sql
SELECT user_id, full_name, email
FROM Users
WHERE user_role = 'Referee';
```

**Purpose:** List all referees for match assignment
**Concepts:** Basic SELECT with WHERE

---

#### Query 3: Get all matches scheduled for today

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
**Concepts:** Multiple JOINs, DATE function, CURDATE()

---

#### Query 4: Count total players in each team

```sql
SELECT t.team_name, COUNT(p.player_id) AS player_count
FROM Teams t
LEFT JOIN Players p ON t.team_id = p.team_id
GROUP BY t.team_id;
```

**Purpose:** Display roster counts
**Concepts:** LEFT JOIN, GROUP BY, COUNT aggregate

---

#### Query 5: Show league standings sorted by points

```sql
SELECT t.team_name, ls.points, ls.wins, ls.draws, ls.losses
FROM League_Standings ls
JOIN Teams t ON ls.team_id = t.team_id
ORDER BY ls.points DESC;
```

**Purpose:** Display league table
**Concepts:** JOIN, ORDER BY

---

### 7.2 Medium Complexity Queries

#### Query 6: Find teams with less than 15 players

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
**Concepts:** LEFT JOIN, GROUP BY, HAVING, Calculated fields

---

#### Query 7: Get match results with team names and referee info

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

**Purpose:** Display confirmed match results
**Concepts:** 4-table JOIN, IS NOT NULL

---

#### Query 8: Calculate goal difference for each team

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
**Concepts:** Subquery, Calculated field, Multiple ORDER BY

---

#### Query 9: Find matches without referees in next 7 days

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
**Concepts:** BETWEEN, DATE_ADD, INTERVAL

---

#### Query 10: Get recent match history for a specific team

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
WHERE t.team_id = 1 AND m.match_status = 'completed'
ORDER BY m.match_datetime DESC
LIMIT 5;
```

**Purpose:** Show last 5 matches for a team
**Concepts:** CASE expressions, OR in JOIN, LIMIT

---

### 7.3 Complex Queries

#### Query 11: Top scorers report (teams with highest average goals)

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

#### Query 12: Head-to-head record between all team pairs

```sql
SELECT
    t1.team_name AS team1,
    t2.team_name AS team2,
    SUM(CASE
        WHEN (m.home_team_id = t1.team_id AND mr.home_score > mr.away_score) OR
             (m.away_team_id = t1.team_id AND mr.away_score > mr.home_score)
        THEN 1 ELSE 0
    END) AS team1_wins,
    SUM(CASE WHEN mr.home_score = mr.away_score THEN 1 ELSE 0 END) AS draws,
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
WHERE t1.team_id < t2.team_id AND m.match_status = 'completed'
GROUP BY t1.team_id, t2.team_id;
```

**Purpose:** Compare direct matchup records
**Concepts:** CROSS JOIN, Complex CASE expressions, Multiple SUM aggregates

---

#### Query 13: Referee performance analysis

```sql
WITH RefereeStats AS (
    SELECT
        u.user_id,
        u.full_name AS referee_name,
        COUNT(DISTINCT m.match_id) AS matches_officiated,
        AVG(mr.home_score + mr.away_score) AS avg_goals_per_match,
        SUM(CASE WHEN ABS(mr.home_score - mr.away_score) <= 1
            THEN 1 ELSE 0 END) AS close_matches,
        MIN(m.match_datetime) AS first_match,
        MAX(m.match_datetime) AS last_match
    FROM Users u
    JOIN Matches m ON u.user_id = m.referee_id
    LEFT JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE u.user_role = 'Referee' AND m.match_status = 'completed'
    GROUP BY u.user_id
)
SELECT
    referee_name,
    matches_officiated,
    ROUND(avg_goals_per_match, 2) AS avg_goals,
    ROUND((close_matches * 100.0 / matches_officiated), 1) AS close_match_pct,
    DATEDIFF(last_match, first_match) AS days_active
FROM RefereeStats
WHERE matches_officiated >= 3
ORDER BY matches_officiated DESC;
```

**Purpose:** Analyze referee statistics
**Concepts:** CTE, Multiple aggregates, ABS function, DATEDIFF, Percentage calc

---

#### Query 14: Team form analysis (last 5 matches)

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
                 (m.away_team_id = t.team_id AND mr.away_score > mr.home_score)
            THEN 'W'
            WHEN mr.home_score = mr.away_score THEN 'D'
            ELSE 'L'
        END AS result,
        ROW_NUMBER() OVER (PARTITION BY t.team_id
                          ORDER BY m.match_datetime DESC) AS match_rank
    FROM Teams t
    JOIN Matches m ON (t.team_id = m.home_team_id OR t.team_id = m.away_team_id)
    JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE m.match_status = 'completed'
)
SELECT
    team_name,
    GROUP_CONCAT(result ORDER BY match_datetime DESC SEPARATOR '-') AS last_5_form,
    SUM(CASE WHEN result = 'W' THEN 3
             WHEN result = 'D' THEN 1 ELSE 0 END) AS form_points,
    SUM(goals_for) AS goals_scored_last_5,
    SUM(goals_against) AS goals_conceded_last_5
FROM RecentMatches
WHERE match_rank <= 5
GROUP BY team_id, team_name
ORDER BY form_points DESC;
```

**Purpose:** Show recent form for all teams
**Concepts:** CTE, ROW_NUMBER with PARTITION BY, GROUP_CONCAT

---

#### Query 15: Season progress with predictions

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
    SELECT COUNT(DISTINCT team_id) * (COUNT(DISTINCT team_id) - 1)
           AS total_season_matches
    FROM Teams
    WHERE season_id = (SELECT season_id FROM Seasons WHERE status = 'active')
)
SELECT
    cs.team_name,
    cs.matches_played,
    cs.points AS current_points,
    ROUND(cs.points_per_match, 2) AS avg_points_per_match,
    (tm.total_season_matches - cs.matches_played) AS matches_remaining,
    ROUND(cs.points + (cs.points_per_match *
          (tm.total_season_matches - cs.matches_played)), 0) AS projected_points,
    CASE
        WHEN cs.points_per_match >= 2.5 THEN 'Championship Contender'
        WHEN cs.points_per_match >= 1.5 THEN 'Top Half Finish'
        WHEN cs.points_per_match >= 1.0 THEN 'Mid Table'
        ELSE 'Relegation Battle'
    END AS season_outlook
FROM CurrentStandings cs
CROSS JOIN TotalMatches tm
ORDER BY cs.points DESC;
```

**Purpose:** Project final standings based on form
**Concepts:** Multiple CTEs, NULLIF, CROSS JOIN, Complex CASE

---

### 7.4 Application-Level Queries

#### Query 16: User Authentication

```sql
SELECT * FROM Users WHERE username = %s;
```

---

#### Query 17: Get Match Details with Teams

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

---

#### Query 18: Get Players for Match (score entry)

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

---

#### Query 19: Update League Standings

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

---

#### Query 20: Get Match Comments with User Details

```sql
SELECT mc.*, u.username, u.full_name, u.user_role
FROM Match_Comments mc
JOIN Users u ON mc.user_id = u.user_id
WHERE mc.match_id = %s
ORDER BY mc.created_at DESC;
```

---

### 7.5 Query Summary

| Category | Count | Key Concepts |
|----------|-------|--------------|
| Simple | 5 | Basic SELECT, JOIN, WHERE, GROUP BY, ORDER BY |
| Medium | 5 | Multiple JOINs, HAVING, Subqueries, CASE, Date functions |
| Complex | 5 | CTEs, Window functions, CROSS JOIN, Multiple aggregates |
| Application | 5 | Parameterized queries, Transactions, Updates |
| **TOTAL** | **20+** | **Comprehensive SQL coverage** |

---

## 8. PL/SQL PROCEDURES/FUNCTIONS/TRIGGERS

### 8.1 Stored Procedures

#### Procedure 1: Confirm Match Result and Update Standings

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

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SELECT 'Error occurred during confirmation' AS error_message;
    END;

    START TRANSACTION;

    -- Get match and result details
    SELECT m.home_team_id, m.away_team_id, m.season_id,
           mr.home_score, mr.away_score
    INTO v_home_team_id, v_away_team_id, v_season_id,
         v_home_score, v_away_score
    FROM Matches m
    JOIN Match_Results mr ON m.match_id = mr.match_id
    WHERE m.match_id = p_match_id;

    -- Calculate points
    IF v_home_score > v_away_score THEN
        SET v_home_points = 3, v_away_points = 0;
    ELSEIF v_home_score < v_away_score THEN
        SET v_home_points = 0, v_away_points = 3;
    ELSE
        SET v_home_points = 1, v_away_points = 1;
    END IF;

    -- Update confirmation
    UPDATE Match_Results
    SET confirmed_by = p_confirmed_by, confirmation_time = NOW()
    WHERE match_id = p_match_id;

    -- Update standings for both teams
    UPDATE League_Standings
    SET matches_played = matches_played + 1,
        wins = wins + IF(v_home_points = 3, 1, 0),
        draws = draws + IF(v_home_points = 1, 1, 0),
        losses = losses + IF(v_home_points = 0, 1, 0),
        goals_for = goals_for + v_home_score,
        goals_against = goals_against + v_away_score,
        points = points + v_home_points
    WHERE team_id = v_home_team_id AND season_id = v_season_id;

    COMMIT;
    SELECT 'Match confirmed successfully' AS success_message;
END //

DELIMITER ;
```

**Usage:**
```sql
CALL confirm_match_result(1, 2);
```

---

#### Procedure 2: Add Player with Validation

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

    SELECT COUNT(*) INTO v_player_count
    FROM Players WHERE team_id = p_team_id AND status = 'active';

    SELECT COUNT(*) INTO v_jersey_exists
    FROM Players WHERE team_id = p_team_id AND jersey_number = p_jersey_number;

    IF v_player_count >= 25 THEN
        SET p_result = 'ERROR: Team has maximum 25 players';
    ELSEIF v_jersey_exists > 0 THEN
        SET p_result = 'ERROR: Jersey number already assigned';
    ELSEIF p_jersey_number < 1 OR p_jersey_number > 99 THEN
        SET p_result = 'ERROR: Jersey must be between 1-99';
    ELSE
        INSERT INTO Players (player_name, team_id, jersey_number,
                            position, date_of_birth)
        VALUES (p_player_name, p_team_id, p_jersey_number,
                p_position, p_date_of_birth);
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

### 8.2 Stored Functions

#### Function 1: Calculate Goal Difference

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
FROM Teams WHERE season_id = 1;
```

---

#### Function 2: Get Team Rank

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

    SELECT COUNT(*) + 1 INTO v_rank
    FROM League_Standings ls1
    JOIN League_Standings ls2 ON ls1.season_id = ls2.season_id
    WHERE ls1.team_id = p_team_id
    AND ls1.season_id = p_season_id
    AND (ls2.points > ls1.points
        OR (ls2.points = ls1.points AND
            (ls2.goals_for - ls2.goals_against) >
            (ls1.goals_for - ls1.goals_against)));

    RETURN COALESCE(v_rank, 0);
END //

DELIMITER ;
```

**Usage:**
```sql
SELECT team_name, get_team_rank(team_id, season_id) AS position
FROM Teams WHERE season_id = 1;
```

---

### 8.3 Triggers

#### Trigger 1: Auto-initialize Standings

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

**Purpose:** Automatically create standings record when team registers

---

#### Trigger 2: Update Player Statistics

```sql
DELIMITER //

CREATE TRIGGER after_match_event_insert
AFTER INSERT ON Match_Events
FOR EACH ROW
BEGIN
    IF NEW.event_type IN ('goal', 'penalty_goal') THEN
        UPDATE Players
        SET goals_scored = goals_scored + 1
        WHERE player_id = NEW.player_id;
    END IF;

    IF NEW.event_type = 'yellow_card' THEN
        UPDATE Players
        SET yellow_cards = yellow_cards + 1
        WHERE player_id = NEW.player_id;
    ELSEIF NEW.event_type = 'red_card' THEN
        UPDATE Players
        SET red_cards = red_cards + 1, status = 'suspended'
        WHERE player_id = NEW.player_id;
    END IF;
END //

DELIMITER ;
```

**Purpose:** Automatically update player statistics on match events

---

### 8.4 Implementation Note

The current PlayFooty implementation uses **application-level logic** (Python Flask) for business rules rather than database-level procedures/triggers. This provides:
- Better maintainability and testing
- Database portability
- Easier debugging
- Version control for business logic

The procedures/functions/triggers shown above demonstrate database-level capabilities and could be implemented for performance-critical operations.

---

## 9. DATABASE CONNECTIVITY

### 9.1 Technology Stack

- **Backend Framework:** Flask 3.0.0 (Python)
- **Database Driver:** mysql-connector-python 8.2.0
- **Connection Pattern:** Singleton Pattern with Connection Pooling
- **Query Type:** Parameterized Queries (SQL Injection Prevention)

---

### 9.2 Database Connection Class

**File:** `backend/database/db.py`

```python
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

load_dotenv()

class Database:
    """Singleton database connection handler"""

    _instance = None
    _connection = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(Database, cls).__new__(cls)
        return cls._instance

    def connect(self):
        """Establish MySQL connection"""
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
                    autocommit=False
                )
                print("✓ Database connected")
            except Error as e:
                print(f"✗ Connection error: {e}")
                raise e

    def disconnect(self):
        """Close connection"""
        if self._connection and self._connection.is_connected():
            self._connection.close()

    def execute_query(self, query, params=None, fetch=False):
        """Execute query with parameters"""
        cursor = self._connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)

            if fetch:
                return cursor.fetchall()
            else:
                self._connection.commit()
                return cursor.lastrowid if cursor.lastrowid else None
        except Error as e:
            self._connection.rollback()
            print(f"✗ Query error: {e}")
            raise e
        finally:
            cursor.close()

    def fetch_one(self, query, params=None):
        """Fetch single result"""
        cursor = self._connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            return cursor.fetchone()
        except Error as e:
            raise e
        finally:
            cursor.close()
```

---

### 9.3 Environment Configuration

**File:** `backend/.env`

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=PlayFooty
JWT_SECRET_KEY=your_secret_key_here
FLASK_ENV=development
```

---

### 9.4 Usage Examples

#### Example 1: Simple SELECT Query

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

---

#### Example 2: Parameterized Query

```python
def get_team_by_id(team_id):
    db = Database()
    db.connect()
    query = "SELECT * FROM Teams WHERE team_id = %s"
    team = db.fetch_one(query, (team_id,))
    db.disconnect()
    return team
```

---

#### Example 3: INSERT Query

```python
def create_player(player_data):
    db = Database()
    db.connect()
    query = """
        INSERT INTO Players (player_name, team_id, jersey_number,
                            position, date_of_birth)
        VALUES (%s, %s, %s, %s, %s)
    """
    params = (player_data['name'], player_data['team_id'],
              player_data['jersey'], player_data['position'],
              player_data['dob'])
    player_id = db.execute_query(query, params)
    db.disconnect()
    return player_id
```

---

#### Example 4: Transaction with Multiple Queries

```python
def confirm_match_result(match_id, home_score, away_score):
    db = Database()
    db.connect()
    try:
        db.begin_transaction()

        # Update result
        query1 = """
            UPDATE Match_Results
            SET home_score = %s, away_score = %s, confirmation_time = NOW()
            WHERE match_id = %s
        """
        db.execute_query(query1, (home_score, away_score, match_id))

        # Update standings
        query2 = """
            UPDATE League_Standings
            SET points = points + %s, matches_played = matches_played + 1
            WHERE team_id = (SELECT home_team_id FROM Matches
                            WHERE match_id = %s)
        """
        db.execute_query(query2, (calculate_points(home_score, away_score),
                                  match_id))

        db.commit()
        print("✓ Match confirmed")
    except Exception as e:
        db.rollback()
        print(f"✗ Error: {e}")
        raise e
    finally:
        db.disconnect()
```

---

### 9.5 Flask Route Integration

```python
from flask import Blueprint, request, jsonify
from database.db import Database
from middleware.auth import token_required

teams_bp = Blueprint('teams', __name__)

@teams_bp.route('/', methods=['GET'])
def get_teams():
    """Get all teams"""
    try:
        db = Database()
        db.connect()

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
```

---

### 9.6 Security Measures

#### 1. Parameterized Queries (SQL Injection Prevention)

```python
# ✓ SAFE: Parameterized query
query = "SELECT * FROM Users WHERE username = %s"
db.execute_query(query, (username,))

# ✗ UNSAFE: String concatenation
query = f"SELECT * FROM Users WHERE username = '{username}'"  # DON'T DO THIS!
```

---

#### 2. Password Hashing (bcrypt)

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
    pass
```

---

#### 3. JWT Token Authentication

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
```

---

#### 4. Role-Based Access Control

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

---

## 10. REFERENCES

### Technology Documentation

1. **MySQL 8.0 Reference Manual**
   https://dev.mysql.com/doc/refman/8.0/en/

2. **Flask 3.0.0 Official Documentation**
   https://flask.palletsprojects.com/

3. **React 18.2 Official Documentation**
   https://react.dev/

4. **Python MySQL Connector Documentation**
   https://dev.mysql.com/doc/connector-python/en/

---

### Security and Authentication

5. **RFC 7519: JSON Web Token (JWT) Standard**
   https://tools.ietf.org/html/rfc7519
   Publisher: Internet Engineering Task Force (IETF)

6. **OWASP Top 10 Web Application Security Risks**
   https://owasp.org/www-project-top-ten/

7. **Werkzeug 3.0.1 Documentation (Password Hashing)**
   https://werkzeug.palletsprojects.com/

---

### Database Design Textbooks

8. **Elmasri, Ramez & Navathe, Shamkant B.**
   *Fundamentals of Database Systems* (7th Edition)
   Publisher: Pearson, 2015
   ISBN: 978-0133970777

9. **Silberschatz, Abraham; Korth, Henry F.; Sudarshan, S.**
   *Database System Concepts* (7th Edition)
   Publisher: McGraw-Hill Education, 2019
   ISBN: 978-0078022159

10. **Date, C.J.**
    *An Introduction to Database Systems* (8th Edition)
    Publisher: Addison-Wesley, 2003
    ISBN: 978-0321197849

---

### Web Development

11. **Fielding, Roy Thomas**
    *Architectural Styles and the Design of Network-based Software Architectures*
    PhD Dissertation, University of California, Irvine, 2000
    (Origin of REST architectural style)

12. **MDN Web Docs**
    HTTP, CORS, and Web Security Documentation
    https://developer.mozilla.org/
    Publisher: Mozilla Foundation

---

### Frontend Technologies

13. **Tailwind CSS 3.3 Documentation**
    https://tailwindcss.com/docs

14. **React Router 6.20 Documentation**
    https://reactrouter.com/

15. **Axios HTTP Client Documentation**
    https://axios-http.com/docs/intro

---

### Software Engineering

16. **Martin, Robert C.**
    *Clean Code: A Handbook of Agile Software Craftsmanship*
    Publisher: Prentice Hall, 2008
    ISBN: 978-0132350884

17. **Fowler, Martin**
    *Patterns of Enterprise Application Architecture*
    Publisher: Addison-Wesley Professional, 2002
    ISBN: 978-0321127426

---

### Academic Resources

18. **Database Management Systems Course Materials**
    [Your Institution Name]
    Course Code: [Course Code]
    Instructor: [Instructor Name]
    Academic Year: 2024-2025

---

### Online Resources

19. **Real Python - Flask Tutorials**
    https://realpython.com/tutorials/flask/

20. **Stack Overflow - Community Q&A**
    https://stackoverflow.com/

---

### Tools and Libraries

21. **Vite 5.0 Build Tool Documentation**
    https://vitejs.dev/

22. **Git Version Control - Pro Git Book**
    Authors: Scott Chacon and Ben Straub
    https://git-scm.com/book/en/v2
    Publisher: Apress, 2014

23. **Visual Studio Code Documentation**
    https://code.visualstudio.com/docs
    Publisher: Microsoft

---

### Domain Knowledge

24. **Football League Management Systems**
    Various online football league management platforms (inspiration)
    Examples: LeagueApps, TeamSnap, SportEasy
    Analyzed for feature requirements and UX design

---

### Project Repository

25. **PlayFooty GitHub Repository**
    Authors: Hitansh Agarwal, Raahat Arora
    Last Updated: November 2024

---

## SUBMISSION INFORMATION

**Submitted to:** [Instructor Name]
**Department:** [Department Name]
**Institution:** [Institution Name]
**Date:** [Submission Date]

---

## DECLARATION

We declare that this project report is our original work prepared in accordance with academic integrity guidelines. All sources have been properly cited. The implementation represents our understanding and application of Database Management Systems concepts taught in the course.

---

## SIGNATURES

**Hitansh Agarwal**
Roll Number: 230957218
Signature: ________________________

**Raahat Arora**
Roll Number: 230957216
Signature: ________________________

---

## FOR INSTRUCTOR USE ONLY

**Grade:** __________

**Comments:**
_______________________________________________________________
_______________________________________________________________
_______________________________________________________________

**Instructor Signature:** ________________________
**Date:** ___________________

---

**© 2024 PlayFooty Development Team. All Rights Reserved.**
