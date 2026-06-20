# RideEase AI — Premium Smart Bike & E-Bike Rental Platform

Production-ready MERN-style SaaS built with **React + Vite + Tailwind + Framer Motion** on the frontend and **Node.js + Express + MySQL + JWT** on the backend.

> Final-year / portfolio-grade project. Clean MVC architecture, JWT auth, admin dashboard with charts, PDF receipts, dark mode, glassmorphism UI.

---

## ✨ Features

### User
- Register / Login / Logout (JWT + bcrypt)
- Browse, search, filter, sort bikes
- Bike details + live cost calculator
- Booking flow with mock payment → PDF receipt download
- Booking history, cancel booking
- Profile management
- Dark / Light theme (persisted)

### Admin
- Secure admin login (role-based)
- Dashboard with KPIs (users, bikes, bookings, revenue)
- Revenue & booking trend charts (Recharts)
- Full CRUD for bikes (with image upload)
- Manage bookings & users

### Design
- Glassmorphism cards, gradient hero, floating elements
- Framer Motion page transitions & micro-interactions
- Fully responsive (mobile-first)
- Premium typography (Outfit + Inter)

---

## 🧱 Tech Stack

| Layer    | Tech                                                                  |
| -------- | --------------------------------------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Router, Axios, react-hot-toast, Recharts, jsPDF, React Icons |
| Backend  | Node.js, Express, MySQL (mysql2), JWT, bcryptjs, express-validator, multer, CORS, dotenv |
| Database | MySQL 8                                                               |

---

## 📁 Folder Structure

```
rideease-ai/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── db/schema.sql
│   │   ├── db/seed.js
│   │   └── server.js
│   ├── uploads/
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/client.js
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── utils/pdf.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Start

### 1. Database (MySQL)

```bash
mysql -u root -p < backend/src/db/schema.sql
```

This creates the `rideease` database with `users`, `bikes`, `bookings`, `payments` tables.

### 2. Backend

```bash
cd backend
cp .env.example .env       # set DB creds + JWT_SECRET
npm install
npm run seed               # inserts admin + demo user + 8 bikes
npm run dev                # http://localhost:5000
```

**Seeded accounts**
- Admin: `admin@rideease.ai` / `Admin@123`
- User:  `rider@rideease.ai` / `Rider@123`

### 3. Frontend

```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

---

## 🔌 REST API

Base URL: `/api`

### Auth (`/auth`)
| Method | Path        | Body                              | Description           |
| ------ | ----------- | --------------------------------- | --------------------- |
| POST   | `/register` | `name, email, password, phone`    | Create user account   |
| POST   | `/login`    | `email, password`                 | Returns JWT + user    |
| GET    | `/me`       | _(Bearer)_                        | Current user          |
| PATCH  | `/me`       | `name, phone`                     | Update profile        |

### Bikes (`/bikes`)
| Method | Path        | Auth   | Description                    |
| ------ | ----------- | ------ | ------------------------------ |
| GET    | `/`         | public | List bikes (filter/search/sort)|
| GET    | `/:id`      | public | Bike details                   |
| POST   | `/`         | admin  | Create bike (multipart image)  |
| PATCH  | `/:id`      | admin  | Update bike                    |
| DELETE | `/:id`      | admin  | Delete bike                    |

### Bookings (`/bookings`)
| Method | Path             | Auth | Description                |
| ------ | ---------------- | ---- | -------------------------- |
| POST   | `/`              | user | Create booking + payment   |
| GET    | `/mine`          | user | My bookings                |
| PATCH  | `/:id/cancel`    | user | Cancel own booking         |
| GET    | `/`              | admin| All bookings               |

### Admin (`/admin`)
| Method | Path           | Description           |
| ------ | -------------- | --------------------- |
| GET    | `/stats`       | KPIs + trends         |
| GET    | `/users`       | All users             |
| DELETE | `/users/:id`   | Remove user           |

---

## 🔒 Security

- Passwords hashed with bcrypt (cost 10)
- JWT (HS256, 7d expiry) — sent as `Authorization: Bearer <token>`
- Express-validator on every mutation endpoint
- CORS locked to `CORS_ORIGIN`
- Multer file-type + size guard (5 MB, images only)
- Role-based middleware (`authRequired`, `adminOnly`)

---

## 📦 Deployment

- **Frontend:** Vercel / Netlify (`npm run build` → `dist/`)
- **Backend:** Render / Railway / Fly.io (Node 18+)
- **Database:** PlanetScale, Railway MySQL, or AWS RDS

Set the matching env vars on each host (`backend/.env.example`, `frontend/.env.example`).

---

## 📝 License

MIT — free for portfolio, learning, and commercial use.
