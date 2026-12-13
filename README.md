# Nitin Kumar M V — Full-Stack Colorful Portfolio

A vibrant, full-stack portfolio built with **React + Vite** (Frontend), **Node.js + Express** (Backend REST API), and **SQLite** (`node:sqlite` Database).

## Features
- **Colorful Bento & Neon-Glass Design**: Distinct color palettes for Education, Technical Skills, Internships, Projects, Certifications, Achievements, and Contact Board.
- **Database-Backed Authentication**:
  - Default credentials: Username `Nitin`, Password `Nitin` (stored hashed with `scrypt` + random salt in SQLite).
  - **Forgot Password & Reset Password**: Verifies username + registered email (`m.v.nitinkumar2005@gmail.com`), generates a time-limited verification code in SQLite `password_resets`, and updates the password hash in SQLite `users`.
- **Isolated Welcome Message (`"Hi Kalpana Mam"`)**:
  - Located in its own separate file: `frontend/src/components/WelcomeKalpanaMam.jsx`.
  - To remove it later, delete `frontend/src/components/WelcomeKalpanaMam.jsx` and remove its single import & `<WelcomeKalpanaMam />` line in `frontend/src/App.jsx`.
- **Profile Picture**: Displays Nitin's portrait from `frontend/public/images/nitin-profile.jpg`.
- **Frontend ↔ Backend ↔ Database via API**:
  - `POST /api/auth/login`
  - `POST /api/auth/forgot-password`
  - `POST /api/auth/reset-password`
  - `GET /api/auth/me`
  - `GET /api/portfolio`
  - `GET /api/contact` & `POST /api/contact`

## Running Locally
1. **Build Frontend & Run Unified Server (Port 5000)**:
   ```powershell
   cd frontend
   npm run build
   cd ..\backend
   npm start
   ```
   Open `http://localhost:5000`.

2. **Or Run Dev Mode (Backend 5000 + Vite 5173)**:
   - Terminal 1: `cd backend; npm start`
   - Terminal 2: `cd frontend; npm run dev`
   Open `http://localhost:5173`.
