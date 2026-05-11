# Cahier de Charges - Plateforme de Recherche d'Emplois

## 1. Vue d'ensemble du projet

### 1.1 Description générale
Création d'une application web moderne pour **faciliter et optimiser la recherche d'emplois**. La plateforme agrégera les offres d'emploi de plusieurs sources et offrira des outils intelligents de filtrage, de suivi et de gestion des candidatures.

### 1.2 Objectif principal
Fournir aux chercheurs d'emploi une plateforme centralisée, intuitive et performante pour :
- Découvrir rapidement les offres adaptées à leur profil
- Gérer leurs candidatures de manière efficace
- Recevoir des notifications pour les nouvelles opportunités pertinentes

---

## 2. Public cible et utilisateurs

### 2.1 Utilisateurs primaires
- **Chercheurs d'emploi** : Tous les niveaux d'expérience (junior, confirmé, senior)
- **Étudiants** : En recherche de stage ou premier emploi
- **Travailleurs en transition** : Professionnels cherchant un changement de carrière

### 2.2 Utilisateurs secondaires
- **Recruteurs** (phase 2) : Pour publier des offres
- **Administrateurs** : Pour modérer et maintenir la plateforme

---

## 3. Fonctionnalités principales

### Phase 1 - MVP (Minimum Viable Product)

#### 3.1.1 Authentification et Profil utilisateur enrichi
- ✅ Inscription/Connexion (email simple MVP)
- ✅ **Profil utilisateur détaillé** :
  - Expérience professionnelle (company, titre, dates, description)
  - Formation (école, diplôme, année)
  - Compétences techniques + langues + soft skills
  - Photo/avatar
  - Bio professionnelle
- ✅ **Préférences de recherche** (secteur, localisation, type contrat, salaire, télétravail)
- ✅ **Upload CV** (PDF/DOCX storage via Supabase)
- ✅ **Profil completion tracker** (%) → guide utilisateur

#### 3.1.2 Recherche et Filtrage
- ✅ Barre de recherche multi-critères
- ✅ Filtres : secteur, localisation, salaire, type de contrat, niveau d'expérience
- ✅ Recherche sauvegardée et alertes
- ✅ Trier par : récence, pertinence, salaire

#### 3.1.2b 🆕 Matching Intelligent Basé sur Profil
- ✅ **Score de match** (0-100%) pour chaque offre basé sur :
  - Alignement compétences (30%)
  - Alignement secteur (25%)
  - Alignement expérience (20%)
  - Alignement salaire (15%)
  - Alignement localisation (10%)
- ✅ **Recommended jobs page** (/jobs/recommended) - offres triées par score match
- ✅ **"Why recommended?" tooltip** - explique le matching
- ✅ **Smart job cards** - affichent % match + raison du match

#### 3.1.3 Consultation des offres
- ✅ Liste des offres avec aperçu (titre, entreprise, localisation, salaire)
- ✅ Fiche détaillée de chaque offre
- ✅ Favori/Bookmark d'offres
- ✅ Partage d'offres (réseaux sociaux, email)

#### 3.1.4 Gestion des candidatures
- ✅ Suivi des candidatures (statut : vue, en attente, acceptée, refusée)
- ✅ Journal d'activité (dates de candidature, relances)
- ✅ Notes personnelles sur chaque offre
- ✅ Historique des candidatures

#### 3.1.5 Notifications
- ✅ Alertes email pour nouvelles offres (selon filtres)
- ✅ Notification dans l'app (push notifications)
- ✅ Fréquence configurable (quotidienne, hebdomadaire)

### Phase 2 - Extensions (À définir)
- Messagerie avec recruteurs
- Matching intelligent (algorithme de recommandation)
- Entretiens vidéo intégrés
- Analyse et conseils de CV
- Forum communautaire

---

## 4. Sources de données

### 4.1 Offres d'emploi
- **Options prioritaires** :
  - API d'agrégateurs (Indeed API, LinkedIn Jobs, Reed.co.uk, etc.)
  - Web scraping de sites majeurs
  - Intégration directe avec partenaires recruteurs
  - Soumission manuelle par recruteurs (phase 2)

### 4.2 Données utilisateur
- Stockage local sécurisé sur la plateforme
- Authentification via SSO (Google, LinkedIn)

---

## 5. Portée géographique

**Phase 1 - MVP** : **INTERNATIONAL** 🌍
- Support multilingue : EN, FR (extensible)
- Offres d'emploi de tous les pays
- Affichage en devise locale (pour v2)

---

## 6. Architecture technique

### 6.1 Stack technologique recommandée

#### Frontend
- **Framework** : **React.js** (moderne, performant)
- **Styling** : Tailwind CSS (rapide à développer)
- **État** : Zustand ou Context API (simple pour solo dev)
- **Requêtes** : TanStack Query (fetch data simplifié)
- **UI Components** : ShadcN/UI ou Shadcn (Tailwind + accessible)

#### Backend - Option A (Recommandée pour solo - Serverless)
- **Runtime** : Node.js 20+
- **Framework** : Express.js (léger) ou Fastify (performant)
- **Base de données** : Supabase PostgreSQL (managed, gratuit départ)
- **Authentication** : Supabase Auth ou Auth0
- **Cache** : Redis Cloud (gratuit tier)
- **Job Queue** : Bull over Redis
- **Hosting** : Vercel (Frontend) + Render/Railway (Backend)

#### Backend - Option B (Alternative légère)
- **Runtime** : Python 3.11+
- **Framework** : FastAPI (très rapide à développer)
- **Base de données** : PostgreSQL via Supabase
- **Hosting** : Render ou Railway
- **Email** : Resend ou Mailgun

#### Infrastructure (Optimisée pour solo)
- **Hosting** : Vercel (Front) + Railway/Render (Backend) - gratuit tier
- **Database** : Supabase PostgreSQL (managed)
- **CI/CD** : GitHub Actions (gratuit)
- **Monitoring** : Sentry (plan gratuit)
- **Email** : Resend ou SendGrid (gratuit tier)

### 6.2 Architecture générale
```
Frontend (Vercel)
    ↓ (API REST)
    ↓
Backend (Railway/Render)
    ↓ 
Database (Supabase PostgreSQL)
    ↓
External APIs (Indeed, LinkedIn, etc.)

---

## 7. Design et UX

### 7.1 Principes de design
- ✅ Mobile-first responsif
- ✅ Interface intuitive et épurée
- ✅ Temps de chargement < 2 secondes
- ✅ Accessibilité WCAG 2.1
- ✅ Mode sombre/clair

### 7.2 Wireframes clés
- Page d'accueil/Dashboard
- Page de recherche et résultats
- Fiche détaillée d'offre
- Tableau de bord (candidatures)
- Profil utilisateur

---

## 8. Sécurité et Conformité

### 8.1 Exigences de sécurité
- ✅ Chiffrement HTTPS/TLS
- ✅ Authentification sécurisée (OAuth 2.0, JWT)
- ✅ Protection contre attaques (CSRF, XSS, SQL Injection)
- ✅ Validation et sanitisation des entrées
- ✅ Gestion sécurisée des données sensibles

### 8.2 Conformité légale
- ✅ RGPD (données personnelles)
- ✅ Mention légale et Conditions d'utilisation
- ✅ Politique de confidentialité
- ✅ Consentement pour notifications et cookies

---

## 9. Modèle économique

À définir selon les objectifs :
- **Gratuit** : Financé par la publicité ou partenariats
- **Freemium** : Fonctionnalités de base gratuites, premium payant
- **Abonnement** : Accès complet payant
- **Commission** : Pourcentage sur les offres/placements

---

## 10. Timeline et jalons

### 📋 Plan de travail SOLO - MVP en 4-8 semaines

#### **Semaine 1 : Setup & Infra** ⚙️
- [ ] Setup GitHub repo + branches (main, dev)
- [ ] Setup Supabase (Database, Auth)
- [ ] Setup Vercel (Frontend) + Railway/Render (Backend)
- [ ] Configuration environment variables
- [ ] Wireframes des pages clés (Figma quick)
- **Livrables** : Repo opérationnel, infra live, schemas DB

#### **Semaine 2 : Backend API Core** 🔧
- [ ] Scaffold Express/FastAPI + structure dossiers
- [ ] Routes d'authentification (signup/login/logout)
- [ ] Models & Migrations DB (users, jobs, applications)
- [ ] Middleware (JWT, CORS, validation)
- [ ] Tests API basic (Postman/REST Client)
- **Livrables** : API Auth fonctionnelle, endpoints CRUD job

#### **Semaine 3 : Intégration Offres d'emploi** 💼
- [ ] Recherche source 1 (ex: Indeed API ou web scraping)
- [ ] Synchronisation jobs → Database (tâche cron)
- [ ] Endpoint GET /jobs avec filtres
- [ ] Tests synchronisation
- **Livrables** : 1000+ offres dans DB, API search fonctionnelle

#### **Semaine 4 : Frontend - Pages principales** 🎨
- [ ] Setup React + Tailwind + Zustand
- [ ] Pages : Landing, Auth (login/signup), Dashboard
- [ ] Composants : JobCard, SearchBar, FilterPanel
- [ ] Intégration API Auth
- **Livrables** : Frontend authentification + landing opérationnels

#### **Semaine 5 : Frontend - Recherche & Résultats** 🔍
- [ ] Page recherche + résultats
- [ ] Filtres dynamiques
- [ ] Pagination
- [ ] Favoris (bookmark)
- **Livrables** : Recherche complète + filtres

#### **Semaine 6 : Candidatures & Notifications** 📝
- [ ] Endpoints POST /applications, GET /applications
- [ ] Status tracking (pending, accepted, rejected)
- [ ] Notifications email (SendGrid/Resend)
- [ ] Dashboard candidatures
- **Livrables** : Gestion candidatures + emails

#### **Semaine 7 : Polish & Tests** 🧪
- [ ] Tests frontend (Jest/React Testing)
- [ ] Tests backend (Supertest)
- [ ] Mobile responsiveness
- [ ] Performance optimization
- [ ] Security review (CORS, Auth, Validation)
- [ ] RGPD compliance (Privacy Policy, TC)
- **Livrables** : Tests ✅, App optimisée

#### **Semaine 8 : Déploiement & Launch** 🚀
- [ ] Deploy frontend Vercel
- [ ] Deploy backend Railway/Render
- [ ] Setup custom domain
- [ ] Monitoring (Sentry)
- [ ] Documentation utilisateur
- [ ] Beta launch ou public launch
- **Livrables** : App en production ✅

---

## 11. Critères de succès

- ✅ Plateforme stable en production
- ✅ Temps de réponse < 1s pour les requêtes
- ✅ 1000+ offres agrégées
- ✅ 100+ utilisateurs inscrits (MVP)
- ✅ Taux de satisfaction utilisateur > 4/5
- ✅ Zéro incident de sécurité

---

## 12. Risques et mitigation

| Risque | Probabilité | Impact | Mitigation |
|--------|-------------|--------|-----------|
| Difficulté à agréger offres | Moyen | Haut | Commencer avec 1-2 sources principales |
| Charge serveur élevée | Moyen | Moyen | Cache, CDN, auto-scaling |
| Données obsolètes | Haut | Moyen | Synchronisation automatique quotidienne |
| Conformité RGPD | Moyen | Haut | Audit légal dès le départ |

---

## 13. 🎯 MVP Optimisé pour SOLO DEV - 4-8 semaines

### Scope réduit pour livraison rapide :

#### ✅ À INCLURE (essentiels)
1. **Auth** : Login/Signup email simple (pas OAuth phase 1)
2. **Recherche** : 1 source offres (Indeed OU web scraping)
3. **Filtres** : 3-4 critères max (secteur, localité, type contrat)
4. **Favoris** : Bookmark offres (simple DB)
5. **Candidatures** : Suivi basique (liste + statut)
6. **Notifications** : Email alertes (optional v1.1)

#### ❌ À DIFFÉRER (phase 2+)
- OAuth (Google, LinkedIn login)
- CV/Portfolio uploader
- Messagerie recruteurs
- Matching IA
- Mobile app native
- Support multilingue (v2)
- Admin panel complet

### 👨‍💻 Tips pour solo dev rapide :
1. **Starter kits** : Utiliser create-react-app ou Vite template
2. **UI Components** : ShadcN/UI (copier-coller, pas installer)
3. **Managed services** : Supabase, Vercel, Railway = zéro infra
4. **Automated tests** : Jest + React Testing Library (coverage 70% min)
5. **CI/CD** : GitHub Actions automatisé
6. **Documentation** : README + API docs via Swagger

---

## 14. Questions clés clarifiées ✅

1. **Géographie** : ✅ International
2. **Timeline** : ✅ MVP en 4-8 semaines  
3. **Équipe** : ✅ Solo dev
4. **Tech** : ✅ React + Node.js/FastAPI
5. **Hébergement** : ✅ Serverless/managed (gratuit tier)

---

## 15. Prochaines étapes

- [ ] Valider/adapter ce cahier de charges
- [ ] Clarifier les questions clés (section 13)
- [ ] Définir les wireframes détaillés
- [ ] Setup repository et infrastructure
- [ ] Commencer développement Phase 1

---

**Document créé le** : 6 mai 2026  
**Version** : 1.0 - MVP
