# TEAMFLOW PROJECT - COMPLETE SETUP GUIDE

=========================================
PROJECT STACK
=============

Frontend:

* React
* Vite

Backend:

* Node.js
* Express.js

Database:

* MySQL

Authentication:

* JWT
* bcryptjs

=========================================
PROJECT STRUCTURE
=================

teamflow-mysql-assignment/
│
├── client/     -> React frontend
├── server/     -> Node + Express backend
└── README.md

=========================================
STEP 1 - INSTALL REQUIRED SOFTWARE
==================================

1. Install Node.js
   Download:
   [https://nodejs.org](https://nodejs.org)

Recommended Version:
LTS Version

Check installation:

node -v
npm -v

---

2. Install MySQL
   Download:
   [https://dev.mysql.com/downloads/mysql/](https://dev.mysql.com/downloads/mysql/)

During installation:

* Keep port = 3306
* Remember your MySQL password

Optional:
Install MySQL Workbench for GUI access.

=========================================
STEP 2 - EXTRACT PROJECT
========================

Extract ZIP file.

You should get:

teamflow-mysql-assignment/
├── client/
├── server/

=========================================
STEP 3 - CREATE DATABASE
========================

Open MySQL terminal or Workbench.

Run:

CREATE DATABASE teamflow_db;

=========================================
STEP 4 - IMPORT DATABASE TABLES
===============================

Open terminal.

Go to:

cd teamflow-mysql-assignment/server/src/db

Run:

mysql -u root -p teamflow_db < schema.sql

Enter your MySQL password.

This creates:

* users table
* projects table
* project_members table
* tasks table
* demo users
* sample project
* sample tasks

=========================================
STEP 5 - RUN BACKEND
====================

Open terminal.

Go to backend folder:

cd teamflow-mysql-assignment/server

Install packages:

npm install

---

Create .env file inside server folder.

Paste:

PORT=5000
CLIENT_URL=[http://localhost:5173](http://localhost:5173)
JWT_SECRET=mysecretkey

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=teamflow_db
DB_PORT=3306

IMPORTANT:
Replace:

DB_PASSWORD=your_mysql_password

with your actual MySQL password.

---

Start backend:

npm run dev

Expected output:

MySQL connected successfully
Server running on port 5000

Backend URL:

[http://localhost:5000](http://localhost:5000)

=========================================
STEP 6 - RUN FRONTEND
=====================

Open SECOND terminal.

Go to frontend:

cd teamflow-mysql-assignment/client

Install packages:

npm install

---

Create .env file inside client folder.

Paste:

VITE_API_URL=[http://localhost:5000/api](http://localhost:5000/api)

---

Run frontend:

npm run dev

Expected output:

Local: [http://localhost:5173](http://localhost:5173)

Open browser:

[http://localhost:5173](http://localhost:5173)

=========================================
IMPORTANT FIXES
===============

1. If screen becomes blank:

Open:

client/src/App.jsx

Add at top:

import React from "react";

---

2. Also add same line in:

client/src/components/Navbar.jsx
client/src/pages/Login.jsx
client/src/pages/Signup.jsx
client/src/pages/Dashboard.jsx
client/src/pages/Projects.jsx
client/src/pages/ProjectDetail.jsx
client/src/pages/Tasks.jsx

Add:

import React from "react";

=========================================
LOGIN CREDENTIALS
=================

Admin:

Email:
[admin@teamflow.com](mailto:admin@teamflow.com)

Password:
Admin@123

---

Member:

Email:
[member@teamflow.com](mailto:member@teamflow.com)

Password:
Admin@123

=========================================
FEATURES INCLUDED
=================

1. Signup
2. Login
3. JWT Authentication
4. Role-Based Access
5. Project Creation
6. Add Members
7. Create Tasks
8. Assign Tasks
9. Update Task Status
10. Dashboard Analytics
11. Overdue Task Tracking
12. MySQL Relationships
13. REST APIs
14. Railway Deployment Ready

=========================================
ROLE-BASED ACCESS
=================

ADMIN:

* Create project
* Add members
* Create tasks
* Assign tasks
* Delete tasks
* View dashboard

MEMBER:

* View assigned projects
* View assigned tasks
* Update own task status

=========================================
HOW TO TEST PROJECT
===================

ADMIN FLOW:

1. Login as admin
2. Create project
3. Add member using email
4. Create task
5. Assign task
6. View dashboard

---

MEMBER FLOW:

1. Login as member
2. Open tasks page
3. Update task status
4. Check dashboard progress

=========================================
COMMON ERRORS
=============

1. Error:
   mysql is not recognized

Fix:

* reinstall MySQL
  OR
* add MySQL bin folder to PATH

---

2. Error:
   ER_ACCESS_DENIED_ERROR

Fix:
Wrong MySQL password.

Update:

DB_PASSWORD=correct_password

inside server/.env

---

3. Error:
   React is not defined

Fix:
Add:

import React from "react";

at top of JSX files.

---

4. Error:
   Cannot connect to database

Check:

* MySQL server running
* database created
* correct DB credentials
* correct port 3306

---

5. Error:
   Blank white screen

Fix:

* restart frontend
* clear browser cache
* check browser console
* add React import

=========================================
DEPLOYMENT
==========

Backend:

* Railway

Frontend:

* Railway or Vercel

Database:

* Railway MySQL or external MySQL

=========================================
SUBMISSION REQUIREMENTS
=======================

You need:

1. Live URL
2. GitHub repository
3. README
4. Demo video (2-5 min)

=========================================
END
===
