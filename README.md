# Flowline — Full-Stack Project & Task Manager

A full-stack MERN application: React (Vite) frontend, Node/Express REST API,
MongoDB database, JWT authentication, and a project → task board UI.

**Stack:** React 18 · Vite · Tailwind CSS · React Router · Node.js · Express ·
MongoDB · Mongoose · JWT · bcrypt

## Features

- Email/password auth with JWT (access token + bcrypt-hashed passwords)
- Create, rename, and delete projects (each scoped to the logged-in user)
- Create, edit, move (To Do → In Progress → Done), and delete tasks within a project
- Protected API routes (middleware validates JWT on every request)
- Protected frontend routes (redirect to login if not authenticated)
- Clean, responsive board UI


## Project structure

```
flowline/
├── server/          Express API
│   ├── config/db.js
│   ├── models/      User, Project, Task (Mongoose schemas)
│   ├── middleware/  JWT auth guard
│   ├── routes/      auth, projects, tasks
│   └── server.js
└── client/          React app (Vite + Tailwind)
    └── src/
        ├── api/         axios instance with auth interceptor
        ├── context/      AuthContext (login/register/logout, current user)
        ├── components/   Navbar, ProtectedRoute, ProjectCard, TaskCard, TaskModal
        └── pages/        Login, Register, Dashboard, Board
```

## Local setup

### 1. Database
You need a MongoDB connection string. Easiest free option: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) —
create a free cluster, add a database user, whitelist your IP (or `0.0.0.0/0` for dev), and copy the connection string.
Or run MongoDB locally (`mongod`) and use `mongodb://localhost:27017/flowline`.

### 2. Server
```bash
cd server
cp .env.example .env
# edit .env: paste your MONGODB_URI and a random JWT_SECRET
npm install
npm run dev        # starts on http://localhost:5000
```

### 3. Client
```bash
cd client
npm install
npm run dev         # starts on http://localhost:5173
```

The client is pre-configured to proxy `/api` requests to `http://localhost:5000` (see `vite.config.js`).
