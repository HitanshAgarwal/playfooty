USE PlayFooty;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Clear all tables
TRUNCATE TABLE Notifications;
TRUNCATE TABLE Match_Results;
TRUNCATE TABLE Matches;
TRUNCATE TABLE League_Standings;
TRUNCATE TABLE Players;
TRUNCATE TABLE Teams;
TRUNCATE TABLE Seasons;
TRUNCATE TABLE Users;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

SELECT 'All tables cleared successfully!' as Status;
