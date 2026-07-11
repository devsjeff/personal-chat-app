import psycopg2

def connect_to_db():
    try :
        return psycopg2.connect(
            host="localhost",
            database="chatapp",
            user="postgres",
            password="newpassword"
        )
    except psycopg2.Error as e:
        print(f"Error connecting to PostgreSQL: {e}")
        return None