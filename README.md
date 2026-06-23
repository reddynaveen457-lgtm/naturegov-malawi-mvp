# NatureGov Malawi - Digital Governance & Sustainability Platform

A full-stack MVP web application for Malawi's digital transformation in public services. Built with React, Express, and MongoDB.

## Features

- **Authentication** - Email/password login with Admin/User roles
- **Dashboard** - Summary cards and analytics overview
- **Waste Management** - Submit/track waste reports with image uploads
- **Agriculture Advisory** - Seasonal crop suggestions, weather info, AI advisor
- **Tourism & Bookings** - Browse experiences/hotels, submit booking requests
- **Land Records** - Add and view land ownership records in a searchable table
- **Environmental Dashboard** - Charts and analytics across all modules (Recharts)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite) + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Charts | Recharts |
| Auth | JWT + bcryptjs |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB 6+ running locally (default: `mongodb://localhost:27017`)

### 1. Backend

```bash
cd backend
cp .env.example .env   # Edit .env if needed
npm install
node seed.js           # Seed sample data
node server.js         # Starts on port 5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev            # Starts on port 5173
```

### 3. Open the app

Visit `http://localhost:5173` and login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@naturegov.mw | admin123 |
| User | john@naturegov.mw | user123 |

## Environment Variables

Create `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/naturegov
JWT_SECRET=your_jwt_secret_here
OPENAI_API_KEY=your_openai_api_key_here
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (auth required) |

### Waste Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/waste` | Submit waste report (multipart, auth) |
| GET | `/api/waste` | List reports (admin sees all, user sees own) |
| PATCH | `/api/waste/:id/status` | Update report status (admin only) |

### Agriculture
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/agriculture/suggestions?season=rainy` | Seasonal crop suggestions |
| GET | `/api/agriculture/weather` | Weather info (mock) |
| POST | `/api/agriculture/ai-advice` | AI agriculture advice (mock) |

### Tourism
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tourism/experiences` | List hotels & experiences |
| POST | `/api/tourism/bookings` | Create booking (auth) |
| GET | `/api/tourism/bookings` | List bookings (auth) |

### Land Records
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/land` | Add land record (auth) |
| GET | `/api/land` | List all records (auth) |
| GET | `/api/land/:id` | Get single record (auth) |
| PUT | `/api/land/:id` | Update record (auth) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Aggregated analytics (auth) |
| GET | `/api/health` | Health check |

## Project Structure

```
naturegov-malawi/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── WasteReport.js
│   │   ├── LandRecord.js
│   │   └── TourismBooking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── waste.js
│   │   ├── agriculture.js
│   │   ├── tourism.js
│   │   ├── land.js
│   │   └── dashboard.js
│   ├── seed.js
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/Layout.jsx
│       ├── context/AuthContext.jsx
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── WasteManagement.jsx
│       │   ├── Agriculture.jsx
│       │   ├── Tourism.jsx
│       │   ├── LandRecords.jsx
│       │   └── Environment.jsx
│       └── utils/api.js
└── README.md
```

## Database Models

### User
- `name`, `email`, `password` (hashed), `role` (user/admin)

### WasteReport
- `user` (ref), `location`, `description`, `imageUrl`, `status` (pending/in_progress/resolved), `summary`

### LandRecord
- `ownerName`, `location`, `size`, `description`, `registeredBy` (ref)

### TourismBooking
- `user` (ref), `experienceId`, `experienceName`, `name`, `email`, `phone`, `date`, `guests`, `notes`, `status`
