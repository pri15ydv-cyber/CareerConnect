from flask import Flask, send_from_directory, request
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3

app = Flask(__name__, static_folder=None)

# Database connection
def get_db_connection():
    conn = sqlite3.connect("careerconnect.db")
    conn.row_factory = sqlite3.Row
    return conn

@app.route("/")
def home():
    return send_from_directory(app.root_path, "index.html")

@app.route("/<path:filename>")
def serve_pages(filename):
    return send_from_directory(app.root_path, filename)

# Test database connection
@app.route("/test-db")
def test_db():
    conn = get_db_connection()
    conn.close()
    return "SQLite Database Connected Successfully!"

# Student registration
@app.route("/register", methods=["POST"])
def register():
    name = request.form["name"]
    email = request.form["email"]
    password = generate_password_hash(request.form["password"])

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (name, email, password)
        )
        conn.commit()
        return "Registration Successful!"

    except sqlite3.IntegrityError:
        return "This email is already registered!"

    finally:
        conn.close()

@app.route("/login", methods=["POST"])
def login():
    email = request.form["email"]
    password = request.form["password"]

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE email = ?",
        (email,)
    )

    user = cursor.fetchone()
    conn.close()

    if user and check_password_hash(user["password"], password):
        return "Login Successful! Welcome to CareerConnect."

    return "Invalid Email or Password!"

   # Add Job
@app.route("/add-job", methods=["POST"])
def add_job():
    job_title = request.form["jobTitle"]
    company = request.form["company"]
    location = request.form["location"]
    job_type = request.form["jobType"]
    stipend = request.form["stipend"]
    duration = request.form["duration"]
    deadline = request.form["deadline"]
    description = request.form["description"]

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO jobs
        (job_title, company, location, job_type, stipend, duration, deadline, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (job_title, company, location, job_type, stipend, duration, deadline, description))

    conn.commit()
    conn.close()

    return "Job Added Successfully!"
# View Jobs from Database
@app.route("/view-jobs")
def view_jobs():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM jobs")
    jobs = cursor.fetchall()

    conn.close()

    return [dict(job) for job in jobs]
# Submit Job Application
@app.route("/apply", methods=["POST"])
def apply():
    name = request.form["name"]
    email = request.form["email"]
    phone = request.form["phone"]
    resume = request.form.get("resume", "")
    cover_message = request.form.get("coverMessage", "")

    job_title = request.form["jobTitle"]
    company = request.form["company"]
    location = request.form.get("location", "")
    job_type = request.form.get("type", "")
    stipend = request.form.get("stipend", "")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO applications
        (name, email, phone, resume, cover_message,
         job_title, company, location, job_type, stipend)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        name, email, phone, resume, cover_message,
        job_title, company, location, job_type, stipend
    ))

    conn.commit()
    conn.close()

    return "Application Submitted Successfully!"
 # View Applications from Database
@app.route("/view-applications")
def view_applications():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM applications")
    applications = cursor.fetchall()

    conn.close()

    return [dict(application) for application in applications]
# Update Application Status
@app.route("/update-application-status", methods=["POST"])
def update_application_status():
    application_id = request.form["id"]
    status = request.form["status"]

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE applications SET status = ? WHERE id = ?",
        (status, application_id)
    )

    conn.commit()
    conn.close()

    return "Application Status Updated Successfully!"
# Update Job in Database
@app.route("/update-job", methods=["POST"])
def update_job():
    job_id = request.form.get("id")
    title = request.form.get("title")
    company = request.form.get("company")
    location = request.form.get("location")
    job_type = request.form.get("type")
    stipend = request.form.get("stipend")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE jobs
        SET job_title = ?, company = ?, location = ?,
            job_type = ?, stipend = ?
        WHERE id = ?
    """, (title, company, location, job_type, stipend, job_id))

    conn.commit()
    conn.close()

    return "Job Updated Successfully!"

# Delete Job from Database
@app.route("/delete-job", methods=["POST"])
def delete_job():
    job_id = request.form.get("id")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM jobs WHERE id = ?", (job_id,))

    conn.commit()
    conn.close()

    return "Job Deleted Successfully!"

if __name__ == "__main__":
    app.run(debug=True)