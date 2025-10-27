#!/bin/bash

# Setup script for PlayFooty Database

echo "Setting up PlayFooty Database..."
echo "================================"
echo ""

# Get MySQL password
read -sp "Enter your MySQL root password: " MYSQL_PASSWORD
echo ""

# Create database and load schema
mysql -u root -p"$MYSQL_PASSWORD" << EOF
-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS PlayFooty;

-- Show confirmation
SELECT 'Database PlayFooty created/verified successfully!' as Status;
EOF

if [ $? -eq 0 ]; then
    echo ""
    echo "Loading schema..."
    mysql -u root -p"$MYSQL_PASSWORD" PlayFooty < database/schema.sql

    if [ $? -eq 0 ]; then
        echo ""
        echo "Loading seed data..."
        mysql -u root -p"$MYSQL_PASSWORD" PlayFooty < database/seed_data.sql

        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Database setup completed successfully!"
            echo ""
            echo "Now creating .env file..."

            # Create .env file
            cat > .env << ENVFILE
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=$MYSQL_PASSWORD
DB_NAME=PlayFooty
JWT_SECRET_KEY=$(openssl rand -hex 32)
FLASK_ENV=development
ENVFILE

            echo "✅ .env file created successfully!"
            echo ""
            echo "You're all set! You can now run:"
            echo "  python3 app.py"
        else
            echo "❌ Error loading seed data"
        fi
    else
        echo "❌ Error loading schema"
    fi
else
    echo "❌ Error creating database. Please check your MySQL password."
fi
