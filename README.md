# APSCO Industries — Full-Stack Web Application

> Engineers & Contractors for Mechanical, Piping Fabrication, Heaters, Column Internals & Turnaround Jobs.
> **Chembur, Mumbai · Est. 1994 · MSME: UDYAM-MH-19-0005108**

---

## 📂 Project Structure

```
APSCO Industries/
├── frontend/                    # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/          # Navbar, Footer, Sidebar, HeroSection, AboutSection, etc.
│   │   ├── context/             # AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx / Signup.jsx / Unauthorized.jsx
│   │   │   ├── employee/        # Dashboard, Attendance, Tasks, Profile
│   │   │   └── executive/       # Dashboard, Employees, AssignTask, Tasks, Attendance
│   │   ├── services/api.js      # Axios API service layer
│   │   └── index.css            # APSCO design system + Tailwind
│   ├── vite.config.js
│   └── .env.example
├── backend/                     # Node.js + Express + MySQL
│   ├── config/
│   │   ├── db.js                # MySQL connection pool
│   │   └── googleSheets.js      # Google Sheets service account client
│   ├── controllers/             # authController, userController, attendanceController, taskController, contactController
│   ├── middleware/              # auth.js (JWT), role.js (RBAC), errorHandler.js
│   ├── routes/                  # auth, users, attendance, tasks, contact
│   ├── app.js                   # Express app
│   ├── server.js                # Entry point
│   ├── schema.sql               # Full MySQL schema
│   └── .env.example
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- MySQL 8.x running locally
- (Optional) Google Cloud service account for Sheets integration

### 1. Clone & Install

```bash
# Backend
cd backend
cp .env.example .env          # Fill in your MySQL credentials and JWT secret
npm install
mysql -u root -p < schema.sql # Initialize the database
npm run dev                   # Starts on http://localhost:5000

# Frontend (new terminal)
cd frontend
cp .env.example .env
npm install
npm run dev                   # Starts on http://localhost:5173
```

### 2. Environment Variables

#### backend/.env
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key   # Change this!
JWT_EXPIRES_IN=7d

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=apsco_industries

# Google Sheets (optional — app works without these)
GOOGLE_SHEET_ID=your_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-sa@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----"

CLIENT_URL=http://localhost:5173
```

#### frontend/.env
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 🗃️ Database Schema

Four tables: `users`, `attendance`, `tasks`, `contact_messages`.

```
users ──< attendance (user_id FK)
users ──< tasks (assigned_to FK, assigned_by FK)
contact_messages (standalone)
```

**Default admin account** (seeded in schema.sql):
- Email: `admin@apscoindustries.com`
- Password: `Admin@123`  ← **Change this immediately!**

---

## 🔐 Authentication

- `POST /api/auth/register` — Create account (name, email, password, phone, role)
- `POST /api/auth/login`    — Returns JWT token + user object
- `GET  /api/auth/me`       — Returns current user (requires Bearer token)

**Roles:** `employee` | `executive` | `admin`

JWT is stored in `localStorage` and attached to every request via Axios interceptor.

---

## 📊 Google Sheets Integration

### Setup Steps

1. Go to [Google Cloud Console](https://console.cloud.google.com/) → Create a project
2. Enable **Google Sheets API** for the project
3. Create a **Service Account** → Generate a JSON key file
4. Copy `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL` in `.env`
5. Copy `private_key` → `GOOGLE_PRIVATE_KEY` in `.env` (keep the `\n` characters)
6. Create a Google Spreadsheet with 3 tabs:
   - `Contacts` — columns: ID, Name, Email, Phone, Company, Message, Timestamp
   - `Attendance` — columns: ID, Name, Email, Date, CheckIn, CheckOut, Hours, Timestamp
   - `Tasks` — columns: ID, Title, Description, Site, Deadline, Priority, Status, AssignedTo, AssignedBy, Timestamp
7. Share the Spreadsheet with the service account email (Editor access)
8. Copy the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`

> **Note:** If Google Sheets credentials are not configured, the app will work normally — rows simply won't be appended. No crash or error for end users.

---

## 🌐 API Reference

| Method | Route                       | Auth             | Description                    |
|--------|-----------------------------|------------------|--------------------------------|
| POST   | /api/auth/register          | Public           | Create account                 |
| POST   | /api/auth/login             | Public           | Login, returns JWT             |
| GET    | /api/auth/me                | Any              | Current user profile           |
| GET    | /api/users                  | Executive/Admin  | All users                      |
| GET    | /api/users/:id              | Self / Exec     | Get user by ID                 |
| PUT    | /api/users/:id              | Self / Admin    | Update name/phone              |
| POST   | /api/attendance/checkin     | Any              | Check in for today             |
| POST   | /api/attendance/checkout    | Any              | Check out for today            |
| GET    | /api/attendance/today       | Any              | Today's record for self        |
| GET    | /api/attendance             | Any              | All records (filtered by role) |
| POST   | /api/tasks                  | Executive/Admin  | Create/assign task             |
| GET    | /api/tasks                  | Any              | Tasks (filtered by role)       |
| GET    | /api/tasks/:id              | Any              | Single task                    |
| PUT    | /api/tasks/:id              | Any              | Update task (role-gated)       |
| DELETE | /api/tasks/:id              | Executive/Admin  | Delete task                    |
| POST   | /api/contact                | Public           | Submit contact form            |
| GET    | /api/contact                | Executive/Admin  | All contact submissions        |

---

## 🚀 Deployment

### Backend → Render

1. Push `backend/` to a GitHub repository
2. Create a new **Web Service** on [Render](https://render.com)
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all environment variables from `.env`
6. Use **Render MySQL** or **PlanetScale** for production database
7. Run `schema.sql` on the production database

### Frontend → Vercel

1. Push `frontend/` to GitHub
2. Create a new project on [Vercel](https://vercel.com)
3. Framework preset: **Vite**
4. Add env var: `VITE_API_BASE_URL=https://your-backend.onrender.com`
5. Deploy — Vercel handles build automatically

---

## 🏭 Contact

**APSCO Industries**
21-A, 1st Floor, A Wing, Sita Estate, Near Bharat Petroleum Mono Rail Station,
Aziz Baug, Chembur, Mumbai - 400074

📧 apscoindustries@yahoo.com
📞 Premchand Yadav: +91 98204 73583
📞 Ravikant Singh: +91 98673 72509

---

*Built with React + Vite + Tailwind CSS (frontend) and Node.js + Express + MySQL (backend).*
