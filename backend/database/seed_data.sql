USE PlayFooty;

-- Insert sample users
-- Passwords for easy login:
--   admin      -> password: admin
--   organizer1 -> password: org
--   manager1   -> password: mgr1
--   manager2   -> password: mgr2
--   manager3   -> password: mgr3
--   manager4   -> password: mgr4
--   manager5   -> password: mgr5
--   manager6   -> password: mgr6
--   referee1   -> password: ref
--   referee2   -> password: ref
--   fan1       -> password: fan

INSERT INTO Users (username, password_hash, email, full_name, phone, user_role) VALUES
('admin', 'scrypt:32768:8:1$Ip293DBrKo4FafVz$b92b5fce12894dd364e89cb5e6f98d76e9ea3d8199d2fe494b61450196bc84557c0606278a88b89a13a3b1e25e961b0f58467c9d3430a912b355f72c1db11e38', 'admin@playfooty.com', 'Admin User', '1234567890', 'Admin'),
('organizer1', 'scrypt:32768:8:1$wLAm0X6x0kaACKo9$290417ec825fa27c5ac4d7a0f4c32a34efdc3fc61dccba5008a323cfb271b154413e035cd58acaa783b1ea8de9b7e350299eb6c4f255cf07d1129778bab3bd67', 'organizer@playfooty.com', 'John Organizer', '1234567891', 'Organizer'),
('manager1', 'scrypt:32768:8:1$CmSMXlUWRtV0kruO$364adfe00793fb558380d66f7390cea21255ce4dfb725c263860b6678604bf60bee2d43cefbc3730074410efbaec1b9c29f9ec9424bb06866b0d508c5c5539b0', 'manager1@playfooty.com', 'Pep Guardiola', '1234567892', 'TeamManager'),
('manager2', 'scrypt:32768:8:1$fFC4gyN4P7OdYRtl$ea5438e0e0ecd09eb1dfae67e2d2d297f62c44df879d31b46378e8f6d92f677b2db67fa3ca39c71c6cb9e3bf7d2a222b2e16fd7d80989e58a2ceb1f70f4825f2', 'manager2@playfooty.com', 'Jurgen Klopp', '1234567893', 'TeamManager'),
('manager3', 'scrypt:32768:8:1$CmSMXlUWRtV0kruO$364adfe00793fb558380d66f7390cea21255ce4dfb725c263860b6678604bf60bee2d43cefbc3730074410efbaec1b9c29f9ec9424bb06866b0d508c5c5539b0', 'manager3@playfooty.com', 'Mikel Arteta', '1234567894', 'TeamManager'),
('manager4', 'scrypt:32768:8:1$fFC4gyN4P7OdYRtl$ea5438e0e0ecd09eb1dfae67e2d2d297f62c44df879d31b46378e8f6d92f677b2db67fa3ca39c71c6cb9e3bf7d2a222b2e16fd7d80989e58a2ceb1f70f4825f2', 'manager4@playfooty.com', 'Carlo Ancelotti', '1234567895', 'TeamManager'),
('manager5', 'scrypt:32768:8:1$CmSMXlUWRtV0kruO$364adfe00793fb558380d66f7390cea21255ce4dfb725c263860b6678604bf60bee2d43cefbc3730074410efbaec1b9c29f9ec9424bb06866b0d508c5c5539b0', 'manager5@playfooty.com', 'Xavi Hernandez', '1234567896', 'TeamManager'),
('manager6', 'scrypt:32768:8:1$fFC4gyN4P7OdYRtl$ea5438e0e0ecd09eb1dfae67e2d2d297f62c44df879d31b46378e8f6d92f677b2db67fa3ca39c71c6cb9e3bf7d2a222b2e16fd7d80989e58a2ceb1f70f4825f2', 'manager6@playfooty.com', 'Diego Simeone', '1234567897', 'TeamManager'),
('referee1', 'scrypt:32768:8:1$wkiGtyP5eC6gCjvX$4a01546d4ea294eb7d6d716e2763d71c94c768d90ae2bb7071e0379ca7bd77ef2a5d0fb23815c2a1b5b05f4f1f6f7c113c6951caef110d5ac1b2fa09978539d3', 'referee1@playfooty.com', 'Michael Oliver', '1234567898', 'Referee'),
('referee2', 'scrypt:32768:8:1$wkiGtyP5eC6gCjvX$4a01546d4ea294eb7d6d716e2763d71c94c768d90ae2bb7071e0379ca7bd77ef2a5d0fb23815c2a1b5b05f4f1f6f7c113c6951caef110d5ac1b2fa09978539d3', 'referee2@playfooty.com', 'Anthony Taylor', '1234567899', 'Referee'),
('fan1', 'scrypt:32768:8:1$6WrwDCjipR95KvSE$a4aacd53d700b9e4549c05d6092c5bdef4664b79061fa055079c77698aa9d5525f21268767df816a84d52d18b88928b136f46bc417303696dc5a72b5a4d3b23e', 'fan1@playfooty.com', 'Tom Fan', '1234567800', 'Fan');

-- Insert seasons
INSERT INTO Seasons (season_name, start_date, end_date, status) VALUES
('Premier League 2024-25', '2024-08-01', '2025-05-31', 'active'),
('La Liga 2024-25', '2024-08-01', '2025-05-31', 'active');

-- Insert Premier League teams
INSERT INTO Teams (team_name, logo_url, contact_email, contact_phone, manager_id, season_id) VALUES
('Manchester City', 'https://via.placeholder.com/150/0080FF/FFFFFF?text=MCFC', 'city@playfooty.com', '1111111111', 3, 1),
('Liverpool FC', 'https://via.placeholder.com/150/C8102E/FFFFFF?text=LFC', 'liverpool@playfooty.com', '2222222222', 4, 1),
('Arsenal FC', 'https://via.placeholder.com/150/EF0107/FFFFFF?text=AFC', 'arsenal@playfooty.com', '3333333333', 5, 1);

-- Insert La Liga teams
INSERT INTO Teams (team_name, logo_url, contact_email, contact_phone, manager_id, season_id) VALUES
('Real Madrid', 'https://via.placeholder.com/150/FFFFFF/000000?text=RMA', 'realmadrid@playfooty.com', '4444444444', 6, 2),
('FC Barcelona', 'https://via.placeholder.com/150/A50044/FFFF00?text=FCB', 'barcelona@playfooty.com', '5555555555', 7, 2),
('Atletico Madrid', 'https://via.placeholder.com/150/CB3524/FFFFFF?text=ATM', 'atletico@playfooty.com', '6666666666', 8, 2);

-- Insert Players for Manchester City
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('Ederson Moraes', '1993-08-17', 'Goalkeeper', 31, 1, 'active'),
('Kyle Walker', '1990-05-28', 'Defender', 2, 1, 'active'),
('Ruben Dias', '1997-05-14', 'Defender', 3, 1, 'active'),
('John Stones', '1994-05-28', 'Defender', 5, 1, 'active'),
('Nathan Ake', '1995-02-18', 'Defender', 6, 1, 'active'),
('Kevin De Bruyne', '1991-06-28', 'Midfielder', 17, 1, 'active'),
('Rodri Hernandez', '1996-06-22', 'Midfielder', 16, 1, 'active'),
('Bernardo Silva', '1994-08-10', 'Midfielder', 20, 1, 'active'),
('Phil Foden', '2000-05-28', 'Forward', 47, 1, 'active'),
('Erling Haaland', '2000-07-21', 'Forward', 9, 1, 'active'),
('Jack Grealish', '1995-09-10', 'Forward', 10, 1, 'active');

-- Insert Players for Liverpool FC
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('Alisson Becker', '1992-10-02', 'Goalkeeper', 1, 2, 'active'),
('Trent Alexander-Arnold', '1998-10-07', 'Defender', 66, 2, 'active'),
('Virgil van Dijk', '1991-07-08', 'Defender', 4, 2, 'active'),
('Andy Robertson', '1994-03-11', 'Defender', 26, 2, 'active'),
('Ibrahima Konate', '1999-05-25', 'Defender', 5, 2, 'active'),
('Alexis Mac Allister', '1998-12-24', 'Midfielder', 10, 2, 'active'),
('Dominik Szoboszlai', '2000-10-25', 'Midfielder', 8, 2, 'active'),
('Curtis Jones', '2001-01-30', 'Midfielder', 17, 2, 'active'),
('Mohamed Salah', '1992-06-15', 'Forward', 11, 2, 'active'),
('Darwin Nunez', '1999-06-24', 'Forward', 9, 2, 'active'),
('Luis Diaz', '1997-01-13', 'Forward', 7, 2, 'active');

-- Insert Players for Arsenal FC
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('David Raya', '1995-09-15', 'Goalkeeper', 22, 3, 'active'),
('Ben White', '1997-10-08', 'Defender', 4, 3, 'active'),
('William Saliba', '2001-03-24', 'Defender', 2, 3, 'active'),
('Gabriel Magalhaes', '1997-12-19', 'Defender', 6, 3, 'active'),
('Oleksandr Zinchenko', '1996-12-15', 'Defender', 35, 3, 'active'),
('Declan Rice', '1999-01-14', 'Midfielder', 41, 3, 'active'),
('Martin Odegaard', '1998-12-17', 'Midfielder', 8, 3, 'active'),
('Kai Havertz', '1999-06-11', 'Midfielder', 29, 3, 'active'),
('Bukayo Saka', '2001-09-05', 'Forward', 7, 3, 'active'),
('Gabriel Jesus', '1997-04-03', 'Forward', 9, 3, 'active'),
('Gabriel Martinelli', '2001-06-18', 'Forward', 11, 3, 'active');

-- Insert Players for Real Madrid
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('Thibaut Courtois', '1992-05-11', 'Goalkeeper', 1, 4, 'active'),
('Dani Carvajal', '1992-01-11', 'Defender', 2, 4, 'active'),
('Eder Militao', '1998-01-18', 'Defender', 3, 4, 'active'),
('Antonio Rudiger', '1993-03-03', 'Defender', 22, 4, 'active'),
('Ferland Mendy', '1995-06-08', 'Defender', 23, 4, 'active'),
('Eduardo Camavinga', '2002-11-10', 'Midfielder', 12, 4, 'active'),
('Aurelien Tchouameni', '2000-01-27', 'Midfielder', 18, 4, 'active'),
('Luka Modric', '1985-09-09', 'Midfielder', 10, 4, 'active'),
('Jude Bellingham', '2003-06-29', 'Midfielder', 5, 4, 'active'),
('Vinicius Junior', '2000-07-12', 'Forward', 7, 4, 'active'),
('Rodrygo Goes', '2001-01-09', 'Forward', 11, 4, 'active');

-- Insert Players for FC Barcelona
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('Marc-Andre ter Stegen', '1992-04-30', 'Goalkeeper', 1, 5, 'active'),
('Jules Kounde', '1998-11-12', 'Defender', 23, 5, 'active'),
('Ronald Araujo', '1999-03-07', 'Defender', 4, 5, 'active'),
('Andreas Christensen', '1996-04-10', 'Defender', 15, 5, 'active'),
('Alejandro Balde', '2003-10-18', 'Defender', 3, 5, 'active'),
('Frenkie de Jong', '1997-05-12', 'Midfielder', 21, 5, 'active'),
('Pedri Gonzalez', '2002-11-25', 'Midfielder', 8, 5, 'active'),
('Gavi Paez', '2004-08-05', 'Midfielder', 6, 5, 'active'),
('Robert Lewandowski', '1988-08-21', 'Forward', 9, 5, 'active'),
('Raphinha', '1996-12-14', 'Forward', 11, 5, 'active'),
('Ferran Torres', '2000-02-29', 'Forward', 7, 5, 'active');

-- Insert Players for Atletico Madrid
INSERT INTO Players (player_name, date_of_birth, position, jersey_number, team_id, status) VALUES
('Jan Oblak', '1993-01-07', 'Goalkeeper', 13, 6, 'active'),
('Nahuel Molina', '1998-04-06', 'Defender', 16, 6, 'active'),
('Jose Gimenez', '1995-01-20', 'Defender', 2, 6, 'active'),
('Stefan Savic', '1991-01-08', 'Defender', 15, 6, 'active'),
('Mario Hermoso', '1995-06-18', 'Defender', 22, 6, 'active'),
('Koke Resurreccion', '1992-01-08', 'Midfielder', 6, 6, 'active'),
('Rodrigo De Paul', '1994-05-24', 'Midfielder', 5, 6, 'active'),
('Saul Niguez', '1994-11-21', 'Midfielder', 8, 6, 'active'),
('Antoine Griezmann', '1991-03-21', 'Forward', 7, 6, 'active'),
('Alvaro Morata', '1992-10-23', 'Forward', 19, 6, 'active'),
('Memphis Depay', '1994-02-13', 'Forward', 9, 6, 'active');

-- Insert Premier League Matches (Season 1)
INSERT INTO Matches (home_team_id, away_team_id, match_datetime, venue, referee_id, season_id, match_status) VALUES
-- Completed Matches
(1, 2, '2024-08-15 15:00:00', 'Etihad Stadium', 9, 1, 'completed'),
(3, 1, '2024-08-22 17:30:00', 'Emirates Stadium', 10, 1, 'completed'),
(2, 3, '2024-08-29 20:00:00', 'Anfield', 9, 1, 'completed'),
(1, 3, '2024-09-05 15:00:00', 'Etihad Stadium', 10, 1, 'completed'),
(3, 2, '2024-09-12 17:30:00', 'Emirates Stadium', 9, 1, 'completed'),
(2, 1, '2024-09-19 20:00:00', 'Anfield', 10, 1, 'completed'),
-- Upcoming Matches
(1, 2, '2025-03-15 15:00:00', 'Etihad Stadium', 9, 1, 'scheduled'),
(3, 1, '2025-03-22 17:30:00', 'Emirates Stadium', 10, 1, 'scheduled'),
(2, 3, '2025-03-29 20:00:00', 'Anfield', 9, 1, 'scheduled');

-- Insert La Liga Matches (Season 2)
INSERT INTO Matches (home_team_id, away_team_id, match_datetime, venue, referee_id, season_id, match_status) VALUES
-- Completed Matches
(4, 5, '2024-08-16 21:00:00', 'Santiago Bernabeu', 9, 2, 'completed'),
(6, 4, '2024-08-23 19:30:00', 'Wanda Metropolitano', 10, 2, 'completed'),
(5, 6, '2024-08-30 21:00:00', 'Camp Nou', 9, 2, 'completed'),
(4, 6, '2024-09-06 21:00:00', 'Santiago Bernabeu', 10, 2, 'completed'),
(6, 5, '2024-09-13 19:30:00', 'Wanda Metropolitano', 9, 2, 'completed'),
(5, 4, '2024-09-20 21:00:00', 'Camp Nou', 10, 2, 'completed'),
-- Upcoming Matches
(4, 5, '2025-03-16 21:00:00', 'Santiago Bernabeu', 9, 2, 'scheduled'),
(6, 4, '2025-03-23 19:30:00', 'Wanda Metropolitano', 10, 2, 'scheduled'),
(5, 6, '2025-03-30 21:00:00', 'Camp Nou', 9, 2, 'scheduled');

-- Insert Match Results for Premier League
INSERT INTO Match_Results (match_id, home_score, away_score, confirmed_by, confirmation_time) VALUES
(1, 2, 1, 2, NOW()),
(2, 1, 1, 2, NOW()),
(3, 3, 1, 2, NOW()),
(4, 3, 0, 2, NOW()),
(5, 2, 2, 2, NOW()),
(6, 0, 2, 2, NOW());

-- Insert Match Results for La Liga
INSERT INTO Match_Results (match_id, home_score, away_score, confirmed_by, confirmation_time) VALUES
(7, 3, 2, 2, NOW()),
(8, 1, 1, 2, NOW()),
(9, 2, 0, 2, NOW()),
(10, 2, 1, 2, NOW()),
(11, 0, 0, 2, NOW()),
(12, 1, 3, 2, NOW());

-- Initialize League Standings for Premier League (Season 1)
-- Manchester City: 3W, 1D = 10 pts, GF:8, GA:3
-- Liverpool: 2W, 1L = 6 pts, GF:6, GA:5
-- Arsenal: 1D, 3L = 1 pt, GF:4, GA:10
INSERT INTO League_Standings (team_id, season_id, matches_played, wins, draws, losses, goals_for, goals_against, points) VALUES
(1, 1, 4, 3, 1, 0, 8, 3, 10),
(2, 1, 4, 2, 0, 2, 6, 5, 6),
(3, 1, 4, 0, 1, 3, 4, 10, 1);

-- Initialize League Standings for La Liga (Season 2)
-- Real Madrid: 3W, 1D = 10 pts, GF:9, GA:5
-- Barcelona: 1W, 2L = 3 pts, GF:6, GA:5
-- Atletico: 1D, 2L = 1 pt, GF:2, GA:7
INSERT INTO League_Standings (team_id, season_id, matches_played, wins, draws, losses, goals_for, goals_against, points) VALUES
(4, 2, 4, 3, 1, 0, 9, 5, 10),
(5, 2, 4, 1, 0, 3, 6, 5, 3),
(6, 2, 4, 0, 1, 3, 2, 7, 1);

-- Insert Notifications
INSERT INTO Notifications (user_id, type, message, is_read) VALUES
(1, 'system', 'Welcome to PlayFooty! Premier League and La Liga seasons are now active.', 0),
(3, 'match_schedule', 'Your team Manchester City has an upcoming match on 2025-03-15', 0),
(4, 'match_schedule', 'Your team Liverpool FC has an upcoming match on 2025-03-15', 0),
(5, 'result', 'Match result confirmed: Arsenal 2-2 Liverpool', 1),
(6, 'match_schedule', 'Your team Real Madrid has an upcoming match on 2025-03-16', 0),
(7, 'result', 'Match result confirmed: Barcelona 1-3 Real Madrid', 1),
(8, 'team_update', 'Your team Atletico Madrid standings updated', 0),
(11, 'system', 'Check out the latest standings for Premier League and La Liga!', 0);
