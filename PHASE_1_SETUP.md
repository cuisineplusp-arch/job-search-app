# Phase 1 Setup Guide - Interactive Steps

## Current Status ✅

- [x] Git initialized on `main` branch
- [x] `dev` branch created
- [x] Project scaffolding ready (backend + frontend folders)
- [ ] Node.js + npm installed
- [ ] Backend dependencies installed  
- [ ] Frontend dependencies installed
- [ ] Supabase configured
- [ ] Environment variables setup
- [ ] Local testing complete
- [ ] Deployed to Vercel + Railway

---

## Step 1: Install Node.js (5-10 min)

**Only do this if you haven't installed Node.js yet.**

### Option A: Using Installer (Easiest)
1. Go to https://nodejs.org/
2. Download **LTS version** (Long Term Support) - recommended
3. Run the installer
4. Follow all prompts (click "Next" through all screens)
5. Accept default options
6. Restart your computer after installation

### Option B: Using Windows Package Manager (if available)
```powershell
winget install OpenJS.NodeJS.LTS
```

### Verify Installation
After installation, open a **NEW Terminal** and run:
```powershell
node --version
npm --version
```

Both commands should print version numbers (e.g., `v20.x.x`).

---

## Step 2: Install Backend Dependencies (5 min)

Open terminal in VS Code and navigate to the backend folder:

```powershell
cd backend
npm install
```

**Wait for it to complete** - you'll see a message like `added XXX packages in XXs`.

**Output files created**: `node_modules/` folder and `package-lock.json` file.

---

## Step 3: Install Frontend Dependencies (5 min)

From the project root folder:

```powershell
cd frontend
npm install
```

**Wait for completion** - similar output as backend.

---

## Step 4: Setup Supabase (10 min) ⭐ **IMPORTANT**

### Create Supabase Account
1. Go to https://supabase.com/auth/sign-up
2. Click **"Sign up with GitHub"** (fastest)
3. Authorize Supabase to access your GitHub account
4. Verify your email

### Create a Project
1. Click **"New project"**
2. Fill in:
   - **Name**: `job-search-app`
   - **Database password**: Create a strong password (save it!)
   - **Region**: Choose closest to you (e.g., `us-east-1`)
3. Click **"Create new project"**
4. ⏳ **Wait 1-2 minutes** while Supabase provisions the database

### Create Database Tables
1. In Supabase dashboard, click **SQL Editor** (left sidebar)
2. Create a new query
3. Copy-paste the entire SQL schema from [schema.sql](./backend/schema.sql)
4. Click **Run** button
5. ✅ Tables created! You should see:
   - `users`
   - `profiles`
   - `experience`
   - `education`
   - `skills`
   - `job_preferences`
   - `jobs`
   - `applications`
   - `saved_jobs`

---

## Step 5: Get Supabase Credentials

1. In Supabase, go to **Project Settings** (⚙️ icon in bottom left)
2. Click **API** tab
3. Copy these values:
   - **Project URL** (starts with `https://`)
   - **Service Role Secret** (NOT the "public" key!)

### Create `.env` File in Backend
In `backend/` folder, create a file named `.env` (note: no extension):

```
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-service-role-secret-key-here
NODE_ENV=development
PORT=3001
```

⚠️ **Replace the values** with your actual Supabase credentials!

### Create `.env` File in Frontend
In `frontend/` folder, create a file named `.env`:

```
VITE_API_URL=http://localhost:3001
```

---

## Step 6: Test Backend Locally (5 min)

From `backend/` folder:

```powershell
npm run dev
```

**Expected output**:
```
Server running on http://localhost:3001
✅ Supabase connected
```

Keep this terminal open!

---

## Step 7: Test Frontend Locally (5 min)

Open a **NEW terminal** (don't close backend terminal) and navigate to `frontend/`:

```powershell
npm run dev
```

**Expected output**:
```
VITE v4.x.x ready in xxx ms

➜  Local:   http://localhost:5173/
```

**Check your browser**: Open http://localhost:5173 and you should see the job search app home page! 🎉

---

## Step 8: Deploy Backend to Railway (10 min)

### Create Railway Account
1. Go to https://railway.app
2. Click **"Start Project"**
3. Sign up with GitHub
4. Authorize Railway

### Deploy Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose **job-search-app** repository
4. Select **Node.js Service** type
5. Railway auto-deploys! (watch the build logs)

### Configure Environment Variables
1. In Railway dashboard, click your project
2. Select the **Backend** service
3. Go to **Variables** tab
4. Add:
   ```
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your-service-role-secret-key
   NODE_ENV=production
   ```
5. Click **Save** and Railway will redeploy

### Get Your Backend URL
After deployment:
1. Click **Deployments** tab
2. Find the URL (looks like `https://job-search-app-prod-xxxxx.railway.app`)
3. Save this URL! You'll need it for frontend

---

## Step 9: Deploy Frontend to Vercel (10 min)

### Create Vercel Account
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Sign up with GitHub"**
4. Authorize Vercel

### Deploy Project
1. After signing in, click **"Add New"** → **"Project"**
2. Select your **job-search-app** repository
3. Vercel auto-detects React project ✅
4. Click **"Deploy"**
5. ⏳ Wait for deployment to complete

### Configure Environment Variables
1. During or after deployment, go to **Settings** → **Environment Variables**
2. Add:
   ```
   VITE_API_URL=https://your-railway-backend-url.railway.app
   ```
   (Replace with your actual Railway URL from Step 8)
3. Redeploy from the **Deployments** tab

### Your Live App
- **Frontend**: `https://job-search-app.vercel.app` (or your custom domain)
- **Backend API**: Your Railway URL
- Both are now LIVE! 🌍

---

## 📋 Checklist - Phase 1 Complete ✅

When all of this is done, you should have:

- [ ] Node.js installed and verified
- [ ] Backend dependencies installed (`node_modules/` exists in `backend/`)
- [ ] Frontend dependencies installed (`node_modules/` exists in `frontend/`)
- [ ] Supabase project created with all tables
- [ ] `.env` files created in both backend and frontend
- [ ] Backend running locally on `http://localhost:3001` ✅
- [ ] Frontend running locally on `http://localhost:5173` ✅
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Both live apps tested and working ✅

**🎉 Phase 1 COMPLETE! Ready for Phase 2 (Week 2): Backend API Core Development**

---

## 🆘 Troubleshooting

### `npm: command not found`
- Node.js isn't installed properly
- Solution: Restart computer after installation, or reinstall Node.js

### Cannot connect to Supabase
- Check `.env` file has correct URL and KEY
- Verify Supabase project is actually created (should see tables in SQL Editor)
- Check your internet connection

### Port 3001 or 5173 already in use
- Another app is using that port
- Solution: Close other terminals/apps, or change PORT in `.env`

### Deploy fails on Railway/Vercel
- Check environment variables are set correctly
- Check `.env` files are NOT committed to git
- Check package.json has all dependencies listed

---

## Next Steps After Phase 1 ✅

Once Phase 1 is complete:
1. Read [PLAN_ACTION.md](./PLAN_ACTION.md) - Week 2 section
2. Start building Authentication API endpoints
3. Create user profile forms
4. Implement job search/filter logic

---

**Questions?** Review [JOUR_1_QUICK_START.md](./JOUR_1_QUICK_START.md) and [README.md](./README.md) for additional context.
