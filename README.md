# Car-Rentflow Management System

A modern, full-stack car rental platform built with **React (Vite)**, **Node.js/Express**, and **MongoDB**. Features user authentication, booking management, driver assignment, invoice generation, payment tracking, reminders, an AI assistant, and a complete admin dashboard.

<p align="left">
  <img alt="Node" src="https://img.shields.io/badge/node-%3E%3D14-339933?logo=node.js&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/react-18-61DAFB?logo=react&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/mongodb-%3E%3D4.4-47A248?logo=mongodb&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Status" src="https://img.shields.io/badge/status-production--ready-brightgreen">
</p>

---

## 📋 Table of Contents

1. [Features](#-features)
2. [AI Assistant](#-ai-assistant)
3. [Security Features](#-security-features)
4. [Technology Stack](#️-technology-stack)
5. [Project Structure](#-project-structure)
6. [Quick Start](#-quick-start)
7. [Demo Credentials](#-demo-credentials)
8. [API Endpoints](#-api-endpoints)
9. [Responsive Design](#-responsive-design)
10. [Troubleshooting](#-troubleshooting)
11. [Deployment](#-deployment)
12. [Contributing](#-contributing)
13. [License](#-license)

---

## ✨ Features

### 👤 User Features

| Feature | Description |
|---|---|
| **Browse Cars** | View all available cars with search and filters (price, fuel, seating) |
| **Detailed View** | See comprehensive car information and specifications |
| **Easy Booking** | Simple booking process with date and location selection |
| **Rental Options** | Choose between **Self Drive** or **With Driver** |
| **Driver Selection** | Select available drivers when booking |
| **Manage Bookings** | View, track, and cancel bookings |
| **User Dashboard** | Profile management and booking history |
| **Responsive Design** | Works seamlessly on mobile, tablet, and desktop |

### 👨‍💼 Admin Features

| Feature | Description |
|---|---|
| **Dashboard Analytics** | View comprehensive statistics and metrics |
| **Booking Management** | Update booking statuses and manage all orders |
| **Car Management** | Add, edit, and delete vehicles |
| **Driver Management** | Add, edit, delete, and track driver availability |
| **User Management** | View all registered users and their details |
| **Invoice Generation** | Generate invoices from completed bookings |
| **Payment Tracking** | Record and track payments for bookings |
| **Reminder System** | Create and manage booking reminders |
| **Revenue Tracking** | Monitor total revenue and completed bookings |
| **AI Assistant** | Smart chatbot for admin queries (stats, recent bookings) |

---

## 🤖 AI Assistant

- **Rule-based responses** — handles common queries about cars, bookings, and stats
- **Gemini AI integration** — optional upgrade for smarter, context-aware responses
- **Admin-specific commands** — e.g. `stats`, `recent bookings`
- **Navigation actions** — can guide users to relevant car detail pages

---

## 🔐 Security Features

- Secure password hashing with **bcryptjs**
- **JWT** token-based authentication (7-day expiry)
- Protected routes with role-based access (User / Admin)
- Input validation on both frontend and backend
- CORS protection
- Environment variable management (`.env`, never committed)

---

## 🛠️ Technology Stack

### Backend

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework for REST APIs |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB (schemas, models, queries) |
| **JWT (jsonwebtoken)** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **cors** | Cross-origin resource sharing |
| **dotenv** | Environment variables |
| **multer** | File uploads (for future features) |

### Frontend

| Technology | Purpose |
|---|---|
| **React 18** | UI library |
| **Vite** | Fast bundler and dev server |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP client for API calls |
| **Context API** | Global state management (Toast notifications) |
| **CSS Variables** | Theming and styling |
| **Poppins Font** | Modern typography |

### Development & Deployment

- **Git** — version control
- **VS Code** — recommended editor
- **MongoDB Compass** — database GUI
- **Postman** — API testing
- **Render / Vercel / Netlify** — deployment platforms

---

## 📁 Project Structure

```
rentflow-car-rental/
│
├── backend/
│   ├── server.js               # Main Express server (all endpoints)
│   ├── package.json            # Dependencies
│   ├── .env                    # Environment variables (never commit!)
│   ├── seed.js                 # Database seeding script
│   │
│   ├── models/                 # Mongoose schemas
│   │   ├── Booking.js
│   │   ├── Car.js              # (optional — defined inline in server.js)
│   │   ├── Driver.js
│   │   ├── Invoice.js
│   │   ├── Payment.js
│   │   └── Reminder.js
│   │
│   ├── routes/                 # API route handlers
│   │   ├── ai.js
│   │   ├── drivers.js
│   │   ├── invoices.js
│   │   ├── payments.js
│   │   └── reminders.js
│   │
│   └── middleware/              # Custom middleware
│       ├── auth.js
│       └── admin.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/               # All page components
│   │   │   ├── Home.jsx / Home.css
│   │   │   ├── Cars.jsx / Cars.css
│   │   │   ├── CarDetails.jsx / CarDetails.css
│   │   │   ├── Booking.jsx / Booking.css
│   │   │   ├── Login.jsx / Register.jsx / Auth.css
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── Drivers.jsx
│   │   │   ├── Invoices.jsx
│   │   │   ├── Payments.jsx
│   │   │   ├── Reminders.jsx / Dashboard.css
│   │   │   ├── Terms.jsx / Terms.css
│   │   │   ├── Privacy.jsx / Privacy.css
│   │   │   └── Contact.jsx / Contact.css
│   │   │
│   │   ├── components/          # Reusable components
│   │   │   ├── Navbar.jsx / Navbar.css
│   │   │   ├── Footer.jsx / Footer.css
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── ChatAssistant.jsx
│   │   │
│   │   ├── context/              # React Context providers
│   │   │   └── ToastContext.jsx
│   │   │
│   │   ├── App.jsx / App.css
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── public/
│   │   └── images/
│   │       └── inspire-bg.jpg
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v14+ — [nodejs.org](https://nodejs.org/)
- **MongoDB** v4.4+ (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **npm** or **yarn**
- **Git**

### Backend Setup

```bash
cd backend
npm install

# Create a .env file:
# MONGODB_URI=mongodb://localhost:27017/car-rental
# JWT_SECRET=your-super-secret-jwt-key
# PORT=5000
# NODE_ENV=development

mongod              # start MongoDB (if running locally)
npm run seed        # populate the database with sample data
npm run dev         # start the backend server
```

> Backend runs on **http://localhost:5000**

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

> Frontend runs on **http://localhost:3000**

### Access the Application

Open **http://localhost:3000** in your browser and log in with a demo account below.

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Regular User | `user@example.com` | `password123` |
| Admin User | `admin@example.com` | `password123` |

---

## 📊 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Cars

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/cars` | Get all cars (with filters) | No |
| GET | `/api/cars/:id` | Get single car | No |
| POST | `/api/cars` | Add car | Admin |
| PUT | `/api/cars/:id` | Update car | Admin |
| DELETE | `/api/cars/:id` | Delete car | Admin |

### Bookings

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/bookings` | Create booking | User |
| GET | `/api/bookings/user/:userId` | Get user's bookings | User/Admin |
| GET | `/api/bookings` | Get all bookings | Admin |
| PUT | `/api/bookings/:id` | Update booking status | Admin |
| PUT | `/api/bookings/:id/cancel` | Cancel booking | User |

### Admin

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/admin/stats` | Dashboard statistics | Admin |
| GET | `/api/users` | Get all users | Admin |

### Drivers, Invoices, Payments & Reminders

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| CRUD | `/api/drivers` | Manage drivers | Admin |
| CRUD | `/api/invoices` | Manage invoices | Admin |
| CRUD | `/api/payments` | Manage payments | Admin |
| CRUD | `/api/reminders` | Manage reminders | Admin |

---

## 🌐 Responsive Design

| Breakpoint | Layout |
|---|---|
| **Desktop** (1024px+) | Full grid layout, sidebar filters, side-by-side sections, sticky elements |
| **Tablet** (768–1023px) | Single column with adjustments, collapsible menus, optimized spacing |
| **Mobile** (<768px) | Full-width layout, vertical stacking, touch-friendly buttons, bottom navigation |

---

## 🐛 Troubleshooting

**MongoDB connection error** (`ECONNREFUSED 127.0.0.1:27017`)
Make sure MongoDB is running and `MONGODB_URI` in `.env` is correct.

**Port already in use** (`EADDRINUSE :::5000`)
Find and kill the process using the port, or change `PORT` in `.env`.

```bash
# macOS/Linux
lsof -i :5000 && kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**CORS error**
Confirm `app.use(cors())` is set in `server.js` and the frontend is calling `http://localhost:5000`.

**Module not found**
Run `npm install` again from the affected directory (`frontend/` or `backend/`) and restart the dev server.

For a deeper walkthrough, see **SETUP_GUIDE.md**.

---

## ☁️ Deployment

### Backend

Deploy to **Heroku**, **Railway**, or **Render** — set `MONGODB_URI` and `JWT_SECRET` as environment variables on the platform, then deploy from your `main` branch.

### Frontend

```bash
npm run build          # creates an optimized dist/ folder
```

Deploy the `dist/` output to **Vercel**, **Netlify**, or **GitHub Pages**.

### Pre-Deployment Checklist

- [ ] Rotate `JWT_SECRET` to a strong production value
- [ ] Point `MONGODB_URI` to your production database
- [ ] Update frontend API URLs to the production backend
- [ ] Run and verify the production build
- [ ] Re-test all core flows (auth, booking, admin)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

Released under the **MIT License** — free for personal and commercial use.

---

<p align="center">Built with ❤️ — RentFlow Car Rental System</p>
