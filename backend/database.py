
import sqlite3
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Local development uses instance/enquiries.db.
# Render uses the persistent disk path from DATABASE_PATH.
DB_PATH = os.environ.get(
    "DATABASE_PATH",
    os.path.join(BASE_DIR, "instance", "enquiries.db")
)


def get_connection():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    return conn


def init_db():
    conn = get_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS enquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            email TEXT,
            subject TEXT NOT NULL DEFAULT '',
            message TEXT NOT NULL,
            ai_response TEXT,
            status TEXT NOT NULL DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    columns = [
        row["name"]
        for row in conn.execute(
            "PRAGMA table_info(enquiries)"
        ).fetchall()
    ]

    if "subject" not in columns:
        conn.execute("""
            ALTER TABLE enquiries
            ADD COLUMN subject TEXT NOT NULL DEFAULT ''
        """)

    conn.commit()
    conn.close()


def create_enquiry(customer_name, email, subject, message):
    conn = get_connection()

    cursor = conn.execute("""
        INSERT INTO enquiries
        (customer_name, email, subject, message)
        VALUES (?, ?, ?, ?)
    """, (customer_name, email, subject, message))

    enquiry_id = cursor.lastrowid

    conn.commit()
    conn.close()

    return enquiry_id


def get_all_enquiries():
    conn = get_connection()

    enquiries = conn.execute("""
        SELECT *
        FROM enquiries
        ORDER BY created_at DESC, id DESC
    """).fetchall()

    conn.close()

    return [dict(row) for row in enquiries]


def get_enquiry_by_id(enquiry_id):
    conn = get_connection()

    enquiry = conn.execute("""
        SELECT *
        FROM enquiries
        WHERE id = ?
    """, (enquiry_id,)).fetchone()

    conn.close()

    return dict(enquiry) if enquiry else None


def update_enquiry(enquiry_id, response, status):
    conn = get_connection()

    cursor = conn.execute("""
        UPDATE enquiries
        SET ai_response = ?, status = ?
        WHERE id = ?
    """, (response, status, enquiry_id))

    conn.commit()

    updated = cursor.rowcount > 0

    conn.close()

    return updated
