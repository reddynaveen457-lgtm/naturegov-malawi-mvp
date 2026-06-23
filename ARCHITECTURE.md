# Architecture

## System Overview

```
                    +-----------------+
                    |    Browser      |
                    |  (React SPA)    |
                    +--------+--------+
                             |
                        HTTPS/REST
                             |
              +--------------+--------------+
              |                             |
     +--------+--------+         +---------+---------+
     |  Vercel (CDN)   |         |  Render (Node.js) |
     |  Static Assets  |         |  Express API      |
     |  :443           |         |  :5000            |
     +--------+--------+         +---------+---------+
              |                             |
              |   VITE_API_URL proxy        |
              +-----------------------------+
                                            |
                                   +--------+--------+
                                   |  MongoDB Atlas   |
                                   |  (Cloud DB)      |
                                   +-----------------+
```

### Development Mode

```
Frontend (Vite :5173)  --proxy /api-->  Backend (Express :5000)  -->  MongoDB (localhost:27017)
```

Vite proxies `/api` and `/uploads` to the backend, so the frontend always calls relative paths.

---

## Project Structure

```
naturegov-malawi-mvp/
|-- backend/
|   |-- config/
|   |   +-- db.js                  # MongoDB connection (Mongoose)
|   |-- middleware/
|   |   +-- auth.js                # JWT verification + adminOnly guard
|   |-- models/
|   |   |-- User.js                # User schema (bcrypt passwords)
|   |   |-- WasteReport.js         # Waste report schema
|   |   |-- LandRecord.js          # Land record schema
|   |   +-- TourismBooking.js      # Tourism booking schema
|   |-- routes/
|   |   |-- auth.js                # Register, login, me
|   |   |-- waste.js               # CRUD + image upload (multer)
|   |   |-- agriculture.js         # Crop suggestions, weather, AI advice
|   |   |-- tourism.js             # Experiences (static), bookings (CRUD)
|   |   |-- land.js                # Land records CRUD
|   |   +-- dashboard.js           # Aggregated analytics
|   |-- uploads/                   # Uploaded images (gitignored)
|   |-- .env.example               # Environment variable template
|   |-- package.json
|   |-- seed.js                    # Demo data seeder
|   +-- server.js                  # Express app entry point
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   +-- Layout.jsx         # Sidebar + main content wrapper
|   |   |-- context/
|   |   |   +-- AuthContext.jsx     # JWT state, login/logout/register
|   |   |-- pages/
|   |   |   |-- Login.jsx          # Auth form
|   |   |   |-- Register.jsx       # Registration form
|   |   |   |-- Dashboard.jsx      # Summary cards, charts, recent reports
|   |   |   |-- WasteManagement.jsx # Submit/view waste reports
|   |   |   |-- Agriculture.jsx    # Seasonal crops, weather, AI advisor
|   |   |   |-- Tourism.jsx        # Browse experiences, booking modal
|   |   |   |-- LandRecords.jsx    # Table CRUD with search
|   |   |   +-- Environment.jsx    # Recharts analytics dashboard
|   |   |-- utils/
|   |   |   +-- api.js             # Axios client with auth interceptor
|   |   |-- App.jsx                # React Router with protected routes
|   |   |-- main.jsx               # Entry point
|   |   +-- index.css              # Tailwind directives
|   |-- index.html
|   |-- vite.config.js             # Vite + Tailwind + API proxy
|   +-- package.json
|
|-- DEPLOYMENT.md
|-- API.md
|-- ARCHITECTURE.md
|-- RELEASE_CHECKLIST.md
+-- README.md
```

---

## Data Models

### User

```
User {
  name:      String (required)
  email:     String (required, unique)
  password:  String (required, bcrypt hashed)
  role:      "user" | "admin" (default: "user")
  createdAt: Date
  updatedAt: Date
}
```

### WasteReport

```
WasteReport {
  user:        ObjectId -> User (required)
  location:    String (required)
  description: String (required)
  imageUrl:    String (default: "")
  status:      "pending" | "in_progress" | "resolved" (default: "pending")
  summary:     String (default: "")
  createdAt:   Date
  updatedAt:   Date
}
```

### LandRecord

```
LandRecord {
  ownerName:    String (required)
  location:     String (required)
  size:         String (required)
  description:  String (default: "")
  registeredBy: ObjectId -> User
  createdAt:    Date
  updatedAt:    Date
}
```

### TourismBooking

```
TourismBooking {
  user:           ObjectId -> User (required)
  experienceId:   String (required)
  experienceName: String (required)
  name:           String (required)
  email:          String (required)
  phone:          String (default: "")
  date:           Date (required)
  guests:         Number (default: 1)
  notes:          String (default: "")
  status:         "pending" | "confirmed" | "cancelled" (default: "pending")
  createdAt:      Date
  updatedAt:      Date
}
```

---

## Authentication Flow

```
1. User submits email + password
2. POST /api/auth/login
3. Server validates credentials (bcrypt.compare)
4. Server signs JWT { id: user._id } with JWT_SECRET (7-day expiry)
5. Client stores token in localStorage
6. AuthContext sets Authorization header via axios interceptor
7. Every API call includes: Authorization: Bearer <token>
8. auth middleware verifies token, populates req.user
9. adminOnly middleware checks req.user.role === "admin"
```

### Protected Routes (Frontend)

```jsx
<ProtectedRoute>   // Redirects to /login if no token
  <Layout>         // Sidebar + content wrapper
    <Dashboard />  // or any module page
  </Layout>
</ProtectedRoute>
```

---

## Module Architecture

### Waste Management

- Users submit reports with optional image upload
- Images stored via `multer` to `/uploads/` directory
- Admin can update report status through a 3-state workflow: `pending` -> `in_progress` -> `resolved`
- Regular users see only their own reports; admin sees all

### Agriculture

- Static data: crop suggestions per season (no DB)
- Mock weather API returns hardcoded Lilongwe data
- AI advisor: if `OPENAI_API_KEY` is set, calls OpenAI; otherwise returns contextual mock responses based on season

### Tourism

- Experiences are static data (6 entries) served from the route file
- Bookings are persisted in MongoDB
- Booking flow: browse -> click "Book Now" -> fill modal form -> submit

### Land Records

- Full CRUD with MongoDB persistence
- Client-side search filters table by owner name or location
- All authenticated users can create and view records

### Environment Dashboard

- Calls `GET /api/dashboard/stats` for aggregated data
- Renders 4 Recharts charts: 2 pie (status distributions) + 2 bar (monthly trends)
- Summary cards show total counts across all modules

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend Framework | React | 19.x |
| Build Tool | Vite | 8.x |
| CSS | Tailwind CSS | 4.x |
| Routing | React Router | 7.x |
| HTTP Client | Axios | 1.x |
| Charts | Recharts | 3.x |
| Icons | Lucide React | 1.x |
| Backend Framework | Express | 5.x |
| Database ODM | Mongoose | 9.x |
| Auth | JSON Web Tokens | 9.x |
| Password Hashing | bcryptjs | 3.x |
| File Upload | Multer | 2.x |
| Env Config | dotenv | 17.x |

---

## Security

- Passwords are hashed with bcrypt (10 salt rounds) before storage
- JWT tokens expire after 7 days
- File uploads restricted to images only (jpg/jpeg/png/gif/webp), max 5MB
- Admin-only routes protected by `adminOnly` middleware
- CORS enabled for all origins (restrict in production)
- No secrets stored in frontend code; API URL set via environment variable

---

## Scaling Considerations

| Area | Current (MVP) | Future |
|------|---------------|--------|
| Database | Single MongoDB instance | Replica set / sharding |
| File storage | Local disk (multer) | AWS S3 / Cloudinary |
| Auth | JWT in localStorage | HttpOnly cookies + refresh tokens |
| AI | Mock responses | OpenAI GPT-4 integration |
| Weather | Static mock data | OpenWeatherMap API |
| Search | Client-side filter | MongoDB text index / Elasticsearch |
| Caching | None | Redis for API responses |
| Monitoring | None | Sentry + PM2 / health checks |
