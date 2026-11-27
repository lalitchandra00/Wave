import sqlite3
from contextlib import closing
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "chatbot.db"


def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def init_db():
    with closing(get_connection()) as connection:
        with connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS threads (
                    thread_id TEXT PRIMARY KEY,
                    created_at TEXT NOT NULL DEFAULT (datetime('now'))
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS chats (
                    chat_id INTEGER PRIMARY KEY AUTOINCREMENT,
                    thread_id TEXT NOT NULL REFERENCES threads(thread_id),
                    title TEXT NOT NULL DEFAULT 'New chat',
                    created_at TEXT NOT NULL DEFAULT (datetime('now')),
                    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS messages (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    chat_id INTEGER NOT NULL REFERENCES chats(chat_id),
                    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
                    content TEXT NOT NULL,
                    created_at TEXT NOT NULL DEFAULT (datetime('now'))
                )
                """
            )
            connection.execute(
                """
                CREATE TRIGGER IF NOT EXISTS clean_messages_on_chat_delete
                AFTER DELETE ON chats
                BEGIN
                    DELETE FROM messages WHERE chat_id = OLD.chat_id;
                END
                """
            )
            connection.execute(
                """
                CREATE TRIGGER IF NOT EXISTS clean_children_on_thread_delete
                AFTER DELETE ON threads
                BEGIN
                    DELETE FROM messages
                    WHERE chat_id IN (SELECT chat_id FROM chats WHERE thread_id = OLD.thread_id);
                    DELETE FROM chats WHERE thread_id = OLD.thread_id;
                END
                """
            )


def create_chat(thread_id):
    with closing(get_connection()) as connection:
        with connection:
            connection.execute(
                "INSERT OR IGNORE INTO threads (thread_id) VALUES (?)",
                (thread_id,),
            )
            cursor = connection.execute(
                "INSERT INTO chats (thread_id) VALUES (?)",
                (thread_id,),
            )
            row = connection.execute(
                """
                SELECT chat_id, thread_id, title, created_at, updated_at
                FROM chats
                WHERE chat_id = ?
                """,
                (cursor.lastrowid,),
            ).fetchone()
    return dict(row)


def list_chats(thread_id):
    with closing(get_connection()) as connection:
        rows = connection.execute(
            """
            SELECT chat_id, title, created_at, updated_at
            FROM chats
            WHERE thread_id = ?
            ORDER BY updated_at DESC, chat_id DESC
            """,
            (thread_id,),
        ).fetchall()
    return [dict(row) for row in rows]


def get_chat(thread_id, chat_id):
    with closing(get_connection()) as connection:
        row = connection.execute(
            """
            SELECT chat_id, thread_id, title, created_at, updated_at
            FROM chats
            WHERE chat_id = ? AND thread_id = ?
            """,
            (chat_id, thread_id),
        ).fetchone()
    return dict(row) if row else None


def list_messages(thread_id, chat_id):
    with closing(get_connection()) as connection:
        rows = connection.execute(
            """
            SELECT m.role, m.content, m.created_at
            FROM messages m
            JOIN chats c ON c.chat_id = m.chat_id
            WHERE c.thread_id = ? AND m.chat_id = ?
            ORDER BY m.id ASC
            """,
            (thread_id, chat_id),
        ).fetchall()
    return [dict(row) for row in rows]


def list_thread_messages(thread_id):
    with closing(get_connection()) as connection:
        rows = connection.execute(
            """
            SELECT m.role, m.content, m.created_at
            FROM messages m
            JOIN chats c ON c.chat_id = m.chat_id
            WHERE c.thread_id = ?
            ORDER BY m.id ASC
            """,
            (thread_id,),
        ).fetchall()
    return [dict(row) for row in rows]


def delete_chat(thread_id, chat_id):
    with closing(get_connection()) as connection:
        with connection:
            cursor = connection.execute(
                "DELETE FROM chats WHERE chat_id = ? AND thread_id = ?",
                (chat_id, thread_id),
            )
    return cursor.rowcount > 0


def delete_thread(thread_id):
    with closing(get_connection()) as connection:
        with connection:
            cursor = connection.execute(
                "DELETE FROM threads WHERE thread_id = ?",
                (thread_id,),
            )
    return cursor.rowcount > 0


def add_message(chat_id, role, content):
    with closing(get_connection()) as connection:
        with connection:
            connection.execute(
                "INSERT INTO messages (chat_id, role, content) VALUES (?, ?, ?)",
                (chat_id, role, content),
            )
            if role == "user":
                connection.execute(
                    """
                    UPDATE chats
                    SET title = ?
                    WHERE chat_id = ? AND title = 'New chat'
                    """,
                    (content[:60], chat_id),
                )
            connection.execute(
                "UPDATE chats SET updated_at = datetime('now') WHERE chat_id = ?",
                (chat_id,),
            )
