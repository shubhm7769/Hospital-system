# How to Run the Hospital Management System

To run this project, you need a local web server environment like **XAMPP** or **WAMP**.

## Prerequisites
1. Install **XAMPP** (Download from [Apache Friends](https://www.apachefriends.org/)).
2. Ensure **MySQL** and **Apache** are running in the XAMPP Control Panel.

## Steps to Run

### 1. Database Setup
1. Open your browser and go to [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
2. Create a new database named `hospital_db`.
3. Click on the `Import` tab and select the `database.sql` file from the project directory.
4. Click `Go` to import all tables.

### 2. Project Placement
1. Copy the entire `hospitaM` folder.
2. Paste it into the `C:\xampp\htdocs\` directory (or wherever your server's root is).

### 3. Run the App
1. Open your browser.
2. Go to [http://localhost/hospitaM](http://localhost/hospitaM).

## Default Login Credentials
- **Username**: `admin`
- **Password**: `password`

## Troubleshooting
- If you get a "Database connection failed" error, check `config/db.php` and make sure the username/password match your local MySQL settings (default is user: `root`, password: ``).
