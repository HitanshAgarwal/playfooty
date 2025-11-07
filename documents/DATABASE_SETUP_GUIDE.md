# Database Setup Guide
## PlayFooty - Setting Up on a New Device

**Version:** 1.0
**Date:** October 27, 2025

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Installing MySQL](#2-installing-mysql)
3. [Creating the Database](#3-creating-the-database)
4. [Loading the Schema](#4-loading-the-schema)
5. [Adding Sample Data](#5-adding-sample-data)
6. [Configuring the Backend](#6-configuring-the-backend)
7. [Testing the Connection](#7-testing-the-connection)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Prerequisites

Before setting up the database, make sure you have:
- A computer running Windows, macOS, or Linux
- Administrator/root access to install software
- At least 500MB of free disk space
- Internet connection for downloading MySQL

---

## 2. Installing MySQL

### For macOS

**Option 1: Using Homebrew (Recommended)**

1. **Install Homebrew** (if you don't have it):
   - Open Terminal
   - Visit https://brew.sh and follow the installation instructions
   - Or paste this command:
     ```
     /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
     ```

2. **Install MySQL**:
   ```
   brew install mysql
   ```

3. **Start MySQL**:
   ```
   brew services start mysql
   ```

4. **Secure your installation**:
   ```
   mysql_secure_installation
   ```
   - Press Enter for no password initially
   - Set a root password when prompted (remember this!)
   - Answer 'Y' to all other questions

**Option 2: Download MySQL Installer**
1. Visit https://dev.mysql.com/downloads/mysql/
2. Download MySQL Community Server for macOS
3. Run the installer (.dmg file)
4. Follow the installation wizard
5. Remember the root password you set!

### For Windows

1. **Download MySQL Installer**:
   - Visit https://dev.mysql.com/downloads/installer/
   - Download "MySQL Installer for Windows"
   - Choose the web installer (smaller file)

2. **Run the Installer**:
   - Double-click the downloaded file
   - Choose "Developer Default" setup type
   - Click "Next" through the installation

3. **Configure MySQL**:
   - Choose "Standalone MySQL Server"
   - Use default port 3306
   - Set a root password (REMEMBER THIS!)
   - Create a user account if desired
   - Complete the installation

4. **Start MySQL**:
   - MySQL should start automatically
   - You can also use "MySQL Workbench" that was installed

### For Linux (Ubuntu/Debian)

1. **Update package list**:
   ```
   sudo apt update
   ```

2. **Install MySQL**:
   ```
   sudo apt install mysql-server
   ```

3. **Secure installation**:
   ```
   sudo mysql_secure_installation
   ```
   - Set a root password
   - Answer 'Y' to all security questions

4. **Start MySQL**:
   ```
   sudo systemctl start mysql
   ```

5. **Enable MySQL to start on boot**:
   ```
   sudo systemctl enable mysql
   ```

---

## 3. Creating the Database

Now that MySQL is installed, let's create the PlayFooty database.

### Step 1: Access MySQL

**On macOS/Linux**:
```
mysql -u root -p
```

**On Windows**:
- Open "MySQL Command Line Client" from Start menu
- Or use Command Prompt: `mysql -u root -p`

When prompted, enter the root password you set during installation.

### Step 2: Create the Database

Once you're in the MySQL prompt (you'll see `mysql>`), type:

```sql
CREATE DATABASE PlayFooty;
```

You should see: `Query OK, 1 row affected`

### Step 3: Verify the Database

Check that it was created:

```sql
SHOW DATABASES;
```

You should see `PlayFooty` in the list.

### Step 4: Select the Database

```sql
USE PlayFooty;
```

You should see: `Database changed`

---

## 4. Loading the Schema

The schema defines all the tables and their structure. If you have the schema file, here's how to load it:

### If You Have the Schema SQL File

**Method 1: From Outside MySQL**

1. Exit MySQL (type `exit` or press Ctrl+D)

2. Run this command (replace the path with your actual file location):
   ```
   mysql -u root -p PlayFooty < /path/to/schema.sql
   ```

3. Enter your password when prompted

**Method 2: From Inside MySQL**

1. In the MySQL prompt, type:
   ```sql
   SOURCE /path/to/schema.sql;
   ```

### If You Don't Have the Schema File

You'll need to create the tables manually. Here's the complete structure:

**Creating Tables One by One:**

1. **Users Table** (stores all user accounts):
```sql
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    user_role ENUM('Admin', 'Organizer', 'TeamManager', 'Referee', 'Fan') NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

2. **Seasons Table** (manages football seasons):
```sql
CREATE TABLE Seasons (
    season_id INT AUTO_INCREMENT PRIMARY KEY,
    season_name VARCHAR(100) UNIQUE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('draft', 'active', 'completed') DEFAULT 'draft'
);
```

3. **Teams Table** (stores team information):
```sql
CREATE TABLE Teams (
    team_id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(100) NOT NULL,
    manager_id INT,
    season_id INT NOT NULL,
    logo_url VARCHAR(255),
    home_stadium VARCHAR(100),
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    player_count INT DEFAULT 0,
    FOREIGN KEY (manager_id) REFERENCES Users(user_id),
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id)
);
```

4. **Players Table** (stores player information):
```sql
CREATE TABLE Players (
    player_id INT AUTO_INCREMENT PRIMARY KEY,
    player_name VARCHAR(100) NOT NULL,
    team_id INT NOT NULL,
    jersey_number INT NOT NULL CHECK (jersey_number > 0),
    position ENUM('Goalkeeper', 'Defender', 'Midfielder', 'Forward') NOT NULL,
    date_of_birth DATE,
    goals_scored INT DEFAULT 0,
    yellow_cards INT DEFAULT 0,
    red_cards INT DEFAULT 0,
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    UNIQUE KEY unique_jersey (team_id, jersey_number)
);
```

5. **Matches Table** (stores match information):
```sql
CREATE TABLE Matches (
    match_id INT AUTO_INCREMENT PRIMARY KEY,
    home_team_id INT NOT NULL,
    away_team_id INT NOT NULL,
    match_datetime DATETIME NOT NULL,
    venue VARCHAR(100),
    referee_id INT,
    season_id INT NOT NULL,
    match_status ENUM('scheduled', 'completed', 'cancelled', 'postponed') DEFAULT 'scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (home_team_id) REFERENCES Teams(team_id),
    FOREIGN KEY (away_team_id) REFERENCES Teams(team_id),
    FOREIGN KEY (referee_id) REFERENCES Users(user_id),
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id)
);
```

6. **Match_Results Table** (stores match scores):
```sql
CREATE TABLE Match_Results (
    result_id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT UNIQUE NOT NULL,
    home_score INT NOT NULL CHECK (home_score >= 0),
    away_score INT NOT NULL CHECK (away_score >= 0),
    entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    confirmed_by INT,
    confirmation_time TIMESTAMP NULL,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (confirmed_by) REFERENCES Users(user_id)
);
```

7. **Match_Events Table** (stores goals, cards, etc.):
```sql
CREATE TABLE Match_Events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,
    player_id INT NOT NULL,
    event_type ENUM('goal', 'penalty_goal', 'own_goal', 'yellow_card', 'red_card') NOT NULL,
    minute INT NOT NULL CHECK (minute >= 0 AND minute <= 120),
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (player_id) REFERENCES Players(player_id)
);
```

8. **League_Standings Table** (tracks team standings):
```sql
CREATE TABLE League_Standings (
    standing_id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    season_id INT NOT NULL,
    matches_played INT DEFAULT 0,
    wins INT DEFAULT 0,
    draws INT DEFAULT 0,
    losses INT DEFAULT 0,
    goals_for INT DEFAULT 0,
    goals_against INT DEFAULT 0,
    goal_difference INT GENERATED ALWAYS AS (goals_for - goals_against) STORED,
    points INT DEFAULT 0,
    FOREIGN KEY (team_id) REFERENCES Teams(team_id) ON DELETE CASCADE,
    FOREIGN KEY (season_id) REFERENCES Seasons(season_id) ON DELETE CASCADE,
    UNIQUE KEY unique_team_season (team_id, season_id)
);
```

9. **Match_Comments Table** (stores user comments on matches):
```sql
CREATE TABLE Match_Comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);
```

### Verify Tables Were Created

Check all your tables:
```sql
SHOW TABLES;
```

You should see all 9 tables listed.

---

## 5. Adding Sample Data

To test the system, you'll need some sample data.

### Creating Test Users

```sql
-- Admin user (password: admin123)
INSERT INTO Users (username, password_hash, email, full_name, user_role)
VALUES ('admin', 'scrypt:32768:8:1$xyz...', 'admin@playfooty.com', 'Admin User', 'Admin');

-- Organizer (password: organizer123)
INSERT INTO Users (username, password_hash, email, full_name, user_role)
VALUES ('organizer1', 'scrypt:32768:8:1$abc...', 'organizer@playfooty.com', 'John Organizer', 'Organizer');

-- Team Manager (password: manager123)
INSERT INTO Users (username, password_hash, email, full_name, user_role)
VALUES ('manager1', 'scrypt:32768:8:1$def...', 'manager@playfooty.com', 'Sarah Manager', 'TeamManager');

-- Referee (password: referee123)
INSERT INTO Users (username, password_hash, email, full_name, user_role)
VALUES ('referee1', 'scrypt:32768:8:1$ghi...', 'referee@playfooty.com', 'Mike Referee', 'Referee');

-- Fan (password: fan123)
INSERT INTO Users (username, password_hash, email, full_name, user_role)
VALUES ('fan1', 'scrypt:32768:8:1$jkl...', 'fan@playfooty.com', 'Lisa Fan', 'Fan');
```

**Note**: The password hashes above are placeholders. The actual hashes will be generated when you register users through the application.

### Creating a Sample Season

```sql
INSERT INTO Seasons (season_name, start_date, end_date, status)
VALUES ('2025 Spring League', '2025-03-01', '2025-06-30', 'active');
```

### Creating Sample Teams

```sql
INSERT INTO Teams (team_name, manager_id, season_id, home_stadium)
VALUES
    ('Arsenal FC', 3, 1, 'Emirates Stadium'),
    ('Chelsea FC', 3, 1, 'Stamford Bridge');
```

### Verify Your Data

```sql
SELECT * FROM Users;
SELECT * FROM Seasons;
SELECT * FROM Teams;
```

---

## 6. Configuring the Backend

Now that the database is set up, you need to tell the PlayFooty backend how to connect to it.

### Step 1: Locate the .env File

In your PlayFooty backend folder, you should see a file called `.env` or `.env.example`.

### Step 2: Create/Edit .env File

If you only have `.env.example`, copy it to `.env`:
```
cp .env.example .env
```

### Step 3: Edit Database Configuration

Open the `.env` file and update these values:

```
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=PlayFooty

# JWT Secret (change this to something unique)
JWT_SECRET_KEY=your-secret-key-change-this-in-production
```

**Important**: Replace `your_mysql_password_here` with the actual password you set for MySQL root user.

### Step 4: Alternative - Update db.py Directly

If you don't use .env, you can edit the database connection in `backend/database/db.py`:

Look for the connection configuration and update it:
```python
self.connection = mysql.connector.connect(
    host='localhost',
    user='root',
    password='YOUR_PASSWORD_HERE',  # Change this
    database='PlayFooty',
    port=3306
)
```

---

## 7. Testing the Connection

Let's make sure everything is connected properly.

### Test 1: MySQL Connection

Try connecting to your database:
```
mysql -u root -p PlayFooty
```

If you can connect and see the `mysql>` prompt, great!

### Test 2: Check Tables

```sql
USE PlayFooty;
SHOW TABLES;
```

You should see all 9 tables.

### Test 3: Start the Backend

1. Navigate to the backend folder:
   ```
   cd /path/to/playfooty/backend
   ```

2. Activate virtual environment:
   - **macOS/Linux**: `source venv/bin/activate`
   - **Windows**: `venv\Scripts\activate`

3. Start the server:
   ```
   python app.py
   ```

4. Look for this message:
   ```
   * Running on http://127.0.0.1:5001
   ```

5. Test the health endpoint:
   - Open browser
   - Go to: http://localhost:5001/api/health
   - You should see: `{"status": "healthy", "message": "PlayFooty API is running"}`

### Test 4: Register a User Through the App

1. Start the frontend (in another terminal):
   ```
   cd /path/to/playfooty/frontend
   npm run dev
   ```

2. Open browser to: http://localhost:3001

3. Try to register a new user

4. Check if user was created in database:
   ```sql
   SELECT username, email, user_role FROM Users;
   ```

If you see your newly registered user, congratulations! Everything is working! 🎉

---

## 8. Troubleshooting

### Problem: "Access denied for user 'root'@'localhost'"

**Solution**: Your password is incorrect.
- Try resetting MySQL root password
- On macOS/Linux: `sudo mysql_secure_installation`
- On Windows: Use MySQL Workbench to reset password

### Problem: "Can't connect to MySQL server"

**Solution**: MySQL service isn't running.
- **macOS**: `brew services start mysql`
- **Linux**: `sudo systemctl start mysql`
- **Windows**: Open Services and start "MySQL" service

### Problem: "Database 'PlayFooty' doesn't exist"

**Solution**: You need to create it.
```sql
CREATE DATABASE PlayFooty;
```

### Problem: "Table doesn't exist"

**Solution**: You need to create the tables.
- Go back to Section 4 and run the CREATE TABLE commands
- Or load the schema file if you have it

### Problem: Backend says "Can't connect to database"

**Solution**: Check your .env file or db.py configuration.
- Verify the password is correct
- Make sure MySQL is running
- Check that the database name is exactly "PlayFooty"

### Problem: "Unknown column in field list"

**Solution**: Your database schema is outdated.
- Drop all tables: `DROP DATABASE PlayFooty;`
- Create fresh: `CREATE DATABASE PlayFooty;`
- Re-run all CREATE TABLE commands from Section 4

### Problem: Port 3306 already in use

**Solution**: Another MySQL instance is running.
- On macOS: `lsof -ti:3306` to find the process
- Kill it or use a different port
- Or stop the other MySQL: `brew services stop mysql`

---

## Quick Reference Commands

### Start MySQL Service
- **macOS**: `brew services start mysql`
- **Linux**: `sudo systemctl start mysql`
- **Windows**: Services → MySQL → Start

### Stop MySQL Service
- **macOS**: `brew services stop mysql`
- **Linux**: `sudo systemctl stop mysql`
- **Windows**: Services → MySQL → Stop

### Connect to MySQL
```
mysql -u root -p
```

### Useful MySQL Commands
```sql
-- Show all databases
SHOW DATABASES;

-- Use a database
USE PlayFooty;

-- Show all tables
SHOW TABLES;

-- Show table structure
DESCRIBE Users;

-- Count rows in a table
SELECT COUNT(*) FROM Users;

-- Exit MySQL
EXIT;
```

---

## Summary Checklist

Before you start using PlayFooty, make sure you've completed:

- ✅ MySQL installed on your device
- ✅ MySQL service is running
- ✅ PlayFooty database created
- ✅ All 9 tables created
- ✅ At least one user exists (or can register)
- ✅ Backend .env file configured with correct password
- ✅ Backend can connect to database (tested with health check)
- ✅ Can register/login users through the application

---

## Need Help?

If you're still having trouble:
1. Check that MySQL is actually running: `mysql -u root -p`
2. Verify your password in the .env file matches your MySQL password
3. Make sure the database name is exactly "PlayFooty" (case-sensitive on some systems)
4. Check the backend console for specific error messages
5. Verify all 9 tables exist: `SHOW TABLES;`

---

**Good luck! Once everything is set up, PlayFooty should work smoothly!** 🚀

---

**Document Version:** 1.0
**Last Updated:** October 27, 2025
**For:** PlayFooty Football League Management System
