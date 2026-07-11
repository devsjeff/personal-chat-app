from database import connect_to_db
from psycopg2 import sql

VALID_USERS = {"dev", "second"}


def create_message(username, message):

    if username not in VALID_USERS:
        return False

    conn = connect_to_db()

    try:
        cursor = conn.cursor()

        query = sql.SQL("""
            INSERT INTO chats ({})
            VALUES (%s)
        """).format(
            sql.Identifier(username)
        )

        cursor.execute(query, (message,))
        conn.commit()

        return True

    except Exception as e:
        print(f"Error creating message: {e}")
        return False

    finally:
        cursor.close()
        conn.close()


def fetch_messages(username):

    if username == "dev":
        other_user = "second"

    elif username == "second":
        other_user = "dev"

    else:
        return []

    conn = connect_to_db()

    try:
        cursor = conn.cursor()

        query = sql.SQL("""
            SELECT {}
            FROM chats
            ORDER BY id DESC
            LIMIT 10
        """).format(
            sql.Identifier(other_user)
        )

        cursor.execute(query)

        messages = cursor.fetchall()

        return messages

    except Exception as e:
        print(f"Error fetching messages: {e}")
        return []

    finally:
        cursor.close()
        conn.close()