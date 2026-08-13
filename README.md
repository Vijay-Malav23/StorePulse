# StorePulse

StorePulse is a full-stack store rating platform built with React, Node.js, Express.js, and MySQL. It provides role-based access for System Administrators, Normal Users, and Store Owners.

## Features

- JWT-based authentication
- Role-Based Access Control (RBAC)
- Admin dashboard for managing users and stores
- Store search and sorting
- 1–5 star store ratings
- Users can submit and update ratings
- Store Owner rating dashboard
- MySQL relational database
- Secure password hashing with bcryptjs
- Input validation with express-validator
- Parameterized SQL queries for SQL injection prevention
- RESTful API architecture
- Protected frontend routes
- Axios authentication interceptor

## Tech Stack

### Frontend

- React 18
- React Router v6
- Axios
- Context API
- Lucide React Icons
- Custom CSS

### Backend

- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs
- express-validator
- mysql2

### Database

- MySQL
- Raw SQL queries
- Foreign Keys
- Unique Constraints
- Connection Pooling

## User Roles

| Feature | Admin | Normal User | Store Owner |
|---|:---:|:---:|:---:|
| Login | ✅ | ✅ | ✅ |
| Signup | ❌ | ✅ | ❌ |
| Manage Users | ✅ | ❌ | ❌ |
| Manage Stores | ✅ | ❌ | ❌ |
| Browse Stores | ❌ | ✅ | ❌ |
| Submit Ratings | ❌ | ✅ | ❌ |
| Update Ratings | ❌ | ✅ | ❌ |
| View Store Rating Dashboard | ❌ | ❌ | ✅ |

## Architecture

```text
┌─────────────────────────┐
│     React Frontend      │
│                         │
│ React Router            │
│ Axios                   │
│ Context API             │
└────────────┬────────────┘
             │
             │ REST API + JWT
             ▼
┌─────────────────────────┐
│    Express.js Backend   │
│                         │
│ Authentication          │
│ RBAC Middleware         │
│ Input Validation        │
│ REST API                │
└────────────┬────────────┘
             │
             │ mysql2 / Raw SQL
             ▼
┌─────────────────────────┐
│      MySQL Database     │
│                         │
│ users                   │
│ stores                  │
│ ratings                 │
└─────────────────────────┘
```

## Database Design

The application uses three main relational tables:

- `users`
- `stores`
- `ratings`

The `ratings` table uses a unique constraint on `(user_id, store_id)` to ensure that a user can have only one rating per store.

### Main Relationships

```text
users
  │
  ├── owns ────────────> stores
  │
  └── submits ─────────> ratings
                            │
                            └── belongs to ──> stores
```

## Security

StorePulse implements several security practices:

- JWT-based authentication
- bcrypt password hashing
- Role-based authorization
- Parameterized SQL queries
- Backend input validation
- Protected frontend routes
- Axios authentication interceptor
- Database constraints
- Password update functionality

## API Overview

### Authentication

```text
POST /api/auth/signup
POST /api/auth/login
PUT  /api/auth/update-password
```

### Admin

```text
GET  /api/admin/dashboard
POST /api/admin/users
POST /api/admin/stores
GET  /api/admin/users
GET  /api/admin/stores
GET  /api/admin/users/:id
```

### Normal User

```text
GET  /api/user/stores
POST /api/user/stores/:storeId/rating
```

### Store Owner

```text
GET /api/store-owner/dashboard
```

## Project Structure

```text
StorePulse/
│
├── backend/
│   ├── src/
│   ├── schema_mysql.sql
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

## Installation

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MySQL
- Git

### 1. Clone the Repository

```powershell
git clone https://github.com/Vijay-Malav23/StorePulse.git
cd StorePulse
```

### 2. Setup the Database

Make sure MySQL is installed and running.

Run the database schema:

```powershell
Get-Content backend\schema_mysql.sql | mysql -u root -p
```

Enter your MySQL password when prompted.

### 3. Setup the Backend

Open PowerShell:

```powershell
cd backend
npm install
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 4. Setup the Frontend

Open a second PowerShell terminal:

```powershell
cd D:\StorePulse\frontend
npm install
npm start
```

The frontend will run on:

```text
http://localhost:3000
```

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@storepulse.com` | `Admin@1234` |
| Store Owner | `owner1@example.com` | `Owner@123` |
| Normal User | `amit@example.com` | `Amit@1234` |

> Demo credentials are intended for local development and testing.

## Screenshots

Add application screenshots to a `screenshots/` directory in the project root.

Recommended screenshots:

- Login page
- Admin dashboard
- Store listing
- Rating interface
- Store Owner dashboard

Example:

```markdown
![Login](screenshots/login.png)

![Admin Dashboard](screenshots/admin-dashboard.png)

![Store Listing](screenshots/store-list.png)

![Store Owner Dashboard](screenshots/store-owner-dashboard.png)
```


## Screenshots

![Login](screenshots/login.png)

![Admin Dashboard](screenshots/admin-dashboard.png)

![Store Listing](screenshots/store-list.png)

![Store Owner Dashboard](screenshots/store-owner-dashboard.png)



## Future Improvements

- Docker support
- CI/CD pipeline
- Cloud deployment
- Pagination
- Swagger API documentation
- Automated testing
- Refresh-token authentication
- Advanced analytics

## Author

**Vijay Malav**

GitHub: [Vijay-Malav23](https://github.com/Vijay-Malav23)

Project Repository: [StorePulse](https://github.com/Vijay-Malav23/StorePulse)
