# Release Checklist

## Pre-Deployment

- [ ] All code merged to `main` branch
- [ ] `.env.example` contains all required variables
- [ ] No secrets committed to repository (check `.env` is gitignored)
- [ ] `npm install` succeeds in both `backend/` and `frontend/`
- [ ] `npm run build` succeeds in `frontend/`
- [ ] Backend starts without errors: `node backend/server.js`
- [ ] Seed data loads successfully: `node backend/seed.js`

## Environment Variables

### Backend (Render)

| Variable | Set? | Notes |
|----------|------|-------|
| `PORT` | [ ] | `5000` (Render may override) |
| `MONGODB_URI` | [ ] | MongoDB Atlas connection string |
| `JWT_SECRET` | [ ] | `openssl rand -hex 32` |
| `NODE_ENV` | [ ] | `production` |
| `FRONTEND_URL` | [ ] | Vercel deployment URL (for CORS) |
| `OPENAI_API_KEY` | [ ] | Optional — mock AI works without it |

### Frontend (Vercel)

| Variable | Set? | Notes |
|----------|------|-------|
| `VITE_API_URL` | [ ] | Render deployment URL (e.g., `https://naturegov-malawi-api.onrender.com`) |

## Database

- [ ] MongoDB Atlas cluster created (M0 free tier)
- [ ] Database user created with read/write permissions
- [ ] Network access: IP `0.0.0.0/0` whitelisted
- [ ] Connection string tested: `mongosh "mongodb+srv://..."`
- [ ] Seed data loaded in production: `MONGODB_URI="..." node backend/seed.js`

## Backend Deployment (Render)

- [ ] Render Web Service created
- [ ] Root directory set to `backend`
- [ ] Build command: `npm install`
- [ ] Start command: `node server.js`
- [ ] All environment variables configured
- [ ] Health check passes: `curl https://<render-url>/api/health`
- [ ] Auth endpoints work: login returns JWT token
- [ ] API returns seed data (waste reports, land records, etc.)

## Frontend Deployment (Vercel)

- [ ] Vercel project created
- [ ] Root directory set to `frontend`
- [ ] Framework preset: Vite
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] `VITE_API_URL` environment variable set
- [ ] `vercel.json` rewrites configured for SPA routing
- [ ] Deployment accessible at Vercel URL
- [ ] Login page loads correctly
- [ ] API calls reach backend (no CORS errors)

## Functional Verification (Post-Deploy)

- [ ] Login with `admin@naturegov.mw` / `admin123`
- [ ] Dashboard shows summary cards with correct counts
- [ ] Waste Management: submit a report, verify it appears in the list
- [ ] Agriculture: switch seasons, verify crop cards update
- [ ] Tourism: browse experiences, complete a booking
- [ ] Land Records: add a record, verify search works
- [ ] Environment: charts render with data
- [ ] Logout and verify redirect to login page

## Security

- [ ] `JWT_SECRET` is a strong random value (not the example placeholder)
- [ ] `FRONTEND_URL` set to restrict CORS to your Vercel domain
- [ ] MongoDB Atlas user has minimal permissions (readWrite on `naturegov` DB only)
- [ ] No `.env` file in the repository (only `.env.example`)
- [ ] HTTPS enforced on both Vercel and Render (automatic)

## Optional Enhancements

- [ ] Custom domain configured on Vercel
- [ ] Custom domain configured on Render
- [ ] OpenAI API key added for real AI responses
- [ ] File uploads migrated to cloud storage (S3/Cloudinary)
- [ ] Error monitoring (Sentry) configured
- [ ] Analytics (Google Analytics / Plausible) added
