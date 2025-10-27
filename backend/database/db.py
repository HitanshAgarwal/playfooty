import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv

load_dotenv()

class Database:
    def __init__(self):
        self.host = os.getenv('DB_HOST', 'localhost')
        self.user = os.getenv('DB_USER', 'root')
        self.password = os.getenv('DB_PASSWORD', '')
        self.database = os.getenv('DB_NAME', 'PlayFooty')
        self.connection = None

    def connect(self):
        """Create database connection"""
        try:
            self.connection = mysql.connector.connect(
                host=self.host,
                user=self.user,
                password=self.password,
                database=self.database,
                autocommit=False
            )
            return self.connection
        except Error as e:
            print(f"Error connecting to MySQL: {e}")
            return None

    def disconnect(self):
        """Close database connection"""
        if self.connection and self.connection.is_connected():
            self.connection.close()

    def execute_query(self, query, params=None, fetch=False):
        """Execute a query and return results if fetch=True"""
        cursor = None
        try:
            cursor = self.connection.cursor(dictionary=True)
            cursor.execute(query, params or ())

            if fetch:
                result = cursor.fetchall()
                return result
            else:
                self.connection.commit()
                return cursor.lastrowid

        except Error as e:
            if self.connection:
                self.connection.rollback()
            print(f"Error executing query: {e}")
            raise e
        finally:
            if cursor:
                cursor.close()

    def execute_many(self, query, params_list):
        """Execute multiple queries with different parameters"""
        cursor = None
        try:
            cursor = self.connection.cursor()
            cursor.executemany(query, params_list)
            self.connection.commit()
            return cursor.rowcount
        except Error as e:
            if self.connection:
                self.connection.rollback()
            print(f"Error executing many: {e}")
            raise e
        finally:
            if cursor:
                cursor.close()

    def fetch_one(self, query, params=None):
        """Fetch a single row"""
        cursor = None
        try:
            cursor = self.connection.cursor(dictionary=True)
            cursor.execute(query, params or ())
            result = cursor.fetchone()
            return result
        except Error as e:
            print(f"Error fetching one: {e}")
            raise e
        finally:
            if cursor:
                cursor.close()

# Create a singleton instance
db = Database()

def get_db_connection():
    """Get database connection"""
    if not db.connection or not db.connection.is_connected():
        db.connect()
    return db.connection
