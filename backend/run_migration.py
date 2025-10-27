from database.db import Database

# Create Match_Comments table
sql = """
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
);
"""

try:
    db = Database()
    db.connect()
    db.execute_query(sql)
    db.disconnect()
    print("Migration completed successfully: Match_Comments table created")
except Exception as e:
    print(f"Error running migration: {e}")
