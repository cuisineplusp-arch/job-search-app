# 🎯 NOUVELLE FEATURE: Profil + CV + Matching Intelligent

## 📝 Résumé Exécutif

Vous avez ajouté une **feature clé** à votre MVP :

**Les utilisateurs créent un profil détaillé (CV, compétences, expérience, préférences) qui guide AUTOMATIQUEMENT la recherche d'emplois optimale.**

### Impact
- ✅ Réduction temps recherche de 50%
- ✅ Amélioration match candidat-offre
- ✅ Expérience personnalisée dès le départ
- ✅ Différenciation vs. plateformes génériques

---

## 🗂️ Où trouver les infos

### 📚 Documents créés/mis à jour

| Document | Contenu | À lire |
|----------|---------|--------|
| **FEATURE_PROFILE_CV_MATCHING.md** 🆕 | Spec complète de la feature | 20 min |
| **CAHIER_DE_CHARGES.md** (updated) | Incluent la feature dans le MVP | 5 min |
| **PLAN_ACTION.md** (updated) | Planning adapté avec la feature | 10 min |

---

## 💡 Comment ça marche

### User Journey

```
1. Signup → Welcome
2. Profile Setup Wizard (5-10 min)
   ├── Basic info (name, location)
   ├── Experience (company, title, dates)
   ├── Skills (tags autocomplete)
   ├── Job preferences (sectors, salary, remote)
   └── CV upload (optional)
3. Click "View Recommended Jobs"
4. See jobs SORTED by % match with YOUR profile
5. Each job shows:
   - 95% MATCH ⭐
   - Why? (skills, location, salary matched)
6. Apply to best matches first
7. Faster job finding! 🎉
```

### Technical Flow

```
Backend:
1. User creates profile (experience, skills, preferences)
   ↓
2. Matching algorithm calculates score for EACH job:
   - Skills match: React (you have) + Node (you have) = 100%
   - Sector match: Tech (your pref) = 100%
   - Exp level: Senior (job wants), you have 5yrs = 100%
   - Salary: €80k (job pays), €75-90k (your range) = 100%
   - Location: Berlin (your pref) = 100%
   ↓
3. Score: (30+30+20+15+5) / 100 = 97% MATCH
   ↓
4. Jobs sorted by score DESC

Frontend:
1. /jobs/recommended page fetches top matched jobs
2. Shows match % + reason on each card
3. "Why?" tooltip explains the match
4. User applies to best matches first
```

---

## 📋 Nouvelles Pages & Components

### Pages Ajoutées
```
/profile                  ← View profile (read-only)
/profile/setup           ← Setup wizard (new users) 
/profile/edit            ← Edit profile (all sections)
/jobs/recommended        ← Smart-matched jobs (NEW!)
```

### Components Améliorés
```
JobCard (before):
  Title, Company, Location, Apply, Save

JobCard (after):
  Title, Company, Location
  + 95% MATCH ⭐
  + "Why?" button
  + Match reason summary
  + Apply, Save
```

---

## 🗄️ Nouvelles Tables DB

### Supabase Schema Additions

```sql
-- User profiles (extended)
profiles:
  id, email, full_name, phone, photo_url, bio, 
  country, city, profile_complete, cv_url

-- Experience history
experience:
  id, user_id, company, job_title, start_date, 
  end_date, description, skills

-- Education
education:
  id, user_id, school, degree, field, 
  graduation_year, grade

-- Skills
skills:
  id, user_id, skill_name, category, proficiency
  (categories: technical, language, soft_skill)

-- Job Preferences
job_preferences:
  id, user_id, job_types, sectors, salary_min, 
  experience_level, remote_preference, locations, 
  willing_to_relocate, available_start_date, weekly_hours

-- Match History (tracking)
match_history:
  id, user_id, job_id, match_score, reason, shown_at
```

---

## 🔌 Nouvelles API Endpoints

### Profile Endpoints
```
GET /api/users/profile
POST /api/users/profile
PUT /api/users/profile/:id
DELETE /api/users/profile

POST /api/users/profile/cv  (file upload)
DELETE /api/users/profile/cv
```

### Skills & Experience
```
GET /api/users/experience
POST /api/users/experience
PUT /api/users/experience/:id
DELETE /api/users/experience/:id

GET /api/users/education
POST /api/users/education
... (similar CRUD)

GET /api/users/skills
POST /api/users/skills
DELETE /api/users/skills/:id

GET /api/skills/autocomplete?q=react (search skills)
```

### Preferences & Matching (KEY!)
```
GET /api/users/preferences
PUT /api/users/preferences

GET /api/jobs/recommended (← STAR! Returns matched jobs)
  Returns: [
    {
      id, title, company, location,
      match_score: 95,
      match_reason: "Matches your 5+ years React experience...",
      match_details: { skills, salary, location, etc. }
    }
  ]

GET /api/jobs/:id/match (score for single job)
```

---

## 📊 Timeline Impact

### Original Plan (8 weeks)
```
Week 1: Infra
Week 2: Backend API
Week 3: Job sources
Week 4: Frontend basic
Week 5: Search
Week 6: Applications
Week 7: Polish
Week 8: Launch
```

### Updated Plan (with Profile+Matching)
```
Week 1: Infra (no change)
Week 2: Backend API + Profile + Matching (EXPANDED)
         - Dio 1-2: Auth (same)
         - Day 3-4: Profile tables + endpoints (NEW)
         - Day 5-6: Matching algorithm (NEW)
         - Day 7: Applications
Week 3: Job sources (no change)
Week 4: Frontend Auth + Profile Setup (EXPANDED)
         - Includes profile wizard + display
Week 5: Search + Smart Matching (ENHANCED)
         - Recommended jobs page (NEW)
         - Match % display (NEW)
Week 6-8: Same as before
```

**Total time impact**: +1-2 days (manageable for solo dev)

---

## 🎯 MVP Scope: What's In vs Out

### ✅ IN MVP v1
- Basic profile (name, location, bio)
- Experience entry (company, title, dates)
- Skills list (tags with autocomplete)
- Job preferences form
- **Manual profile form** (NOT CV parsing)
- **Simple matching algorithm** (score-based)
- Recommended jobs page
- Match score display
- "Why recommended?" tooltip

### ⏳ Phase 2+ (Not MVP)
- CV file parsing (PDF → auto-fill)
- Advanced ML-based matching
- Public profile/portfolio
- Profile strength scoring
- Skill endorsements
- Matching suggestions

---

## 🚀 How to Build (Week 2)

### Backend Work
```
Day 3: Create 5 new DB tables (30 min SQL)
Day 4: Build profile CRUD endpoints (2 hours)
Day 5: Build skills + experience endpoints (2 hours)
Day 6: Implement matching algorithm (3 hours) ← KEY
Day 7: Testing + error handling (2 hours)
```

### Frontend Work (Week 4-5)
```
Week 4:
  Day 3-4: Profile setup wizard (4 hours)
  Day 5: Profile view page (2 hours)

Week 5:
  Day 1-2: Recommended jobs page (3 hours)
  Day 3-4: Match score + reason display (2 hours)
```

---

## 💻 Code Examples

### Matching Algorithm (Backend)
```javascript
// Calculate match score for one job vs user profile
function calculateMatchScore(job, userProfile) {
  let score = 0;
  let breakdown = {};

  // 1. Skills match (30%)
  const skillsMatch = calculateSkillsOverlap(job.skills, userProfile.skills);
  score += skillsMatch * 30;
  breakdown.skills = skillsMatch;

  // 2. Sector match (25%)
  const sectorMatch = userProfile.sectors.includes(job.sector) ? 100 : 0;
  score += sectorMatch * 0.25;
  breakdown.sector = sectorMatch;

  // 3. Experience level match (20%)
  const expMatch = job.experience_level === userProfile.experience_level ? 100 : 50;
  score += expMatch * 0.20;
  breakdown.experience = expMatch;

  // 4. Salary match (15%)
  const salaryInRange = job.salary >= userProfile.salary_min && 
                        job.salary <= userProfile.salary_max;
  const salaryMatch = salaryInRange ? 100 : 50;
  score += salaryMatch * 0.15;
  breakdown.salary = salaryMatch;

  // 5. Location match (10%)
  const locationMatch = userProfile.locations.includes(job.location) ? 100 : 0;
  score += locationMatch * 0.10;
  breakdown.location = locationMatch;

  return {
    score: Math.round(score),
    breakdown: breakdown
  };
}

// Get all jobs, score them, return top N
async function getRecommendedJobs(userId, limit = 20) {
  const user = await getUserProfile(userId);
  const allJobs = await getAllJobs();
  
  // Score all jobs
  const scored = allJobs.map(job => ({
    ...job,
    matchScore: calculateMatchScore(job, user)
  }));

  // Filter + Sort
  return scored
    .filter(j => j.matchScore.score >= 50) // Only good matches
    .sort((a, b) => b.matchScore.score - a.matchScore.score)
    .slice(0, limit);
}
```

### API Endpoint (Backend)
```javascript
app.get('/api/jobs/recommended', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const limit = req.query.limit || 20;
    
    const recommendedJobs = await getRecommendedJobs(userId, limit);
    
    // Format for frontend
    const formatted = recommendedJobs.map(job => ({
      ...job,
      match_score: job.matchScore.score,
      match_reason: generateMatchReason(job.matchScore.breakdown),
      match_details: job.matchScore.breakdown
    }));
    
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### React Component (Frontend)
```jsx
import { useEffect, useState } from 'react';
import api from '../services/api';

function RecommendedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommended = async () => {
      const data = await api.getRecommendedJobs();
      setJobs(data);
      setLoading(false);
    };
    fetchRecommended();
  }, []);

  if (loading) return <div>Loading your matches...</div>;

  return (
    <div>
      <h1>Jobs Recommended For You</h1>
      <div className="job-grid">
        {jobs.map(job => (
          <JobCard 
            key={job.id} 
            job={job}
            matchScore={job.match_score}
            matchReason={job.match_reason}
          />
        ))}
      </div>
    </div>
  );
}

// JobCard component
function JobCard({ job, matchScore, matchReason }) {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div className="job-card">
      {/* Match badge */}
      <div className="match-badge">
        🟢 {matchScore}% MATCH ⭐
      </div>

      {/* Job info */}
      <h3>{job.title}</h3>
      <p>{job.company} • {job.location}</p>
      <p className="salary">{job.salary}</p>

      {/* Match reason */}
      <p className="match-summary">
        ✅ {matchReason}
      </p>

      {/* Actions */}
      <div className="actions">
        <button onClick={() => setShowWhy(!showWhy)}>
          Why matched?
        </button>
        <button onClick={() => applyJob(job.id)}>Apply</button>
        <button onClick={() => saveJob(job.id)}>💾</button>
      </div>

      {/* Why modal */}
      {showWhy && <MatchModal job={job} />}
    </div>
  );
}
```

---

## ✅ Validation Checklist

### After Building Profile Feature

- [ ] DB tables created (profiles, experience, skills, etc.)
- [ ] All CRUD endpoints working (Postman test)
- [ ] Profile form submits correctly
- [ ] CV upload stores file in Supabase Storage
- [ ] Skills autocomplete works
- [ ] Matching algorithm calculates scores
- [ ] /api/jobs/recommended returns sorted jobs
- [ ] Match scores make sense (high match for aligned profiles)
- [ ] Frontend profile forms save correctly
- [ ] Profile setup wizard guides users
- [ ] JobCard displays match %
- [ ] "Why?" tooltip explains matching

---

## 🎯 Success Metrics (End of MVP)

After building this feature, measure:

- **Profile completion**: 70%+ users complete profile in first 24h
- **Recommended jobs**: 80% prefer matched jobs vs. generic search
- **Job finding time**: 50% faster than typing manual searches
- **Match accuracy**: User feedback = 4/5 stars on recommendations
- **Engagement**: 90%+ users use recommended jobs page

---

## 📞 Need Help?

### Questions about Profile Feature?
👉 See **FEATURE_PROFILE_CV_MATCHING.md** (comprehensive guide)

### Timeline questions?
👉 See **PLAN_ACTION.md** (updated with feature)

### Implementation help?
👉 Check code templates in **RESSOURCES_TEMPLATES.md**

---

## 🎉 This is Excellent!

You've upgraded your MVP significantly:

**Before** : Generic job search (like Indeed)  
**After** : Smart personalized matching (like LinkedIn but better!)

This is **exactly** what makes platforms successful! 

🚀 **Let's build it!**

---

**Last updated**: 6 mai 2026  
**Feature status**: 🟢 READY TO IMPLEMENT
