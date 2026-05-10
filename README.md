# Ananta Resort

This project now uses MySQL for the backend database.

## Project structure

- `client` - public resort website
- `admin-panel` - admin dashboard
- `server` - Express API connected to MySQL

## Prerequisites

- Node.js 18+
- MySQL 8.0+ recommended

## 1. Create the MySQL database

You can let the server create the tables automatically after the database exists, or you can create everything manually with the SQL below.

### Minimum required SQL

```sql
CREATE DATABASE ananta_resort
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### Optional: create a dedicated MySQL user

```sql
CREATE USER 'ananta_user'@'localhost' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON ananta_resort.* TO 'ananta_user'@'localhost';
FLUSH PRIVILEGES;
```

### Full SQL schema

Run these queries if you want to create the tables manually instead of letting the server bootstrap them:

```sql
USE ananta_resort;

CREATE TABLE IF NOT EXISTS dishes (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100) NOT NULL DEFAULT 'main',
  image TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dining_plans (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  highlights_json JSON NOT NULL,
  image TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  booking_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT NOT NULL,
  room_preference VARCHAR(100) NOT NULL DEFAULT '',
  dining VARCHAR(100) NOT NULL DEFAULT 'none',
  notes TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservation_submissions_audit (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  client_ip VARCHAR(255) NULL,
  user_agent TEXT NULL,
  payload_json JSON NOT NULL,
  reservations_row_id INT NULL
);

CREATE TRIGGER trg_audit_immutable_upd
BEFORE UPDATE ON reservation_submissions_audit
FOR EACH ROW
SIGNAL SQLSTATE '45000'
SET MESSAGE_TEXT = 'Audit log is immutable';

CREATE TRIGGER trg_audit_immutable_del
BEFORE DELETE ON reservation_submissions_audit
FOR EACH ROW
SIGNAL SQLSTATE '45000'
SET MESSAGE_TEXT = 'Audit log cannot be deleted';
```

### Helpful verification queries

```sql
USE ananta_resort;

SHOW TABLES;
SELECT COUNT(*) AS dishes_count FROM dishes;
SELECT COUNT(*) AS plans_count FROM dining_plans;
SELECT COUNT(*) AS reservations_count FROM reservations;
SELECT COUNT(*) AS audit_count FROM reservation_submissions_audit;
```

## 2. Configure the server

Update `server/.env` values to match your MySQL setup:

```env
PORT=5000
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=ananta_resort
MYSQL_CONNECTION_LIMIT=10
JWT_SECRET=change-this-to-a-long-random-string
ADMIN_PASSWORD=123456
CLIENT_ORIGIN=http://localhost:5173
ADMIN_ORIGIN=http://localhost:5174
```

If you created a dedicated MySQL user, use that username and password here.

## 3. Install dependencies

Run these commands:

```bash
cd server
npm install

cd ../client
npm install

cd ../admin-panel
npm install
```

## 4. Seed sample menu data

After the database exists and `server/.env` is configured:

```bash
cd server
npm run seed
```

This inserts sample dishes and dining plans.

## 5. Start the project

Start each app in a separate terminal:

```bash
cd server
npm run dev
```

```bash
cd client
npm run dev
```

```bash
cd admin-panel
npm run dev
```

## 6. How the server connects to MySQL

The API reads these variables from `server/.env`:

- `MYSQL_HOST`
- `MYSQL_PORT`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `MYSQL_DATABASE`
- `MYSQL_CONNECTION_LIMIT`

Connection pooling is handled in `server/src/db.js`.

On startup, the server:

1. Connects to MySQL using `mysql2/promise`
2. Ensures all required tables exist
3. Ensures audit triggers exist
4. Starts the Express API

## Features currently supported

- Admin login with JWT
- Create, edit, list, and delete dishes
- Create, edit, list, and delete dining plans
- Public reservation submission
- Reservation audit logging
- Reservation edit/delete from admin panel
- Excel export of reservations
- Image upload for dishes and plans

## Notes

- The old MongoDB environment variable has been removed from the server config.
- The server no longer uses SQLite in code.
- If `server/data/ananta.db` still exists locally, it is now an unused legacy file and is not read by the server anymore.
