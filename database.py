import sqlite3

def create_database():
    conn = sqlite3.connect("careerconnect.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        job_title TEXT NOT NULL,
        company TEXT NOT NULL,
        location TEXT NOT NULL,
        job_type TEXT NOT NULL,
        stipend TEXT NOT NULL,
        duration TEXT NOT NULL,
        deadline TEXT NOT NULL,
        description TEXT NOT NULL
    )
""")
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            resume TEXT,
            cover_message TEXT,
            job_title TEXT NOT NULL,
            company TEXT NOT NULL,
            location TEXT,
            job_type TEXT,
            stipend TEXT,
            status TEXT DEFAULT 'Applied'
        )
    """)
    conn.commit()
    conn.close()

create_database()
print("Database created successfully!")