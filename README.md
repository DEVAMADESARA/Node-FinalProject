# Task Management App

Node.js practical exam project with JWT authentication, HTTP-only cookies, role-based access control, and multi-user task management.

## Features

- User registration and login with JWT stored in cookies
- Roles: `admin` and `user`
- Password hashing with bcrypt
- User-specific tasks with Mongoose populate
- Admin can view and manage all users' tasks
- Categories collection for organizing tasks
- Minimalist EJS views with role-based navbar

## Setup

1. Install dependencies:

```bash
npm install
```

2. Ensure MongoDB is running locally (default: `mongodb://127.0.0.1:27017/task_management`).

3. Copy `.env.example` to `.env` and adjust values if needed.

4. Start the server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000)

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/register` | Registration form |
| POST | `/register` | Create account |
| GET | `/login` | Login form |
| POST | `/login` | Login (sets JWT cookie) |
| POST | `/logout` | Clear JWT cookie |
| GET | `/tasks` | My tasks (authenticated) |
| GET | `/tasks/all` | All tasks (admin only) |
| GET | `/tasks/new` | New task form |
| POST | `/tasks` | Create task |
| GET | `/tasks/:id/edit` | Edit task form |
| POST | `/tasks/:id` | Update task |
| POST | `/tasks/:id/delete` | Delete task |
| GET | `/categories` | List categories |
| POST | `/categories` | Create category |

## Project Structure

```
├── config/db.js
├── controllers/
├── middleware/auth.js
├── models/
├── routes/
├── views/
├── public/css/
└── server.js
```
