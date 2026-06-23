# API Reference

**Base URL:** `http://localhost:5000/api` (dev) or `https://naturegov-malawi-api.onrender.com/api` (production)

## Authentication

All endpoints except `POST /auth/register`, `POST /auth/login`, and `GET /health` require a JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

Tokens are issued on login/register and expire after 7 days.

---

## Health Check

### `GET /health`

No auth required.

**Response:**
```json
{
  "status": "ok",
  "name": "NatureGov Malawi API",
  "version": "1.0.0"
}
```

---

## Auth

### `POST /auth/register`

Create a new user account.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"          // optional, defaults to "user"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGci...",
  "user": {
    "id": "665...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Errors:**
- `400` — User already exists

---

### `POST /auth/login`

Authenticate and receive a JWT token.

**Body:**
```json
{
  "email": "admin@naturegov.mw",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGci...",
  "user": {
    "id": "665...",
    "name": "Admin User",
    "email": "admin@naturegov.mw",
    "role": "admin"
  }
}
```

**Errors:**
- `400` — Invalid credentials

---

### `GET /auth/me`

Get current authenticated user.

**Response (200):**
```json
{
  "user": {
    "_id": "665...",
    "name": "Admin User",
    "email": "admin@naturegov.mw",
    "role": "admin"
  }
}
```

---

## Waste Management

### `POST /waste`

Submit a waste report. Supports multipart/form-data for image upload.

**Body (form-data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `location` | string | Yes | Location of waste issue |
| `description` | string | Yes | Description of the problem |
| `image` | file | No | Image file (jpg/jpeg/png/gif/webp, max 5MB) |

**Response (201):**
```json
{
  "_id": "665...",
  "user": "665...",
  "location": "Area 25, Lilongwe",
  "description": "Illegal dumping site",
  "imageUrl": "/uploads/1719...-photo.jpg",
  "status": "pending",
  "summary": "",
  "createdAt": "2026-06-22T...",
  "updatedAt": "2026-06-22T..."
}
```

---

### `GET /waste`

List waste reports. Admin sees all reports; regular users see only their own.

**Response (200):** Array of waste report objects with populated `user` (name, email).

---

### `PATCH /waste/:id/status`

Update report status. **Admin only.**

**Body:**
```json
{
  "status": "resolved"    // "pending" | "in_progress" | "resolved"
}
```

**Response (200):** Updated waste report object.

**Errors:**
- `403` — Admin access required
- `404` — Report not found

---

## Agriculture

### `GET /agriculture/suggestions`

Get crop suggestions by season.

**Query params:**

| Param | Type | Required | Values |
|-------|------|----------|--------|
| `season` | string | No | `dry-hot`, `rainy`, `dry-cool` |

**Response (200):** Without `season` param, returns all seasons. With `season`:
```json
{
  "season": "Rainy Season (December - March)",
  "crops": [
    {
      "name": "Maize",
      "description": "Staple food crop, most widely grown",
      "plantingTip": "Plant within 2 weeks of first effective rains"
    }
  ],
  "weather": {
    "temp": "22-30C",
    "humidity": "70-85%",
    "rainfall": "150-250mm/month"
  }
}
```

---

### `GET /agriculture/weather`

Get mock weather data for Lilongwe.

**Response (200):**
```json
{
  "location": "Lilongwe, Malawi",
  "current": {
    "temp": "26C",
    "humidity": "65%",
    "condition": "Partly Cloudy",
    "wind": "12 km/h NE"
  },
  "forecast": [
    { "day": "Today", "high": "28C", "low": "18C", "condition": "Partly Cloudy" },
    { "day": "Tomorrow", "high": "30C", "low": "19C", "condition": "Sunny" }
  ]
}
```

---

### `POST /agriculture/ai-advice`

Get AI-powered agricultural advice. Uses mock responses when OpenAI key is not configured.

**Body:**
```json
{
  "season": "rainy",
  "query": "best fertilizer for maize"
}
```

**Response (200):**
```json
{
  "advice": "During the rainy season, prioritize maize and legume intercropping...",
  "source": "mock",
  "season": "rainy"
}
```

---

## Tourism

### `GET /tourism/experiences`

List tourism experiences (hotels and activities).

**Query params:**

| Param | Type | Required | Values |
|-------|------|----------|--------|
| `type` | string | No | `hotel`, `experience` |

**Response (200):**
```json
[
  {
    "id": "exp-1",
    "name": "Lake Malawi Beach Resort",
    "type": "hotel",
    "location": "Mangochi",
    "price": 120,
    "rating": 4.5,
    "description": "Beautiful lakeside resort...",
    "image": "https://images.unsplash.com/..."
  }
]
```

---

### `POST /tourism/bookings`

Create a tourism booking.

**Body:**
```json
{
  "experienceId": "exp-1",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "0999123456",
  "date": "2026-08-01",
  "guests": 2,
  "notes": "Anniversary trip"
}
```

**Response (201):**
```json
{
  "_id": "665...",
  "user": "665...",
  "experienceId": "exp-1",
  "experienceName": "Lake Malawi Beach Resort",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "0999123456",
  "date": "2026-08-01T00:00:00.000Z",
  "guests": 2,
  "notes": "Anniversary trip",
  "status": "pending",
  "createdAt": "2026-06-22T..."
}
```

**Errors:**
- `404` — Experience not found

---

### `GET /tourism/bookings`

List bookings. Admin sees all; regular users see only their own.

**Response (200):** Array of booking objects with populated `user` (name, email).

---

## Land Records

### `POST /land`

Create a land record.

**Body:**
```json
{
  "ownerName": "James Phiri",
  "location": "Lilongwe District, Area 43",
  "size": "2.5 hectares",
  "description": "Agricultural land with maize cultivation"
}
```

**Response (201):**
```json
{
  "_id": "665...",
  "ownerName": "James Phiri",
  "location": "Lilongwe District, Area 43",
  "size": "2.5 hectares",
  "description": "Agricultural land with maize cultivation",
  "registeredBy": "665...",
  "createdAt": "2026-06-22T..."
}
```

---

### `GET /land`

List all land records.

**Response (200):** Array of land record objects with populated `registeredBy` (name, email), sorted newest first.

---

### `GET /land/:id`

Get a single land record by ID.

**Errors:**
- `404` — Record not found

---

### `PUT /land/:id`

Update a land record.

**Body:** Any subset of `ownerName`, `location`, `size`, `description`.

**Response (200):** Updated land record object.

---

## Dashboard

### `GET /dashboard/stats`

Get aggregated analytics across all modules.

**Response (200):**
```json
{
  "totals": {
    "wasteReports": 5,
    "landRecords": 5,
    "tourismBookings": 3,
    "users": 2
  },
  "wasteByStatus": [
    { "_id": "pending", "count": 3 },
    { "_id": "resolved", "count": 1 },
    { "_id": "in_progress", "count": 1 }
  ],
  "bookingsByStatus": [
    { "_id": "confirmed", "count": 2 },
    { "_id": "pending", "count": 1 }
  ],
  "recentWaste": [ /* 5 most recent waste reports */ ],
  "monthlyWaste": [
    { "_id": 6, "count": 5 }
  ],
  "monthlyBookings": [
    { "_id": 6, "count": 3 }
  ]
}
```

---

## Error Format

All errors follow this structure:

```json
{
  "message": "Description of the error"
}
```

Common HTTP status codes:
- `400` — Bad request / validation error
- `401` — Unauthorized (missing or invalid token)
- `403` — Forbidden (insufficient role)
- `404` — Resource not found
- `500` — Internal server error
