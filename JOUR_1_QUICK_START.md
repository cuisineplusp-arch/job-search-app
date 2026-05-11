# 🔥 JOUR 1 - Quick Start Guide

## Timeline: 30-60 min pour setup initial

---

## ✅ Étape 1: Créer le GitHub Repo (5 min)

1. Aller à https://github.com/new
2. **Repository name**: `job-search-app`
3. **Description**: `International job search platform MVP`
4. **Public** (ou private)
5. **Add .gitignore**: Python (ou Node)
6. Click **"Create repository"**

Copier le clone URL (HTTPS)

---

## ✅ Étape 2: Setup Local (10 min)

```bash
# Terminal / PowerShell
cd Desktop/test

# Clone repo
git clone https://github.com/YOUR_USERNAME/job-search-app.git
cd job-search-app

# Créer branches
git checkout -b dev
git push -u origin dev

# Créer folders
mkdir backend frontend docs
mkdir frontend/src frontend/public

# Créer fichier .gitignore (copier du fichier .gitignore créé)
# Le fichier est déjà dans Desktop/test

# Premier commit
git add .
git commit -m "feat: initial project setup"
git push
```

---

## ✅ Étape 3: Supabase Setup (10 min)

1. Aller à https://supabase.com/auth/sign-up
2. Sign up avec GitHub (rapide!)
3. **Create new project** → Select region → Create
4. ⏳ Attendre 1-2 min (provision du DB)
5. Aller à **SQL Editor**
6. Copier-coller le SQL schema (voir RESSOURCES_TEMPLATES.md)
7. Execute (Run)
8. ✅ Tables créées!

### Récupérer credentials
- Aller à **Project Settings** → **API**
- Copier **URL** (ex: `https://xxxxx.supabase.co`)
- Copier **Service Role secret key** (PAS public key!)
- Sauvegarder dans un fichier: `backend/.env`

---

## ✅ Étape 4: Vercel Setup (5 min)

1. Aller à https://vercel.com
2. Sign up / Login avec GitHub
3. **Import Project** → Sélectionner votre repo
4. ✅ Auto-detected as React
5. Skip environment variables (à setup plus tard)
6. **Deploy!**
7. ✅ Frontend live sur `https://job-search-app.vercel.app` 🎉

---

## ✅ Étape 5: Railway Setup (5 min)

1. Aller à https://railway.app
2. Sign up avec GitHub
3. **New Project** → Deploy from GitHub repo
4. Sélectionner votre repo
5. Select **Node.js Service**
6. ✅ Auto-deploy triggered
7. Après déploiement, copier URL (ex: `https://job-search-app-prod.railway.app`)

### Setup Environment Variables
- Cliquer **Variables**
- Ajouter:
  ```
  SUPABASE_URL=https://xxxxx.supabase.co
  SUPABASE_KEY=xxxxx_your_key
  NODE_ENV=production
  ```
- Save & redeploy

---

## ✅ Étape 6: Backend Initial (20 min)

```bash
# Terminal
cd backend
npm init -y

# Copier package.json de RESSOURCES_TEMPLATES.md
# Et remplacer le contenu du package.json créé

# Install dependencies
npm install

# Créer server.js
# Copier code de RESSOURCES_TEMPLATES.md

# Créer .env
echo "SUPABASE_URL=YOUR_URL" > .env
echo "SUPABASE_KEY=YOUR_KEY" >> .env
echo "NODE_ENV=development" >> .env
echo "PORT=3001" >> .env

# Test local
npm run dev
# Vérifier: http://localhost:3001/api/health
# Devrait afficher: { status: "API is running ✅" }
```

---

## ✅ Étape 7: Frontend Initial (20 min)

```bash
# Terminal (depuis root)
npm create vite@latest frontend -- --template react

cd frontend
npm install

# Installer dépendances
npm install react-router-dom zustand @tanstack/react-query
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Créer .env
echo "VITE_API_URL=http://localhost:3001/api" > .env.development
echo "VITE_API_URL=https://your-backend.railway.app/api" > .env.production

# Setup Tailwind (copier de RESSOURCES_TEMPLATES.md)
# Copier tailwind.config.js
# Copier src/index.css

# Test local
npm run dev
# Vérifier: http://localhost:5173
# Devrait afficher: Vite + React template
```

---

## ✅ Étape 8: Push to GitHub (5 min)

```bash
# Depuis root du projet
git add .
git commit -m "feat: setup backend and frontend scaffolds"
git push origin dev

# Créer PR vers main (optionnel pour MVP)
# Ou merger directement: git push origin main
```

---

## 🎯 End of Day 1 Checklist

- [ ] GitHub repo créé et cloned
- [ ] Supabase project setup avec tables
- [ ] Vercel frontend live
- [ ] Railway backend live
- [ ] Backend local: http://localhost:3001/api/health ✅
- [ ] Frontend local: http://localhost:5173 ✅
- [ ] .env files créés (local)
- [ ] Premier commit poussé

---

## 🚀 Jour 2 : Commencer Semaine 1 Day 2

👉 Lire **PLAN_ACTION.md** Semaine 1, Day 2-3

Focus: Auth Endpoints (register, login)

---

## 🐛 Troubleshooting Jour 1

### Backend ne démarre pas
```bash
# Vérifier node_modules
rm -rf node_modules package-lock.json
npm install

# Vérifier .env
cat .env

# Vérifier Supabase credentials
# URL doit commencer par https://xxxxx.supabase.co
```

### Frontend blank screen
```bash
# Vérifier plugins Tailwind
npm run dev

# Check console error (F12)
# Usually: missing tailwind import
# Fix: ajouter @tailwind imports dans src/index.css
```

### Vercel deploy échoue
- Check build logs: https://vercel.com/dashboard
- Vérifier: Build command `npm run build`
- Vérifier: Output directory `dist`

### Railway deploy échoue
- Check logs: Dashboard → Deployments
- Vérifier environment variables
- Vérifier: `npm start` ou script correct dans package.json

---

## 📝 Notes pour Demain

- [ ] Plan Week 1 Day 2 : Backend Auth
- [ ] Lire doc Express.js auth patterns
- [ ] Setup Postman pour tester API

---

**You got this! 💪 Célèbre chaque victoire, even small ones!**

Time to build! 🚀
