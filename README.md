# Roxiler Store Rating Platform

A full-stack web app where users rate stores (1–5). Three roles: **System Administrator**,
**Normal User**, **Store Owner** — one login, different dashboards based on role.

**Stack:** Express.js (backend) · MySQL (database, raw SQL via `mysql2`, no ORM) · React (frontend) · JWT auth

---

## 1. Project Structure

```
roxiler-project/
├── backend/
│   ├── schema_mysql.sql        # MySQL setup — creates database, tables + seed accounts
│   ├── schema.sql              # PostgreSQL alternative schema
│   ├── .env.example            # copy to .env and fill in your MySQL credentials
│   └── src/
│       ├── config/db.js        # MySQL connection pool (mysql2/promise)
│       ├── middleware/
│       │   ├── auth.js         # verifyToken, requireRole (JWT + RBAC)
│       │   └── validators.js   # express-validator rules (name/email/address/password/rating)
│       ├── controllers/        # business logic & raw SQL queries
│       ├── routes/             # maps URLs -> controllers, applies middleware
│       ├── app.js              # express app setup
│       └── server.js           # entry point
└── frontend/
    ├── public/index.html
    └── src/
        ├── api/axios.js        # single axios instance, auto-attaches JWT
        ├── context/AuthContext.jsx  # holds logged-in user + login/logout
        ├── components/         # Navbar (with Avatars & Role Pills), StarRating, PrivateRoute
        ├── pages/               # one file per screen
        └── App.jsx              # routes
```

## 2. Setup

### Database (MySQL / phpMyAdmin / XAMPP)
Run the SQL script [backend/schema_mysql.sql](file:///d:/roxiler-project%20%281%29/roxiler-project/backend/schema_mysql.sql) in MySQL Workbench, phpMyAdmin, or terminal:
```powershell
Get-Content backend\schema_mysql.sql | mysql -u root -p
# Or using Command Prompt (cmd.exe):
cmd /c "mysql -u root -p < backend\schema_mysql.sql"
```
This creates database `roxiler_db`, tables `users`, `stores`, `ratings`, and seeds three ready-to-use demo accounts:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@roxiler.com` | `Admin@1234` |
| Store Owner | `owner1@example.com` | `Owner@123` |
| Normal User | `amit@example.com` | `Amit@1234` |

### Backend
```bash
cd backend
npm install
npm run dev                # or: npm start
```
Runs on `http://localhost:5000`.

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`.

---

## 3. Key SQL Design Decisions (for Interview)

- **Raw SQL (`mysql2`) without ORM**: Demonstrates mastery over core SQL queries (`JOIN`, `GROUP BY`, `COALESCE`, `ROUND`, `AVG`).
- **Single `users` table with `role` column**: Unifies authentication while role-gating backend routes with middleware.
- **MySQL Upsert (`INSERT ... ON DUPLICATE KEY UPDATE`)**: One SQL query handles both new rating submissions and updates to existing ratings.
- **Parametrized Queries (`?` placeholders)**: Prevents SQL Injection attacks.

