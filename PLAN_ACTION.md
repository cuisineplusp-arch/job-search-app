# 🚀 Plan d'Action - MVP 4-8 semaines (Solo Dev)

## Overview

**Projet** : Plateforme de recherche d'emplois INTERNATIONAL  
**Durée** : 4-8 semaines  
**Stack** : React + Node.js/FastAPI + PostgreSQL + Supabase  
**Hosting** : Vercel + Railway/Render (gratuit)  

---

## 📅 Chronologie détaillée

### SEMAINE 1️⃣ : SETUP & INFRASTRUCTURE ⚙️

#### Jour 1-2 : GitHub & Local Setup
- [ ] Créer repo GitHub : `job-search-app`
- [ ] Branches : `main`, `dev`, `feature/*`
- [ ] Clone local + install Node/Python
- [ ] `.gitignore`, `README.md` initial

#### Jour 3 : Supabase Setup
- [ ] Créer compte Supabase (gratuit)
- [ ] Créer projet PostgreSQL
- [ ] Tables initiales :
  ```sql
  users (id, email, password_hash, created_at, updated_at)
  jobs (id, title, company, description, location, salary, url, source, created_at)
  applications (id, user_id, job_id, status, applied_at, notes)
  saved_jobs (id, user_id, job_id, saved_at)
  ```
- [ ] Enable Auth (email/password)
- [ ] Export connection string

#### Jour 4 : Backend Scaffold
- [ ] Init Express.js ou FastAPI
- [ ] Structure :
  ```
  backend/
    ├── src/
    │   ├── routes/
    │   ├── models/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── services/
    │   └── config/
    ├── .env.example
    ├── package.json
    └── server.js
  ```
- [ ] Install dépendances core
- [ ] `.env` avec Supabase URL + API Key

#### Jour 5 : Frontend Scaffold
- [ ] Create React App ou Vite
- [ ] Tailwind CSS setup
- [ ] Zustand ou Context API
- [ ] Structure :
  ```
  frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── services/ (API calls)
    │   ├── store/ (state)
    │   ├── App.jsx
    │   └── index.css
    └── package.json
  ```
- [ ] ShadcN/UI components (copier-coller)

#### Jour 6-7 : Vercel & Railway Deploy
- [ ] Link frontend repo → Vercel (auto-deploy)
- [ ] Link backend repo → Railway (ou Render)
- [ ] Setup environment variables
- [ ] Test: Frontend et Backend live ✅

**Livrables semaine 1** :
- ✅ GitHub repo opérationnel
- ✅ Supabase DB ready
- ✅ Backend scaffold deployed
- ✅ Frontend scaffold deployed

---

### SEMAINE 2️⃣ : BACKEND API CORE 🔧

#### Jour 1-2 : Auth Endpoints
- [ ] POST `/api/auth/register`
- [ ] POST `/api/auth/login`
- [ ] POST `/api/auth/logout`
- [ ] GET `/api/auth/me` (protected)
- [ ] JWT middleware setup
- [ ] Password hashing (bcrypt)
- [ ] Tests Postman ✅

#### Jour 3 : Profile & Database Tables
- [ ] Create tables: profiles, experience, education, skills, job_preferences
- [ ] GET/POST/PUT `/api/users/profile`
- [ ] GET/POST/PUT/DELETE `/api/users/experience`
- [ ] GET/POST/PUT/DELETE `/api/users/education`
- [ ] GET/POST/DELETE `/api/users/skills`
- [ ] GET/PUT `/api/users/preferences`

#### Jour 4 : CV Upload & Skills
- [ ] POST `/api/users/profile/cv` (file upload via Supabase Storage)
- [ ] DELETE `/api/users/profile/cv`
- [ ] GET `/api/skills/autocomplete?q=react` (skills search)
- [ ] Seed 500+ popular skills in DB

#### Jour 5 : Job Model & Endpoints
- [ ] GET `/api/jobs` (liste avec pagination)
- [ ] GET `/api/jobs/:id` (détail)
- [ ] GET `/api/jobs?search=...&sector=...` (filtres)
- [ ] Database seeding (100 jobs test)

#### Jour 6 : Matching Algorithm & Recommendations
- [ ] POST `/api/users/preferences` (set preferences)
- [ ] GET `/api/jobs/recommended` (smart matching - sorted by match score)
- [ ] GET `/api/jobs/:id/match` (single job match score)
- [ ] Implement scoring: skills (30%), sector (25%), exp (20%), salary (15%), location (10%)

#### Jour 7 : Applications & Error Handling
- [ ] POST `/api/applications` (créer candidature)
- [ ] GET `/api/applications` (mes candidatures)
- [ ] PUT `/api/applications/:id/status` (update status)
- [ ] DELETE `/api/applications/:id`
- [ ] Input validation (Joi ou Zod)
- [ ] Error middleware + logging
- [ ] Full test suite (Postman collection)

**Livrables semaine 2** :
- ✅ API Auth complète
- ✅ Profile CRUD + CV upload
- ✅ Matching algorithm fonctionnel
- ✅ Recommended jobs API
- ✅ CRUD Jobs + Applications
- ✅ Tests API validés

---

### SEMAINE 3️⃣ : JOB SOURCES & SYNC 💼

#### Jour 1-2 : Source choix
**Option A - Web Scraping** (rapide) :
- [ ] Use `axios` + `cheerio` (Node) ou `BeautifulSoup` (Python)
- [ ] Scraper 1 site populaire (Indeed, LinkedIn jobs, etc.)
- [ ] Extract : title, company, location, salary, description, url
- [ ] Store en DB

**Option B - API** (plus fiable) :
- [ ] Indeed API (rapidement gratuit via Sinecast)
- [ ] Ou utiliser Jooble API gratuit
- [ ] Format data unifié

#### Jour 3-4 : Synchronisation
- [ ] Cron job (ex: toutes les 6h)
- [ ] Détecter duplicates (by URL)
- [ ] Update existing, create new
- [ ] Log sync errors
- [ ] Test 1000+ jobs import

#### Jour 5 : Advanced Filtering
- [ ] Filter by sector (tech, sales, HR, etc.)
- [ ] Filter by location (fuzzy search)
- [ ] Filter by contract type (CDI, CDD, freelance)
- [ ] Filter by salary range
- [ ] Sort by date, salary, relevance

#### Jour 6-7 : Performance
- [ ] Pagination (limit 20 per page)
- [ ] Database indexes on search columns
- [ ] Cache frequent queries (Redis)
- [ ] Test avec 10k+ jobs

**Livrables semaine 3** :
- ✅ 1000+ offres dans DB
- ✅ Sync automatique fonctionnelle
- ✅ Filtres avancés
- ✅ Performance optimisée

---

### SEMAINE 4️⃣ : FRONTEND - AUTH & PROFILE SETUP 🎨

#### Jour 1-2 : Landing & Auth Pages
- [ ] Landing page (hero, features highlight, CTA)
- [ ] `/login` page
- [ ] `/signup` page  
- [ ] Form validation (client-side)
- [ ] Error handling
- [ ] Redirect after auth

#### Jour 3-4 : Profile Setup Wizard
- [ ] `/profile/setup` (welcome screen)
- [ ] Progressive multi-step form:
  - Step 1: Basic info (name, photo, location, bio)
  - Step 2: Experience (repeatable form)
  - Step 3: Skills (with autocomplete tags)
  - Step 4: Job preferences (selects, checkboxes)
  - Step 5: CV upload (optional)
- [ ] Save at each step ✅
- [ ] "Profile completion %" bar

#### Jour 5 : Dashboard & Profile View
- [ ] Dashboard page (protected)
- [ ] Welcome message + stats
- [ ] `/profile` page (view-only display)
- [ ] Profile tabs: About, Experience, Skills, Preferences, CV
- [ ] "Edit Profile" button

#### Jour 6-7 : API Integration & Store
- [ ] API service layer (`services/api.js`)
- [ ] Fetch user profile after login
- [ ] Store in Zustand (user state)
- [ ] Handle loading/error states
- [ ] Test full auth flow ✅

**Livrables semaine 4** :
- ✅ Landing page live
- ✅ Auth flow (signup → profile setup)
- ✅ Profile display + dashboard
- ✅ Profile setup wizard (MVP)

---

### SEMAINE 5️⃣ : FRONTEND - SEARCH & SMART MATCHING 🔍

#### Jour 1-2 : Search Page + Recommended Jobs
- [ ] `/search` page with search bar + filter panel
- [ ] `/jobs/recommended` page (smart-matched jobs)
- [ ] Filter panel: sector, location, salary, type, etc.
- [ ] Results grid layout
- [ ] Responsive design

#### Jour 3-4 : Smart JobCard + Match Score
- [ ] JobCard component (enhanced with match % + reason)
- [ ] Display match score (95%, etc.)
- [ ] "Why recommended?" button/tooltip
- [ ] Show match details (skills, location, salary match)
- [ ] Apply & Save buttons

#### Jour 5 : Job Detail Page
- [ ] Route `/jobs/:id`
- [ ] Fetch job details + match score
- [ ] Display rich content
- [ ] Match reason section (prominent)
- [ ] Apply, Save, Share buttons
- [ ] Related jobs (similar match score)

#### Jour 6 : Filter & Sort Logic
- [ ] Client-side filters (sector, type, etc.)
- [ ] Sort options: relevance (match %), date, salary
- [ ] "Load more" pagination
- [ ] URL params preservation (?sector=IT&sort=match)

#### Jour 7 : Favoris & Bookmarking
- [ ] ❤️ Button on each card
- [ ] Save to `/profile` → saved_jobs
- [ ] Show saved count + badge
- [ ] Remove from saved

**Livrables semaine 5** :
- ✅ Smart recommendations page
- ✅ Match score display + explanations
- ✅ Enhanced JobCard with % match
- ✅ Job detail with match context
- ✅ Filtres + favoris
- ✅ Favoris fonctionnels

---

### SEMAINE 6️⃣ : CANDIDATURES & NOTIFICATIONS 📝

#### Jour 1-2 : Applications Dashboard
- [ ] `/applications` page
- [ ] Fetch user's applications
- [ ] List view (date, company, status, actions)
- [ ] Status badges (pending, accepted, rejected)
- [ ] Edit notes on application

#### Jour 3-4 : Apply Flow
- [ ] Button "Apply" → POST `/api/applications`
- [ ] Confirmation modal
- [ ] Success message
- [ ] Redirect to applications page
- [ ] Add to "my applications"

#### Jour 5 : Notifications Email
- [ ] Setup SendGrid (ou Resend)
- [ ] Template email (new job alert)
- [ ] Trigger on saved search (future)
- [ ] Test email delivery

#### Jour 6-7 : Export & Features
- [ ] Export applications as CSV
- [ ] Print application list
- [ ] Statistics (success rate, avg time to hear back)
- [ ] Basic analytics

**Livrables semaine 6** :
- ✅ Applications list
- ✅ Apply button + tracking
- ✅ Email notifications setup
- ✅ Export functionality

---

### SEMAINE 7️⃣ : POLISH & TESTS 🧪

#### Jour 1-2 : Frontend Tests
- [ ] Jest + React Testing Library setup
- [ ] Test key components (SearchBar, JobCard, etc.)
- [ ] Test pages (Landing, Dashboard, Search)
- [ ] Aim for 70%+ coverage

#### Jour 3 : Backend Tests
- [ ] Supertest API tests
- [ ] Auth route tests
- [ ] Job search tests
- [ ] Application CRUD tests

#### Jour 4 : Mobile Responsiveness
- [ ] Test on iPhone/Android emulator
- [ ] Fix layout issues
- [ ] Touch-friendly buttons
- [ ] Mobile navigation (hamburger menu)

#### Jour 5 : Performance
- [ ] Lighthouse score > 80
- [ ] Image optimization (next/image)
- [ ] Code splitting (lazy loading)
- [ ] Bundle size check

#### Jour 6 : Security
- [ ] CORS properly configured
- [ ] JWT validation
- [ ] XSS protection (sanitize)
- [ ] SQL Injection prevention (prepared statements)
- [ ] HTTPS enforced

#### Jour 7 : Legal Compliance
- [ ] Privacy Policy page (template GDPR)
- [ ] Terms & Conditions
- [ ] Cookie consent banner
- [ ] Favicon + metadata

**Livrables semaine 7** :
- ✅ Tests (70%+ coverage)
- ✅ Mobile responsive
- ✅ Performance optimized
- ✅ Security audit passed
- ✅ Legal pages added

---

### SEMAINE 8️⃣ : LAUNCH 🚀

#### Jour 1-2 : Final Deployment
- [ ] Frontend deploy Vercel (production)
- [ ] Backend deploy Railway/Render (production)
- [ ] Database backup enabled
- [ ] Monitoring (Sentry) live
- [ ] Domain DNS setup (optional)

#### Jour 3 : Documentation
- [ ] README.md (installation, usage, deploy)
- [ ] API documentation (Swagger/OpenAPI)
- [ ] User guide (features, how to use)
- [ ] Troubleshooting page

#### Jour 4 : Beta Testing
- [ ] Invite 10-20 users
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Adjust UI based on UX

#### Jour 5 : Marketing Materials
- [ ] Social media posts
- [ ] Email announcement
- [ ] Product Hunt post (optional)
- [ ] Website screenshot + demo

#### Jour 6-7 : Official Launch
- [ ] Announce on all channels
- [ ] Monitor for issues
- [ ] Quick bug fixes
- [ ] Celebrate! 🎉

**Livrables semaine 8** :
- ✅ App en production
- ✅ Documentation complète
- ✅ Monitoring actif
- ✅ Launch successful

---

## 🎯 Priorités par semaine

| Semaine | Priorité Absolue | Nice-to-have |
|---------|-----------------|-------------|
| 1 | Infra ready | - |
| 2 | API auth + CRUD | Advanced security |
| 3 | 1000+ jobs | Multiple sources |
| 4 | Landing + Auth UI | Design perfection |
| 5 | Search + filters | Advanced sort |
| 6 | Apply + notifications | Export CSV |
| 7 | Tests + Mobile | Lighthouse 90 |
| 8 | Deploy + Launch | Blog articles |

---

## 📊 Checkpoints de Validation

### ✅ End of Semaine 1
- [ ] Push first commit
- [ ] Both apps live (even if empty)
- [ ] DB schema created

### ✅ End of Semaine 2
- [ ] Can register & login in Postman
- [ ] CRUD jobs working
- [ ] No API errors

### ✅ End of Semaine 3
- [ ] DB has 1000+ real jobs
- [ ] Search API returns results
- [ ] Filters working

### ✅ End of Semaine 4
- [ ] Can login in browser
- [ ] Dashboard loads
- [ ] No console errors

### ✅ End of Semaine 5
- [ ] Find jobs by searching
- [ ] See job details
- [ ] Save favorites

### ✅ End of Semaine 6
- [ ] Apply to jobs
- [ ] Track applications
- [ ] Email received

### ✅ End of Semaine 7
- [ ] Mobile looks good
- [ ] Tests pass
- [ ] Lighthouse > 80

### ✅ End of Semaine 8
- [ ] LIVE in production ✨
- [ ] No critical bugs
- [ ] First users signed up

---

## 🔧 Outils & Ressources

### Dev Environment
- VS Code + extensions (REST Client, Thunder Client, Prettier)
- Node.js 18+ ou Python 3.11+
- Git + GitHub CLI

### Frontend Stack
- React 18 + Vite
- Tailwind CSS
- Zustand (state)
- TanStack Query ou Fetch API
- ShadcN/UI (components)

### Backend Stack
- Express.js OU FastAPI
- Supabase (Auth + DB)
- JWT (authentication)
- Cors, Helmet middleware

### Services Gratuits
- Supabase (PostgreSQL + Auth)
- Vercel (Frontend hosting)
- Railway ou Render (Backend hosting)
- SendGrid (Email)
- Sentry (Error tracking)
- GitHub (Repo + Actions)

### Dev Tools
- Postman / REST Client (API testing)
- Draw.io (wireframes)
- Chrome DevTools (debugging)
- Vercel CLI (deploy)

---

## 💡 Tips pour réussir

1. **Commit régulièrement** : Au moins 1 commit/jour
2. **Test manuellement** : Avant chaque deploy
3. **Mobile-first** : Commencer par mobile design
4. **Keep it simple** : MVP = minimum features
5. **Ask for feedback** : Envoyer à amis pour tester
6. **Document as you go** : Pas à la fin
7. **Take breaks** : Éviter burnout sur 8 semaines
8. **Celebrate wins** : Chaque milestone = moment celebre!

---

## 🚨 Red Flags à éviter

❌ Ajouter OAuth avant MVP  
❌ Faire admin panel complet  
❌ Support multilingue jour 1  
❌ Optimiser prématurément  
❌ Custom CSS au lieu de Tailwind  
❌ Multiple job sources week 3  
❌ Ignorer mobile design  
❌ Deploy sans tests  

---

## 📈 Métriques de succès (end of week 8)

- Users: 50+
- Jobs: 5000+
- Applications tracked: 100+
- Uptime: 99.9%
- Avg page load: < 2s
- Mobile score: 85+
- Test coverage: 70%+
- Bugs reported: < 5

---

**Dernière mise à jour** : 6 mai 2026  
**Status** : 🟢 READY TO START  
**Estimated effort** : 200-300 heures solo dev  
**Success likelihood** : 🟢 VERY HIGH (avec planning + focus)

---

## 🎬 Prochaine action

👉 **LUNDI MATIN** : Commencer Semaine 1 - Day 1  
- Create GitHub repo
- Setup local environment
- First commit!

**Good luck! You got this! 💪**
