USE PlayFooty;

-- Insert Match Events for completed matches
-- Match 1: Man City 2-1 Liverpool (match_id: 1)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(1, 10, 'goal', 23),      -- Erling Haaland goal 23'
(1, 19, 'goal', 45),      -- Mohamed Salah goal 45'
(1, 10, 'goal', 78),      -- Erling Haaland goal 78'
(1, 7, 'yellow_card', 56), -- Rodri yellow card
(1, 14, 'yellow_card', 67); -- Virgil van Dijk yellow card

-- Match 2: Arsenal 1-1 Man City (match_id: 2)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(2, 27, 'goal', 31),      -- Bukayo Saka goal 31'
(2, 8, 'goal', 52),       -- Bernardo Silva goal 52'
(2, 24, 'yellow_card', 44); -- Declan Rice yellow card

-- Match 3: Liverpool 3-1 Arsenal (match_id: 3)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(3, 19, 'goal', 18),      -- Mohamed Salah goal 18'
(3, 20, 'goal', 35),      -- Darwin Nunez goal 35'
(3, 28, 'goal', 42),      -- Gabriel Jesus goal 42'
(3, 19, 'goal', 67),      -- Mohamed Salah goal 67'
(3, 22, 'yellow_card', 73); -- William Saliba yellow card

-- Match 4: Man City 3-0 Arsenal (match_id: 4)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(4, 10, 'goal', 12),      -- Erling Haaland goal 12'
(4, 9, 'goal', 56),       -- Phil Foden goal 56'
(4, 10, 'goal', 81),      -- Erling Haaland goal 81'
(4, 25, 'yellow_card', 29), -- Martin Odegaard yellow card
(4, 26, 'yellow_card', 64); -- Kai Havertz yellow card

-- Match 5: Arsenal 2-2 Liverpool (match_id: 5)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(5, 27, 'goal', 25),      -- Bukayo Saka goal 25'
(5, 19, 'goal', 38),      -- Mohamed Salah goal 38'
(5, 28, 'goal', 59),      -- Gabriel Jesus goal 59'
(5, 20, 'goal', 72),      -- Darwin Nunez goal 72'
(5, 15, 'yellow_card', 51); -- Ibrahima Konate yellow card

-- Match 6: Liverpool 0-2 Man City (match_id: 6)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(6, 6, 'goal', 28),       -- Kevin De Bruyne goal 28'
(6, 10, 'goal', 69),      -- Erling Haaland goal 69'
(6, 13, 'red_card', 82),  -- Alisson red card
(6, 16, 'yellow_card', 74); -- Dominik Szoboszlai yellow card

-- La Liga Match Events
-- Match 7: Real Madrid 3-2 Barcelona (match_id: 7)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(7, 42, 'goal', 14),      -- Vinicius Jr goal 14'
(7, 46, 'goal', 22),      -- Robert Lewandowski goal 22'
(7, 41, 'goal', 35),      -- Jude Bellingham goal 35'
(7, 46, 'goal', 58),      -- Robert Lewandowski goal 58'
(7, 40, 'goal', 77),      -- Vinicius Jr goal 77'
(7, 39, 'yellow_card', 65); -- Luka Modric yellow card

-- Match 8: Atletico 1-1 Real Madrid (match_id: 8)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(8, 51, 'goal', 41),      -- Antoine Griezmann goal 41'
(8, 42, 'goal', 73),      -- Vinicius Jr goal 73'
(8, 49, 'yellow_card', 55), -- Rodrigo De Paul yellow card
(8, 34, 'yellow_card', 84); -- Antonio Rudiger yellow card

-- Match 9: Barcelona 2-0 Atletico (match_id: 9)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(9, 46, 'goal', 33),      -- Robert Lewandowski goal 33'
(9, 47, 'goal', 68),      -- Raphinha goal 68'
(9, 52, 'yellow_card', 76); -- Antoine Griezmann yellow card

-- Match 10: Real Madrid 2-1 Atletico (match_id: 10)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(10, 41, 'goal', 19),     -- Jude Bellingham goal 19'
(10, 51, 'goal', 47),     -- Antoine Griezmann goal 47'
(10, 42, 'goal', 85),     -- Vinicius Jr goal 85'
(10, 48, 'yellow_card', 62); -- Koke yellow card

-- Match 11: Atletico 0-0 Barcelona (match_id: 11)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(11, 50, 'yellow_card', 38), -- Jose Gimenez yellow card
(11, 44, 'yellow_card', 71); -- Frenkie de Jong yellow card

-- Match 12: Barcelona 1-3 Real Madrid (match_id: 12)
INSERT INTO Match_Events (match_id, player_id, event_type, minute) VALUES
(12, 45, 'goal', 21),     -- Pedri goal 21'
(12, 40, 'goal', 34),     -- Vinicius Jr goal 34'
(12, 41, 'goal', 58),     -- Jude Bellingham goal 58'
(12, 40, 'goal', 79),     -- Vinicius Jr goal 79'
(12, 43, 'yellow_card', 45); -- Ronald Araujo yellow card

-- Insert Match Statistics
-- Premier League Matches
INSERT INTO Match_Statistics (match_id, team_id, possession_percentage, shots_total, shots_on_target, saves, corners, offsides, fouls, passes_total, passes_completed) VALUES
(1, 1, 58, 15, 8, 3, 6, 2, 12, 567, 498),  -- Man City vs Liverpool
(1, 2, 42, 12, 5, 6, 4, 3, 15, 423, 351),
(2, 3, 45, 10, 4, 5, 5, 1, 11, 445, 378),  -- Arsenal vs Man City
(2, 1, 55, 14, 6, 3, 7, 2, 9, 589, 521),
(3, 2, 62, 18, 9, 4, 8, 1, 10, 612, 541),  -- Liverpool vs Arsenal
(3, 3, 38, 11, 5, 7, 3, 4, 14, 401, 329),
(4, 1, 65, 19, 11, 2, 9, 1, 8, 678, 612),  -- Man City vs Arsenal
(4, 3, 35, 8, 3, 8, 2, 3, 13, 368, 289),
(5, 3, 52, 14, 8, 6, 7, 2, 12, 521, 447),  -- Arsenal vs Liverpool
(5, 2, 48, 13, 7, 6, 6, 2, 11, 498, 423),
(6, 2, 44, 9, 4, 6, 5, 2, 14, 456, 378),  -- Liverpool vs Man City
(6, 1, 56, 16, 8, 2, 8, 1, 10, 587, 512);

-- La Liga Matches
INSERT INTO Match_Statistics (match_id, team_id, possession_percentage, shots_total, shots_on_target, saves, corners, offsides, fouls, passes_total, passes_completed) VALUES
(7, 4, 52, 16, 10, 5, 7, 3, 13, 534, 467),  -- Real Madrid vs Barcelona
(7, 5, 48, 14, 8, 7, 6, 2, 15, 512, 441),
(8, 6, 47, 11, 5, 6, 5, 2, 16, 423, 356),  -- Atletico vs Real Madrid
(8, 4, 53, 13, 6, 4, 6, 3, 14, 521, 458),
(9, 5, 61, 17, 9, 3, 9, 1, 9, 623, 557),  -- Barcelona vs Atletico
(9, 6, 39, 7, 3, 8, 3, 4, 18, 389, 312),
(10, 4, 57, 15, 8, 5, 8, 2, 11, 576, 504),  -- Real Madrid vs Atletico
(10, 6, 43, 10, 4, 6, 4, 3, 17, 441, 367),
(11, 6, 44, 9, 4, 5, 5, 2, 14, 421, 351),  -- Atletico vs Barcelona
(11, 5, 56, 12, 5, 4, 7, 1, 12, 558, 487),
(12, 5, 49, 13, 6, 8, 6, 2, 13, 501, 429),  -- Barcelona vs Real Madrid
(12, 4, 51, 17, 11, 4, 8, 2, 11, 523, 461);

-- Update Player statistics based on match events
UPDATE Players SET
    goals_scored = (SELECT COUNT(*) FROM Match_Events WHERE player_id = Players.player_id AND event_type = 'goal'),
    yellow_cards = (SELECT COUNT(*) FROM Match_Events WHERE player_id = Players.player_id AND event_type = 'yellow_card'),
    red_cards = (SELECT COUNT(*) FROM Match_Events WHERE player_id = Players.player_id AND event_type = 'red_card');

-- Set matches played for players who have match events
UPDATE Players SET matches_played = 6 WHERE team_id IN (1, 2, 3);  -- Premier League teams
UPDATE Players SET matches_played = 6 WHERE team_id IN (4, 5, 6);  -- La Liga teams
