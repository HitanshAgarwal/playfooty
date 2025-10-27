-- Additional tables for detailed match statistics
USE PlayFooty;

-- Table for match events (goals, cards, substitutions)
CREATE TABLE IF NOT EXISTS Match_Events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT NOT NULL,
    player_id INT NOT NULL,
    event_type ENUM('goal', 'yellow_card', 'red_card', 'own_goal', 'penalty_goal', 'penalty_miss') NOT NULL,
    minute INT NOT NULL,
    additional_info TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (player_id) REFERENCES Players(player_id) ON DELETE CASCADE,
    INDEX idx_match_events (match_id),
    INDEX idx_player_events (player_id),
    CONSTRAINT chk_minute CHECK (minute >= 0 AND minute <= 120)
);

-- Table for match statistics
CREATE TABLE IF NOT EXISTS Match_Statistics (
    stat_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT NOT NULL,
    team_id INT NOT NULL,
    possession_percentage INT DEFAULT 0,
    shots_total INT DEFAULT 0,
    shots_on_target INT DEFAULT 0,
    saves INT DEFAULT 0,
    corners INT DEFAULT 0,
    offsides INT DEFAULT 0,
    fouls INT DEFAULT 0,
    passes_total INT DEFAULT 0,
    passes_completed INT DEFAULT 0,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    UNIQUE KEY unique_match_team_stat (match_id, team_id),
    CONSTRAINT chk_possession CHECK (possession_percentage >= 0 AND possession_percentage <= 100),
    CONSTRAINT chk_shots CHECK (shots_on_target <= shots_total),
    CONSTRAINT chk_passes CHECK (passes_completed <= passes_total)
);

-- Table for player match performance
CREATE TABLE IF NOT EXISTS Player_Match_Stats (
    player_match_stat_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT NOT NULL,
    player_id INT NOT NULL,
    minutes_played INT DEFAULT 0,
    goals INT DEFAULT 0,
    assists INT DEFAULT 0,
    shots INT DEFAULT 0,
    shots_on_target INT DEFAULT 0,
    passes_completed INT DEFAULT 0,
    passes_attempted INT DEFAULT 0,
    tackles INT DEFAULT 0,
    interceptions INT DEFAULT 0,
    saves INT DEFAULT 0,
    yellow_cards INT DEFAULT 0,
    red_cards INT DEFAULT 0,
    fouls_committed INT DEFAULT 0,
    fouls_suffered INT DEFAULT 0,
    rating DECIMAL(3,1) DEFAULT 0.0,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (player_id) REFERENCES Players(player_id) ON DELETE CASCADE,
    UNIQUE KEY unique_player_match (match_id, player_id),
    INDEX idx_player_performance (player_id),
    CONSTRAINT chk_minutes CHECK (minutes_played >= 0 AND minutes_played <= 120),
    CONSTRAINT chk_rating CHECK (rating >= 0.0 AND rating <= 10.0)
);

-- Add statistics columns to Players table (if they don't exist)
-- Check and add columns one by one
SET @dbname = DATABASE();
SET @tablename = "Players";

SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE (table_name = @tablename) AND (table_schema = @dbname)
   AND (column_name = 'goals_scored')) > 0,
  "SELECT 1",
  "ALTER TABLE Players ADD COLUMN goals_scored INT DEFAULT 0"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE (table_name = @tablename) AND (table_schema = @dbname)
   AND (column_name = 'assists')) > 0,
  "SELECT 1",
  "ALTER TABLE Players ADD COLUMN assists INT DEFAULT 0"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE (table_name = @tablename) AND (table_schema = @dbname)
   AND (column_name = 'yellow_cards')) > 0,
  "SELECT 1",
  "ALTER TABLE Players ADD COLUMN yellow_cards INT DEFAULT 0"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE (table_name = @tablename) AND (table_schema = @dbname)
   AND (column_name = 'red_cards')) > 0,
  "SELECT 1",
  "ALTER TABLE Players ADD COLUMN red_cards INT DEFAULT 0"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE (table_name = @tablename) AND (table_schema = @dbname)
   AND (column_name = 'matches_played')) > 0,
  "SELECT 1",
  "ALTER TABLE Players ADD COLUMN matches_played INT DEFAULT 0"
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;
