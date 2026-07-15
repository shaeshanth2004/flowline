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

## Why this is a good resume project

It touches the full stack end to end: schema design (User → Project → Task,
1-to-many relationships), a REST API with auth middleware, password hashing,
token-based auth, protected client-side routing, and a real UI built on
component + context patterns — not just a CRUD-with-no-auth toy app.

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

### 4. Try it
Open http://localhost:5173, register an account, create a project, add tasks, drag them across statuses.

## Deploying (free tier friendly)

- **Database:** MongoDB Atlas (free M0 cluster)
- **Backend:** Render or Railway — deploy the `server/` folder, set `MONGODB_URI`, `JWT_SECRET`, and `PORT` env vars
- **Frontend:** Vercel or Netlify — deploy the `client/` folder, set `VITE_API_URL` to your deployed backend URL

## Resume bullet ideas

- Built a full-stack task management app (React, Node/Express, MongoDB) with JWT authentication and role-scoped REST APIs
- Designed a relational data model (User → Project → Task) in MongoDB using Mongoose schemas and validation
- Implemented protected client and server routes, password hashing with bcrypt, and token-based session handling
- Deployed a production build across Vercel (frontend) and Render (backend) with environment-based configuration

testing....