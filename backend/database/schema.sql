-- Create database
CREATE DATABASE IF NOT EXISTS PlayFooty;
USE PlayFooty;

-- 1. Users table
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
);

-- 2. Seasons table
CREATE TABLE IF NOT EXISTS Seasons (
    season_id INT PRIMARY KEY AUTO_INCREMENT,
    season_name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('upcoming', 'active', 'completed') DEFAULT 'upcoming',
    CONSTRAINT chk_dates CHECK (end_date > start_date),
    INDEX idx_status (status)
);

-- 3. Teams table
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
);

-- 4. Players table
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
    INDEX idx_team (team_id),
    CONSTRAINT chk_jersey CHECK (jersey_number BETWEEN 1 AND 99)
);

-- 5. Matches table
CREATE TABLE IF NOT EXISTS Matches (
    match_id INT PRIMARY KEY AUTO_INCREMENT,
    home_team_id INT NOT NULL,
    away_team_id INT NOT NULL,
    match_datetime DATETIME NOT NULL,
    venue VARCHAR(200),
    referee_id INT,
    season_id INT NOT NULL,
    match_status ENUM('scheduled', 'in_progress', 'completed', 'postponed', 'cancelled') DEFAULT 'scheduled',
    FOREIGN KEY (home_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (away_team_id) REFERENCES Teams(team_id) ON DELETE RESTRICT,
    FOREIGN KEY (referee_id) REFERENCES Users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,
    CONSTRAINT chk_different_teams CHECK (home_team_id != away_team_id),
    INDEX idx_match_date (match_datetime),
    INDEX idx_season_matches (season_id)
);

-- 6. Match_Results table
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
);

-- 7. League_Standings table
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
    CONSTRAINT chk_stats CHECK (matches_played >= 0 AND wins >= 0 AND draws >= 0 AND losses >= 0)
);

-- 8. Notifications table
CREATE TABLE IF NOT EXISTS Notifications (
    notification_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    message TEXT NOT NULL,
    type ENUM('match_schedule', 'result', 'team_update', 'system') DEFAULT 'system',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    INDEX idx_user_read (user_id, is_read)
);
