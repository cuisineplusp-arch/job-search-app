# 📚 Ressources & Templates de Démarrage

## 🚀 Quick Links

### Setup Infrastructure (5 min chacun)
1. **GitHub Repo** : https://github.com/new
2. **Supabase** : https://supabase.com (sign up gratuit)
3. **Vercel** : https://vercel.com (connecter GitHub)
4. **Railway** : https://railway.app (backend hosting)

### Docs Essentielles
- **React** : https://react.dev/learn
- **Express.js** : https://expressjs.com
- **Tailwind CSS** : https://tailwindcss.com/docs
- **Supabase** : https://supabase.com/docs
- **TanStack Query** : https://tanstack.com/query/latest

---

## 💻 Code Templates à Copier-Coller

### 1️⃣ Backend Express.js Setup

**`backend/server.js`**
```javascript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase Client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running ✅' });
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  
  const { data, error } = await supabase.auth.signUpWithPassword({
    email,
    password,
  });
  
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) return res.status(401).json({ error: error.message });
  res.json(data);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

**`backend/.env.example`**
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=xxxxxx
DATABASE_URL=postgres://user:password@host/db
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
PORT=3001
SENDGRID_API_KEY=xxxxx
```

**`backend/package.json`**
```json
{
  "name": "job-search-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "@supabase/supabase-js": "^2.38.0",
    "dotenv": "^16.3.1",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.1.2",
    "@sendgrid/mail": "^7.7.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.7.0"
  }
}
```

---

### 2️⃣ Frontend React Setup

**`frontend/src/App.jsx`**
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createContext, useContext, useState } from 'react';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Search from './pages/Search';
import JobDetail from './pages/JobDetail';
import Applications from './pages/Applications';

// Context
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/applications" element={<Applications />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

export default App;
```

**`frontend/src/services/api.js`**
```javascript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = {
  // Auth
  register: (email, password) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  login: (email, password) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  // Jobs
  getJobs: (search = '', filters = {}) => {
    const params = new URLSearchParams({ search, ...filters });
    return fetch(`${API_BASE}/jobs?${params}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    }).then(r => r.json());
  },

  getJob: (id) =>
    fetch(`${API_BASE}/jobs/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    }).then(r => r.json()),

  // Applications
  applyJob: (jobId) =>
    fetch(`${API_BASE}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ job_id: jobId }),
    }).then(r => r.json()),

  getApplications: () =>
    fetch(`${API_BASE}/applications`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    }).then(r => r.json()),
};

export default api;
```

**`frontend/.env.example`**
```
VITE_API_URL=http://localhost:3001/api
```

**`frontend/package.json`**
```json
{
  "name": "job-search-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.18.0",
    "zustand": "^4.4.5",
    "@tanstack/react-query": "^5.18.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.6",
    "autoprefixer": "^10.4.16"
  }
}
```

---

### 3️⃣ Tailwind CSS Setup

**`frontend/tailwind.config.js`**
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#1F2937',
      },
    },
  },
  plugins: [],
}
```

**`frontend/src/index.css`**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  @apply box-border;
}

body {
  @apply bg-gray-50 text-gray-900;
}
```

---

### 4️⃣ React Component Examples

**`frontend/src/components/JobCard.jsx`**
```jsx
export default function JobCard({ job, onApply, onSave }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold">{job.title}</h3>
        <button
          onClick={() => onSave(job.id)}
          className="text-2xl cursor-pointer"
        >
          ❤️
        </button>
      </div>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-gray-500 text-sm">{job.location}</p>
      {job.salary && <p className="text-green-600 font-semibold">{job.salary}</p>}
      <p className="mt-4 text-gray-700 line-clamp-2">{job.description}</p>
      <button
        onClick={() => onApply(job.id)}
        className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
      >
        Apply Now
      </button>
    </div>
  );
}
```

**`frontend/src/components/SearchBar.jsx`**
```jsx
import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search jobs (title, company, location)..."
          className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
        >
          Search
        </button>
      </div>
    </form>
  );
}
```

---

### 5️⃣ Supabase Database Schema

**SQL à exécuter dans Supabase SQL Editor** :

```sql
-- Users (utilise auth.users de Supabase)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email TEXT UNIQUE,
  full_name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Jobs
CREATE TABLE public.jobs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  description TEXT,
  location TEXT,
  salary_range TEXT,
  job_type TEXT, -- CDI, CDD, Freelance
  sector TEXT,
  url TEXT UNIQUE,
  source TEXT, -- indeed, linkedin, etc.
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Applications
CREATE TABLE public.applications (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id INT REFERENCES public.jobs(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'pending', -- pending, accepted, rejected
  applied_at TIMESTAMP DEFAULT NOW(),
  notes TEXT,
  UNIQUE(user_id, job_id)
);

-- Saved Jobs
CREATE TABLE public.saved_jobs (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id INT REFERENCES public.jobs(id) ON DELETE CASCADE,
  saved_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, job_id)
);

-- Indexes
CREATE INDEX idx_jobs_sector ON jobs(sector);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_created ON jobs(created_at DESC);
CREATE INDEX idx_applications_user ON applications(user_id);
CREATE INDEX idx_saved_jobs_user ON saved_jobs(user_id);
```

---

## 📋 Checklist Prérequis

### Dev Environment
- [ ] VS Code installé
- [ ] Node.js 18+ ou Python 3.11+ installé
- [ ] Git installé
- [ ] GitHub account créé
- [ ] Supabase account créé
- [ ] Vercel account créé
- [ ] Railway/Render account créé

### Accounts & Services
- [ ] GitHub repo créé
- [ ] Supabase project créé
- [ ] Vercel linked au GitHub
- [ ] Railway/Render projet créé
- [ ] SendGrid account (email)

### Initial Setup Commands

```bash
# Frontend
npm create vite@latest frontend -- --template react
cd frontend
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom zustand @tanstack/react-query
npm run dev

# Backend
mkdir backend && cd backend
npm init -y
npm install express cors @supabase/supabase-js dotenv bcrypt jsonwebtoken
npm install -D nodemon
npm start
```

---

## 🎨 Design Resources

### UI Component Libraries
- **ShadcN/UI** : https://ui.shadcn.com (copier-coller components)
- **Tailwind UI** : https://tailwindui.com (templates)
- **Headless UI** : https://headlessui.com (unstyled components)

### Icons
- **Feather Icons** : https://feathericons.com
- **Lucide** : https://lucide.dev

### Colors & Palettes
- **Tailwind Colors** : https://tailwindcss.com/docs/customizing-colors
- **Coolors** : https://coolors.co

### Fonts
- **Google Fonts** : https://fonts.google.com

---

## 🧪 Testing Resources

### Frontend Testing
- **Jest** : https://jestjs.io
- **React Testing Library** : https://testing-library.com
- **Vitest** : https://vitest.dev

### Backend Testing
- **Supertest** : https://github.com/visionmedia/supertest
- **Jest** : https://jestjs.io

### Tools
- **Postman** : https://www.postman.com/downloads/
- **Thunder Client** : VS Code extension

---

## 📖 Learning Resources

### React
- React Official Docs : https://react.dev
- React Router : https://reactrouter.com
- Zustand Docs : https://github.com/pmndrs/zustand

### Backend
- Express Docs : https://expressjs.com
- Supabase Docs : https://supabase.com/docs

### Databases
- PostgreSQL Docs : https://www.postgresql.org/docs/
- SQL Tutorial : https://www.w3schools.com/sql/

### Deployment
- Vercel Docs : https://vercel.com/docs
- Railway Docs : https://docs.railway.app

---

## 🐛 Troubleshooting Quick Fixes

### CORS Error
```javascript
// backend/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### JWT Not Working
- Check token is in localStorage
- Verify `Authorization: Bearer <token>` header
- Ensure JWT_SECRET matches

### Database Connection Failed
- Verify SUPABASE_URL and SUPABASE_KEY
- Check Supabase project is active
- Test connection in Supabase SQL editor

### Vercel Deploy Not Working
- Check environment variables in Vercel dashboard
- Verify build command: `npm run build`
- Check output directory: `dist`

---

## 📝 Git Commit Message Template

```
<type>: <subject>

<body>

<footer>
```

Types : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example:
```
feat: add job search with filters

- Implement search bar component
- Add filter panel for sector/location
- Connect to backend API

Fixes #42
```

---

## 🚀 Deployment Checklist

### Before Deploying
- [ ] All tests pass
- [ ] No console errors
- [ ] No hardcoded secrets
- [ ] Environment variables set
- [ ] Database backups enabled
- [ ] Sentry monitoring enabled

### Deployment Commands
```bash
# Frontend (Vercel auto-deploys on push to main)
git push origin main

# Backend (Railway/Render auto-deploy on push)
git push origin main

# Verify live
curl https://your-backend.railway.app/api/health
```

---

**Last Updated** : 6 mai 2026  
**Status** : ✅ Ready to Use
