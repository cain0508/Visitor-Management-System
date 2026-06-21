===============================================================
  VISITOR MANAGEMENT SYSTEM (VMS) — Smart Gated Society
  Complete Setup, Run & Deploy Guide
===============================================================

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  TECH STACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Frontend : React + Vite + Tailwind CSS  (port 3000)
  Backend  : Node.js + Express            (port 7001)
  Database : MySQL

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PREREQUISITES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Node.js v18+        → https://nodejs.org
  2. MySQL 8.0+          → https://dev.mysql.com/downloads/
  3. npm (comes with Node)

  Verify installs:
    node -v
    npm  -v
    mysql --version

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  STEP 1 — DATABASE SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1a. Start MySQL:
      Mac :  mysql.server start
      Win :  net start MySQL80

  1b. Login to MySQL:
      mysql -u root -p

  1c. Create the database (if not exists):
      CREATE DATABASE IF NOT EXISTS Visitor_Management_System;
      EXIT;

  NOTE: The backend auto-migrates ALL schema changes on startup.
        No manual SQL scripts needed.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  STEP 2 — BACKEND SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Navigate to backend folder:
    cd Visitor_Management_System/backend

  Install dependencies:
    npm install

  Configure environment:
    Edit the file: backend/.env

    Contents of .env:
    ┌─────────────────────────────────────────────────┐
    │ PORT=7001                                       │
    │ DB_HOST=localhost                               │
    │ DB_USER=root                                    │
    │ DB_PASSWORD=                   ← your MySQL pwd │
    │ DB_NAME=Visitor_Management_System               │
    │ JWT_SECRET=vms_super_secret_jwt_key_2024        │
    │ JWT_EXPIRES_IN=7d                               │
    │ ADMIN_EMAIL=admin@vms.com                       │
    │ ADMIN_PASSWORD=Admin@123                        │
    └─────────────────────────────────────────────────┘

  Start backend:
    node server.js
      OR for auto-restart on file changes:
    npm run dev

  Expected startup output:
    ✅ MySQL connected successfully
    ✅ Auto-migration: Visitor_ID is now AUTO_INCREMENT
    ✅ Auto-migration: Log_ID is now AUTO_INCREMENT
    ✅ Auto-migration complete — server ready
    🚀 VMS Server v2.0 running on http://localhost:7001

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  STEP 3 — SEED PASSWORDS (First Time Only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Run once to set default passwords for all residents & guards:
    cd backend
    node fix_all.js

  This sets password = Welcome@123 for everyone.
  Safe to run multiple times (idempotent).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  STEP 4 — FRONTEND SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Open a NEW terminal tab/window.

  Navigate to frontend folder:
    cd Visitor_Management_System/frontend

  Install dependencies:
    npm install

  Start frontend dev server:
    npm run dev

  Expected output:
    VITE v5.x  ready in XXX ms
    ➜  Local:   http://localhost:3000/

  Open in browser:
    http://localhost:3000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  LOGIN CREDENTIALS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ┌──────────────────┬──────────────────────┬──────────────┐
  │ Role             │ Login                │ Password     │
  ├──────────────────┼──────────────────────┼──────────────┤
  │ Admin            │ admin@vms.com        │ Admin@123    │
  │ Resident         │ mobile or email      │ Welcome@123  │
  │ Security Guard   │ mobile or email      │ Welcome@123  │
  │ Visitor          │ (no login needed)    │ —            │
  └──────────────────┴──────────────────────┴──────────────┘

  RESIDENT CREDENTIALS
  ────────────────────
  All residents share the default password: Welcome@123
  Login using their 10-digit mobile number OR email.

  To see all resident names, flat numbers & mobile numbers:
    cd backend
    node list_residents.js

  Sample residents (from seeded data):
    Mobile: 9000000001  →  Password: Welcome@123
    Mobile: 9000000002  →  Password: Welcome@123
    Mobile: 9000000003  →  Password: Welcome@123
    ... (all follow the same pattern)

  SECURITY GUARD CREDENTIALS
  ──────────────────────────
  All guards use: Welcome@123
  Login using their registered mobile number.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PORTAL URLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Landing Page      →  http://localhost:3000
  Visitor Portal    →  http://localhost:3000/visitor/request
  Resident Login    →  http://localhost:3000/resident/login
  Security Login    →  http://localhost:3000/security/login
  Admin Login       →  http://localhost:3000/admin/login

  Backend Health    →  http://localhost:7001/health
  Resident List API →  http://localhost:7001/api/resident/list

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  FULL VISITOR FLOW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Visitor opens http://localhost:3000/visitor/request
  2. Fills name, mobile, ID proof → selects resident → submits
  3. Gets a REQUEST ID on the success screen
  4. Resident logs in → sees PENDING request on dashboard
  5. Resident clicks APPROVE or REJECT
  6. Visitor checks status using Request ID + mobile
  7. If approved, Security Guard marks them IN when they arrive
  8. When visitor leaves, Security Guard marks them OUT

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  PRODUCTION DEPLOYMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  FRONTEND — Build & Deploy
  ─────────────────────────
  1. Build production bundle:
       cd frontend
       npm run build
     Output goes to: frontend/dist/

  2. Deploy options:
     a) Vercel (recommended — free):
          npm i -g vercel
          vercel
          Follow prompts → auto-detected as Vite project

     b) Netlify:
          - Drag & drop the dist/ folder at netlify.com/drop
          OR
          - Connect GitHub repo → set build command: npm run build
          - Set publish directory: dist

     c) Nginx (self-hosted):
          Copy dist/ contents to /var/www/html/
          Add to nginx.conf:
            location / {
              try_files $uri $uri/ /index.html;
            }

  IMPORTANT: Set the backend API URL in frontend for production.
  Edit frontend/vite.config.js proxy target to your backend URL.

  BACKEND — Deploy
  ────────────────
  1. Deploy to Railway (easiest — free tier):
       a) Push code to GitHub
       b) Go to railway.app → New Project → Deploy from GitHub
       c) Select backend folder as root
       d) Add environment variables (copy from .env)
       e) Railway auto-detects Node.js and runs npm start

  2. Deploy to Render (free tier):
       a) Go to render.com → New Web Service
       b) Connect GitHub repo
       c) Root directory: backend
       d) Build command:  npm install
       e) Start command:  node server.js
       f) Add environment variables

  3. Deploy to VPS (Ubuntu):
       a) SSH into server
       b) Install Node.js + MySQL
       c) Clone repo, cd backend, npm install
       d) Create .env with production values
       e) Install PM2: npm i -g pm2
       f) Run:  pm2 start server.js --name vms-backend
       g) Setup nginx reverse proxy to port 7001

  PRODUCTION .env CHANGES:
    JWT_SECRET=<strong-random-64-char-string>
    ADMIN_PASSWORD=<strong-password>
    DB_PASSWORD=<your-production-db-password>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  TROUBLESHOOTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Problem: Backend won't start
  Fix: Check .env DB_PASSWORD matches your MySQL password
       Run: mysql -u root -p  to verify MySQL is running

  Problem: "vite: command not found"
  Fix: cd frontend && npm install

  Problem: 500 errors on visitor submit
  Fix: node server.js  (auto-migration runs and fixes schema)

  Problem: Resident can't login
  Fix: cd backend && node fix_all.js  (seeds passwords)

  Problem: No pending requests showing
  Fix: Restart backend — auto-migration fixes Status column

  Problem: Port already in use
  Fix: Kill process on port 7001:
       Mac/Linux:  lsof -ti:7001 | xargs kill
       Windows:    netstat -ano | findstr :7001  then  taskkill /PID <pid> /F

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  QUICK START (TL;DR)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Terminal 1 (Backend):
    cd backend && npm install && node server.js

  Terminal 2 (First time only — seed passwords):
    cd backend && node fix_all.js

  Terminal 3 (Frontend):
    cd frontend && npm install && npm run dev

  Open browser: http://localhost:3000

===============================================================
  END OF GUIDE
===============================================================
