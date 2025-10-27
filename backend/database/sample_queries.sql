-- PlayFooty Sample Queries
-- Based on the DBMS Project requirements

USE PlayFooty;

-- ======================
-- SIMPLE QUERIES (5)
-- ======================

-- 1. List all teams in the current active season
SELECT team_name, contact_email
FROM Teams t
JOIN Seasons s ON t.season_id = s.season_id
WHERE s.status = 'active';

-- 2. Find all referees in the system
SELECT user_id, full_name, email
FROM Users
WHERE user_role = 'Referee';

-- 3. Get all matches scheduled for today
SELECT m.match_id, ht.team_name AS home_team, at.team_name AS away_team, m.venue
FROM Matches m
JOIN Teams ht ON m.home_team_id = ht.team_id
JOIN Teams at ON m.away_team_id = at.team_id
WHERE DATE(m.match_datetime) = CURDATE();

-- 4. Count total players in each team
SELECT t.team_name, COUNT(p.player_id) AS player_count
FROM Teams t
LEFT JOIN Players p ON t.team_id = p.team_id
GROUP BY t.team_id;

-- 5. Show league standings sorted by points
SELECT t.team_name, ls.points, ls.wins, ls.draws, ls.losses
FROM League_Standings ls
JOIN Teams t ON ls.team_id = t.team_id
ORDER BY ls.points DESC;

-- ======================
-- MEDIUM QUERIES (5)
-- ======================

-- 1. Find teams with less than 15 players (need more registrations)
SELECT t.team_name, COUNT(p.player_id) AS player_count,
       (25 - COUNT(p.player_id)) AS slots_available
FROM Teams t
LEFT JOIN Players p ON t.team_id = p.team_id
GROUP BY t.team_id
HAVING COUNT(p.player_id) < 15
ORDER BY player_count ASC;

-- 2. Get match results with team names and referee info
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

-- 3. Calculate goal difference for each team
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

-- 4. Find matches without assigned referees in next 7 days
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

-- 5. Get recent match history for a specific team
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

-- ======================
-- COMPLEX QUERIES (5)
-- ======================

-- 1. Top scorers report (teams with highest average goals per match)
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

-- 2. Head-to-head record between all team pairs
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

-- 3. Referee performance analysis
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

-- 4. Team form analysis (last 5 matches performance)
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

-- 5. Season progress report with predictions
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
