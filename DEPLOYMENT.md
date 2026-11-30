# 🚀 CITYMART — Vercel Deployment Guide

This repository (`https://github.com/manjituidesigner/citymart.git`) is organized as a monorepo containing:
- **Frontend**: `frontend/` (Expo React Native Web)
- **Backend**: `backend/` (NestJS + Prisma + Neon PostgreSQL Serverless)

---

## 1. Backend Deployment on Vercel

### Step 1: Create Backend Project on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `manjituidesigner/citymart`.
2. Name the project: `citymart-backend`.
3. Set **Root Directory** to: `backend`.
4. Framework Preset: Leave as **Other**.
5. Build and Output Settings:
   - Build Command: `npm run vercel-build` (or leave default, defined in `vercel.json`)
   - Output Directory: (leave default)
6. Add **Environment Variables**:
   - `DATABASE_URL`: Your Neon PostgreSQL pooled connection string:
     `postgresql://<user>:<password>@<neon-host>/<dbname>?sslmode=require&pgbouncer=true`
   - `DIRECT_URL`: Your Neon PostgreSQL direct connection string:
     `postgresql://<user>:<password>@<neon-host>/<dbname>?sslmode=require`
   - `NODE_ENV`: `production`
7. Click **Deploy**.

### Step 2: Note the Backend URL
Once deployed, Vercel will give you a domain like:
`https://citymart-backend.vercel.app`

Test it: `https://citymart-backend.vercel.app/api/v1/locations/cities/popular`

---

## 2. Frontend Deployment on Vercel

### Step 1: Create Frontend Project on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `manjituidesigner/citymart` again.
2. Name the project: `citymart-web` (or `citymart`).
3. Set **Root Directory** to: `frontend`.
4. Framework Preset: Leave as **Other**.
5. Add **Environment Variable**:
   - `EXPO_PUBLIC_API_URL`: Your deployed backend API URL:
     `https://citymart-backend.vercel.app/api/v1`
6. Click **Deploy**.

---

## 3. Database Migration & Seeding (One-time)

From your local machine or terminal:
```bash
cd backend
# Set DATABASE_URL and DIRECT_URL in backend/.env
npx prisma migrate deploy
npm run prisma:seed
```
