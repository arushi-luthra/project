# TeamFlow - Full Stack Team Task Manager

TeamFlow is a full-stack role-based task management application built using **Node.js, Express.js, React, and MySQL**.

Users can create projects, add team members, assign tasks, update task status, and track project progress using a dashboard.

---

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- JWT Authentication
- bcryptjs password hashing
- express-validator

### Database
- MySQL

---

## Features

### Authentication
- Signup
- Login
- JWT token-based authentication
- Password encryption using bcrypt

### Role-Based Access

#### Admin
- Create projects
- Add members to projects
- Create and assign tasks
- View all tasks in own projects
- Update task status
- Delete tasks
- View dashboard analytics

#### Member
- View projects where they are added
- View assigned tasks
- Update status of own tasks
- Cannot create projects
- Cannot assign or delete tasks

### Project Management
- Create project
- View project list
- Add members using email
- View project members
- View project tasks

### Task Management
- Create task
- Assign task to project member
- Track task status:
  - TODO
  - IN_PROGRESS
  - DONE
- Due date and overdue tracking

### Dashboard
Shows:
- Total tasks
- Completed tasks
- Pending tasks
- Overdue tasks
- Project-wise progress

---

## Folder Structure

```txt
teamflow-mysql-assignment/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── db/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
└── README.md
```

---

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE teamflow_db;
```

Then import the SQL file:

```bash
mysql -u root -p teamflow_db < server/src/db/schema.sql
```

This will create tables and insert demo users.

---

## Demo Credentials

```txt
Admin
Email: admin@teamflow.com
Password: Admin@123

Member
Email: member@teamflow.com
Password: Member@123
```

---

## Backend Setup

```bash
cd server
npm install
```

Create `.env` file:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_secure_secret

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=teamflow_db
DB_PORT=3306
```

Start backend:

```bash
npm run dev
```

Backend URL:

```txt
http://localhost:5000
```

---

## Frontend Setup

```bash
cd client
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend URL:

```txt
http://localhost:5173
```

---

## API Documentation

### Auth

#### POST `/api/auth/signup`

```json
{
  "name": "Rajat",
  "email": "rajat@example.com",
  "password": "Password@123",
  "role": "MEMBER"
}
```

#### POST `/api/auth/login`

```json
{
  "email": "admin@teamflow.com",
  "password": "Admin@123"
}
```

---

### Projects

#### GET `/api/projects`
Returns projects visible to logged-in user.

#### POST `/api/projects`
Admin only.

```json
{
  "title": "Marketing Launch",
  "description": "Launch planning project"
}
```

#### GET `/api/projects/:id`
Returns project details, members, and tasks.

#### POST `/api/projects/:id/members`
Admin only.

```json
{
  "email": "member@teamflow.com"
}
```

---

### Tasks

#### GET `/api/tasks`
Returns visible tasks.

#### POST `/api/tasks`
Admin only.

```json
{
  "projectId": 1,
  "title": "Create landing page",
  "description": "Build first version",
  "assignedToId": 2,
  "dueDate": "2026-06-01"
}
```

#### PATCH `/api/tasks/:id/status`

```json
{
  "status": "DONE"
}
```

#### DELETE `/api/tasks/:id`
Admin only.

---

### Dashboard

#### GET `/api/dashboard`

Returns:

```json
{
  "totalTasks": 3,
  "completedTasks": 1,
  "pendingTasks": 2,
  "overdueTasks": 0,
  "projectProgress": []
}
```

---

## MySQL Relationships

```txt
users 1 ─── many projects created
users many ─── many projects through project_members
projects 1 ─── many tasks
users 1 ─── many assigned tasks
users 1 ─── many created tasks
```

---

## Railway Deployment

Railway supports MySQL through plugins or external MySQL services.

### Backend on Railway

1. Push code to GitHub.
2. Create Railway project.
3. Add MySQL database or use external MySQL provider.
4. Deploy backend from GitHub.
5. Set backend root directory:

```txt
server
```

6. Add environment variables:

```env
PORT=5000
CLIENT_URL=https://your-frontend-url
JWT_SECRET=your-secure-secret
DB_HOST=your-mysql-host
DB_USER=your-mysql-user
DB_PASSWORD=your-mysql-password
DB_NAME=teamflow_db
DB_PORT=3306
```

7. Start command:

```bash
npm start
```

### Frontend

Deploy on Vercel or Railway.

Set frontend root directory:

```txt
client
```

Environment variable:

```env
VITE_API_URL=https://your-backend-url.railway.app/api
```

---

## Demo Video Flow

1. Open live app.
2. Login as Admin.
3. Show dashboard.
4. Create project.
5. Add member using email.
6. Create task and assign to member.
7. Show project progress.
8. Logout.
9. Login as Member.
10. Show assigned task.
11. Update task status.
12. Show dashboard update.
13. Show GitHub repo and README.

---

## Submission Checklist

```txt
Live URL
GitHub repo
README
Demo video
Admin/member credentials
Railway backend deployment
MySQL database connected
```
