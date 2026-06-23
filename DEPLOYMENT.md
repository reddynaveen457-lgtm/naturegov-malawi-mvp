# Deployment Guide

## Architecture Overview

| Component | Service | URL Pattern |
|-----------|---------|-------------|
| Frontend | Vercel | `https://naturegov-malawi.vercel.app` |
| Backend API | Render | `https://naturegov-malawi-api.onrender.com` |
| Database | MongoDB Atlas | `mongodb+srv://...` |

---

## 1. MongoDB Atlas (Database)

### Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free M0 cluster
2. Create a database user with read/write permissions
3. Whitelist IP `0.0.0.0/0` (allow from anywhere) for cloud deployment
4. Get the connection string:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/naturegov?retryWrites=true&w=majority
   ```

### Seed Production Data

```bash
cd backend
MONGODB_URI="mongodb+srv://..." node seed.js
```

---

## 2. Backend on Render

### Prerequisites

- [Render account](https://render.com)
- GitHub repo connected to Render

### Steps

1. Go to [Render Dashboard](https://dashboard.render.com) > **New** > **Web Service**
2. Connect your GitHub repo `naturegov-malawi-mvp`
3. Configure:

| Setting | Value |
|---------|-------|
| **Name** | `naturegov-malawi-api` |
| **Region** | Oregon (US West) or closest |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |
| **Plan** | Free |

4. Add environment variables:

| Variable | Value |
|----------|-------|
| `PORT` | `5000` |
| `MONGODB_URI` | `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/naturegov` |
| `JWT_SECRET` | Generate: `openssl rand -hex 32` |
| `OPENAI_API_KEY` | *(optional)* Your OpenAI key, or leave blank for mock AI |
| `NODE_ENV` | `production` |

5. Click **Create Web Service**
6. Note the deployed URL (e.g., `https://naturegov-malawi-api.onrender.com`)

### Verify

```bash
curl https://naturegov-malawi-api.onrender.com/api/health
# {"status":"ok","name":"NatureGov Malawi API","version":"1.0.0"}
```

---

## 3. Frontend on Vercel

### Prerequisites

- [Vercel account](https://vercel.com)
- GitHub repo connected to Vercel

### Steps

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) > **Add New** > **Project**
2. Import `naturegov-malawi-mvp` from GitHub
3. Configure:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Vite |
| **Root Directory** | `frontend` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

4. Add environment variable:

| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://naturegov-malawi-api.onrender.com` |

5. Click **Deploy**

### SPA Routing

The `vercel.json` in the frontend directory handles client-side routing by rewriting all paths to `index.html`.

### Verify

Open `https://naturegov-malawi.vercel.app` and log in with demo credentials.

---

## 4. File Uploads in Production

The current implementation uses local disk storage via `multer`. For production:

### Option A: Keep Render Disk (Simple)

Render free tier has ephemeral storage. Files are lost on redeploy. Acceptable for MVP/demo.

### Option B: Cloud Storage (Recommended for production)

Migrate to AWS S3 or Cloudinary:

1. Install `@aws-sdk/client-s3` or `cloudinary`
2. Update `backend/routes/waste.js` multer config to upload to cloud
3. Store returned URL in `imageUrl` field

---

## 5. Custom Domain (Optional)

### Vercel (Frontend)

1. Go to Project Settings > Domains
2. Add your domain (e.g., `naturegov.mw`)
3. Update DNS: CNAME `@` to `cname.vercel-dns.com`

### Render (Backend)

1. Go to Service Settings > Custom Domains
2. Add your API domain (e.g., `api.naturegov.mw`)
3. Update DNS as instructed by Render

---

## 6. Continuous Deployment

Both Vercel and Render auto-deploy on push to `main`:

```
git push origin main
  --> Vercel rebuilds frontend automatically
  --> Render rebuilds backend automatically
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Backend `cors()` allows all origins by default. For production, restrict to your Vercel domain |
| MongoDB connection fails | Check Atlas IP whitelist includes `0.0.0.0/0` |
| Render cold starts | Free tier spins down after 15 min inactivity. First request takes ~30s |
| Vite build fails | Ensure `VITE_API_URL` is set in Vercel environment variables |
| JWT errors after deploy | Ensure `JWT_SECRET` matches between environments |
