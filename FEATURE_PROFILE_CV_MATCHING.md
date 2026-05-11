# 👤 Feature: Profil Utilisateur + CV Intelligent

## Vue d'ensemble

Les utilisateurs créent un **profil détaillé** avec CV, compétences, expérience et préférences.  
L'app utilise ces data pour **matcher automatiquement** les offres optimales → réduction temps recherche.

---

## 1️⃣ Données du Profil Utilisateur

### Informations de Base
```
- Full name
- Email (unique)
- Phone (optionnel)
- Profile photo (avatar)
- Location (ville/pays)
- Timezone
- Language (EN, FR, etc.)
```

### CV & Expérience
```
CV Structure:
├── Professional Summary (bio 200 chars)
├── Experience
│   ├── Position
│   ├── Company
│   ├── Duration (from - to)
│   ├── Description
│   └── Skills used
├── Education
│   ├── School/University
│   ├── Degree/Certificate
│   ├── Year
│   └── Field
├── Skills (tags)
│   ├── Technical (React, Python, SQL, etc.)
│   ├── Languages (FR, EN, ES, etc.)
│   └── Soft skills (Leadership, Communication, etc.)
└── Certifications
    ├── Name
    ├── Issuer
    └── Date
```

### Préférences de Recherche (Criteria)
```
Employment:
├── Job types preferred
│   ├── CDI (Full-time)
│   ├── CDD (Contract)
│   ├── Freelance
│   └── Internship
├── Sectors (multiple)
│   ├── IT/Tech
│   ├── Finance
│   ├── HR
│   └── etc.
├── Salary expectations
│   ├── Min salary
│   ├── Currency
│   └── Negotiable (true/false)
└── Experience level
    ├── Junior
    ├── Intermediate
    └── Senior

Location:
├── Preferred locations (cities/countries)
├── Remote preference
│   ├── Full remote
│   ├── Hybrid
│   └── On-site
└── Willing to relocate

Schedule:
├── Available start date
└── Hours per week (full-time/part-time)
```

---

## 2️⃣ Upload & Edit CV

### Workflow
```
1. User lands on /profile
2. Click "Upload CV" or "Fill Profile Manually"
3. OPTION A: Upload PDF/Word file
   - Parse CV with AI (optional v2)
   - Auto-fill fields
   - User edits/confirms
4. OPTION B: Manual form
   - Fill each section step by step
   - Real-time preview
5. Save & Mark as complete
6. Profile is used for matching!
```

### File Upload (MVP v1)
```
File types: PDF, DOCX, TXT
Max size: 5MB
Storage: Supabase Storage (managed)

API: POST /api/users/profile/cv
- File upload
- Store in Supabase Storage
- Store URL in DB
- Mark profile_complete = true
```

### Form Inputs (Manual)
```
/profile/edit page:

Section: Basic Info
├── Full Name (text)
├── Phone (text)
├── Photo (image upload)
├── Bio (textarea 200 chars)
└── Location (select country + city)

Section: Experience
├── [ ] Add Experience (repeatable)
│   ├── Company name
│   ├── Job title
│   ├── Start date
│   ├── End date
│   ├── Description
│   └── Skills used (tags)
└── [ ] Add more

Section: Education
├── [ ] Add Education (repeatable)
│   ├── School/University
│   ├── Degree
│   ├── Field
│   ├── Graduation year
│   └── Grade (optional)
└── [ ] Add more

Section: Skills
├── Technical skills (searchable tags)
├── Languages (with proficiency: A1-C2)
├── Soft skills (Leadership, etc.)
└── Certifications (repeatable)

Section: Job Preferences
├── Job types (checkboxes)
├── Preferred sectors (multi-select)
├── Salary min (number)
├── Experience level (radio)
├── Remote preference (radio)
├── Preferred locations (multi-select)
├── Available start date
└── Weekly hours (number or "full-time")
```

---

## 3️⃣ Matching Algorithm (Smart Search)

### Score Calculation (MVP v1)
```
Chaque job est scoré selon le profil utilisateur (0-100):

Match Score = (
  + Sector match (30 pts)
  + Skills match (30 pts)
  + Experience level match (20 pts)
  + Salary match (15 pts)
  + Location match (5 pts)
) / 100

Example:
Job: "Senior React Developer - Berlin, €80k"
User profile: "React dev, 5 yrs exp, Berlin, €75-90k"

Sector match: 100% (+30)
Skills (React, JS): 90% (+27)
Exp level (Senior): 100% (+20)
Salary (€80k in range): 100% (+15)
Location (exact): 100% (+5)
= 97/100 ⭐ PERFECT MATCH
```

### Smart Recommendations
```
Algorithm:
1. Fetch all jobs
2. Calculate match score for each
3. Filter out: score < 50
4. Sort by score DESC
5. Show TOP 10 first
6. "Why recommended?" tooltip on each

Example tooltip:
✅ Matches your 5+ years React experience
✅ Salary €80k in your range (€75-90k)
✅ Berlin matches your preferred location
✅ Full remote accepted
⭐ Match score: 97%
```

---

## 4️⃣ Database Schema Updates

### New Tables

```sql
-- Profiles (extend users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email TEXT UNIQUE,
  full_name TEXT,
  phone TEXT,
  photo_url TEXT,
  bio TEXT,
  country TEXT,
  city TEXT,
  profile_complete BOOLEAN DEFAULT FALSE,
  cv_url TEXT, -- PDF/Doc storage
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Experience
CREATE TABLE public.experience (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  company TEXT NOT NULL,
  job_title TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  description TEXT,
  skills TEXT, -- JSON array or comma-separated
  created_at TIMESTAMP DEFAULT NOW()
);

-- Education
CREATE TABLE public.education (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  school TEXT NOT NULL,
  degree TEXT,
  field TEXT,
  graduation_year INT,
  grade TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Skills
CREATE TABLE public.skills (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  category TEXT, -- 'technical', 'language', 'soft'
  proficiency TEXT, -- For languages: A1-C2, or 'beginner'/'intermediate'/'expert'
  UNIQUE(user_id, skill_name)
);

-- Job Preferences
CREATE TABLE public.job_preferences (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_types TEXT, -- JSON array: ["CDI", "CDD", "Freelance"]
  sectors TEXT, -- JSON array: ["IT", "Finance"]
  salary_min INT,
  salary_currency TEXT DEFAULT 'USD',
  experience_level TEXT, -- 'junior', 'intermediate', 'senior'
  remote_preference TEXT, -- 'full_remote', 'hybrid', 'on_site'
  preferred_locations TEXT, -- JSON array: ["Paris", "Berlin"]
  willing_to_relocate BOOLEAN DEFAULT FALSE,
  available_start_date DATE,
  weekly_hours INT DEFAULT 40,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Match History (optional tracking)
CREATE TABLE public.match_history (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  job_id INT REFERENCES public.jobs(id) ON DELETE CASCADE,
  match_score INT, -- 0-100
  reason TEXT, -- why matched
  shown_at TIMESTAMP DEFAULT NOW()
);
```

---

## 5️⃣ API Endpoints

### Profile Management
```
GET /api/users/profile
  → Fetch user's full profile

POST /api/users/profile
  → Create/Update profile (all sections)
  Body: { full_name, email, phone, bio, country, city, ... }

POST /api/users/profile/cv
  → Upload CV file
  Body: FormData with file
  Returns: { cv_url, parsed_fields (optional) }

DELETE /api/users/profile/cv
  → Delete uploaded CV

GET /api/users/profile/complete
  → Check if profile 100% complete (0-100%)
  Returns: { percent, missing_fields: [] }
```

### Experience
```
GET /api/users/experience
  → List all experiences

POST /api/users/experience
  → Add new experience
  Body: { company, job_title, start_date, end_date, description, skills }

PUT /api/users/experience/:id
  → Update experience

DELETE /api/users/experience/:id
  → Delete experience
```

### Education
```
GET /api/users/education
  → List all education

POST /api/users/education
  → Add education

PUT /api/users/education/:id
  → Update education

DELETE /api/users/education/:id
  → Delete education
```

### Skills
```
GET /api/users/skills
  → List all skills

POST /api/users/skills
  → Add skill
  Body: { skill_name, category, proficiency }

DELETE /api/users/skills/:id
  → Delete skill

GET /api/skills/autocomplete?q=react
  → Autocomplete for skills (tech + languages)
```

### Job Preferences
```
GET /api/users/preferences
  → Get job preferences

PUT /api/users/preferences
  → Update preferences
  Body: { job_types, sectors, salary_min, remote_preference, ... }
```

### Smart Recommendations
```
GET /api/jobs/recommended
  → Get jobs matched to user profile (sorted by score)
  Query params: ?limit=20&offset=0
  Returns: [
    {
      id, title, company, location,
      match_score: 95,
      match_reason: "Matches your 5+ years React experience...",
      match_details: {
        skills_match: "React (100%), Node.js (90%)",
        location_match: "Berlin (exact)",
        salary_match: "€80k in your range"
      }
    },
    ...
  ]

GET /api/jobs/matches/:jobId
  → Get match score for specific job
  Returns: { match_score, match_reason, details }
```

---

## 6️⃣ Frontend Pages & Components

### Page: `/profile` (Profile Dashboard)
```
[Profile Header]
├── Avatar + name
├── "Edit Profile" button
├── "Profile Completion: 85%" progress bar
└── "View Public Profile" button

[Profile Sections - Tabs]
├── TAB 1: About
│   ├── Bio
│   ├── Current title + company
│   ├── Location
│   └── "Edit" button
│
├── TAB 2: Experience
│   ├── List of experiences
│   ├── Each with edit/delete
│   ├── "Add Experience" button
│   └── Years of experience summary
│
├── TAB 3: Education
│   ├── List of education
│   ├── Each with edit/delete
│   └── "Add Education" button
│
├── TAB 4: Skills
│   ├── Technical skills (tags)
│   ├── Languages (with level)
│   ├── Soft skills (tags)
│   ├── "Add Skill" button
│   └── "Top 5 skills" highlight
│
├── TAB 5: Job Preferences
│   ├── Preferred job types (checkboxes)
│   ├── Sectors (multi-select)
│   ├── Salary range (slider)
│   ├── Remote preference
│   ├── Locations
│   └── "Available start date"
│
└── TAB 6: CV
    ├── Current CV (if uploaded)
    ├── "Replace CV" button
    └── [Or "Upload CV" if none]
```

### Page: `/profile/edit` (Edit Form)
```
[Progressive Form - Sections]

1. Basic Info
   - Full name
   - Phone
   - Photo (upload)
   - Bio (textarea)
   - Location (country + city autocomplete)

2. Professional Summary
   - Current title + company
   - Years of experience
   - Bio/Summary

3. Experience (Repeatable)
   - Add/Edit/Delete experiences
   - Company, title, dates, description
   - Skills used (tags with autocomplete)

4. Education (Repeatable)
   - Add/Edit/Delete education
   - School, degree, field, year, grade

5. Skills
   - Add technical skills (autocomplete)
   - Add languages (with proficiency level)
   - Add soft skills

6. Job Preferences
   - Job types (CDI/CDD/Freelance/Internship)
   - Preferred sectors (multi-select)
   - Salary expectations (min + max)
   - Experience level
   - Remote preference
   - Willing to relocate
   - Available start date

[Save Button] → Redirect to /profile
```

### Component: JobCard (Enhanced)
```
Old:
┌─────────────────────────┐
│ Senior React Dev        │
│ Tech Corp, Berlin       │
│ €80k/year               │
│ [Apply] [Save]          │
└─────────────────────────┘

New:
┌─────────────────────────┐
│ 🟢 95% MATCH ⭐⭐⭐⭐⭐  │
│ Senior React Dev        │
│ Tech Corp, Berlin       │
│ €80k/year               │
│ React, Node.js, AWS     │
│ Full remote             │
│ ✅ Matches your 5+ yrs  │
│ experience              │
│ ✅ Salary in your range │
│ [Apply] [Save] [Why?]   │
└─────────────────────────┘
```

### Component: Match Reason Tooltip
```
Click "Why?" → Modal showing:

✅ Match Factors:
   • Skills match: React 100%, Node 90%
   • Your experience: 5 years relevant
   • Salary: €80k in your €75-90k range
   • Location: Berlin (your preference)
   • Remote: Full remote (your preference)

⚠️ Minor gaps:
   • Requires AWS (you have: Azure)

Not matched:
   • Requires French (you have: English only)

Overall Score: 95%
```

---

## 7️⃣ User Experience Flow

### Scenario 1: New User
```
1. User signs up
2. Directed to /profile/setup
3. Welcome screen: "Help us match you with perfect jobs"
4. Progressive form:
   - Basic info (5 min)
   - Experience (10 min)
   - Skills (5 min)
   - Job preferences (5 min)
5. CV upload (optional but recommended)
6. "Profile ready! View recommended jobs" → /jobs/recommended
7. See 20 smart-matched jobs 🎉
```

### Scenario 2: Existing User Updates Profile
```
1. Find job that's NOT a good match (40% score)
2. Click "Why isn't this recommended?"
3. See reason: "Requires Python (you don't have)"
4. Click "Add Python" → /profile/edit
5. Update skills
6. Save
7. Refresh jobs → job now shows 85% match 🚀
```

### Scenario 3: Smart Search
```
1. Go to /search
2. Old way: Type "Senior React"
3. New way (with profile):
   - Auto-fills filters from preferences:
     - Location: Berlin (from profile)
     - Salary: €75k+ (from preferences)
     - Remote: Full remote (from preferences)
   - Shows matching jobs FIRST
   - Shows % match score on each card
4. Results sorted by match score DESC
```

---

## 8️⃣ Implementation Timeline (Updated)

### WEEK 2: Backend + Database (Adjusted)
- [ ] Day 1-2: Auth API (no change)
- [ ] Day 3: New DB tables (profiles, experience, education, skills, preferences)
- [ ] Day 4: Profile CRUD endpoints
- [ ] Day 5: CV upload endpoint (Supabase Storage)
- [ ] Day 6-7: Matching algorithm + recommendations API

### WEEK 4: Frontend Profile Pages (New)
- [ ] Day 1-2: Profile display page + edit forms
- [ ] Day 3-4: Experience/Education/Skills components
- [ ] Day 5: Job preferences form
- [ ] Day 6-7: CV upload section

### WEEK 5: Smart Matching (Enhanced)
- [ ] Day 1-2: Fetch recommended jobs API
- [ ] Day 3-4: JobCard with match score + reason
- [ ] Day 5: Match reason tooltip/modal
- [ ] Day 6-7: Sort/filter recommended jobs

---

## 9️⃣ MVP Features Priority

### ✅ MUST HAVE (MVP v1)
1. Basic profile (name, location, bio)
2. Experience section (company, title, dates)
3. Skills (list + tags)
4. Job preferences (types, sectors, salary)
5. Manual profile form (simple sections)
6. Matching algorithm (basic scoring)
7. Recommended jobs page (/jobs/recommended)
8. Match score on job cards (95% etc.)

### 🟡 NICE TO HAVE (v1.1)
1. CV file upload (PDF/DOCX parsing can be v2)
2. Education section
3. Certifications
4. Match reason tooltip
5. Profile completion tracker

### ⏳ PHASE 2 (Future)
1. CV AI parsing (auto-fill from PDF)
2. Advanced matching (ML-based)
3. Public profile/portfolio
4. Profile strength suggestions
5. Skill endorsements from recruiters
6. Resume scoring/optimization tips

---

## 🔟 Success Metrics

### User Engagement
- 70% of users fill out profile within 24h of signup
- 80% prefer jobs recommended by profile match
- Avg time to find good job: 50% faster than generic search

### Data Quality
- 95%+ profiles at least 70% complete
- 500+ unique skills recognized
- 1000+ jobs matched per user on average

---

**Document version**: 1.0  
**Last updated**: 6 mai 2026  
**Status**: 🟢 Ready to implement
