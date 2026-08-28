# LifeHub 2.0 🌟

> **A holistic, intentional personal life operating system** unifying Finance, Education, Health, Social Connections, Goals, and AI Guidance.

[![Vercel Deployment](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)](https://vercel.com)
[![Render Deployment](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render)](https://render.com)
[![Google Gemini](https://img.shields.io/badge/AI-Gemini%203.7%20Flash-4285F4?logo=google)](https://aistudio.google.com)

---

## 📁 Repository Structure

```text
lifehub/
│
├── backend/                      # 🐍 Python Flask Backend
│   ├── app/
│   │   ├── __init__.py           # Flask App Factory & Route Registration
│   │   ├── extensions.py         # SQLAlchemy, CORS, Migrate
│   │   │
│   │   ├── api/                  # Modular Blueprint Endpoints
│   │   │   ├── __init__.py
│   │   │   ├── auth.py           # Authentication & User Sessions
│   │   │   ├── dashboard_api.py  # Overview & LifeScore metrics
│   │   │   ├── health.py         # Health, Sleep & Workout telemetry
│   │   │   ├── finance.py        # Budgets, Expenses & Transactions
│   │   │   └── ai.py             # Gemini 3.7 Flash AI endpoints
│   │   │
│   │   ├── models/               # Database ORM Models
│   │   │   ├── __init__.py
│   │   │   ├── user.py           # User table schema
│   │   │   ├── health.py         # Health metric logs
│   │   │   ├── transaction.py    # Expense & Income ledger
│   │   │   └── savings_goal.py   # Target funds & milestones
│   │   │
│   │   ├── routes/               # General routing
│   │   ├── services/             # Gemini AI Service client
│   │   └── utils/                # Helpers and formatters
│   │
│   ├── migrations/               # Database migrations folder
│   ├── instance/                 # SQLite database storage (lifehub.db)
│   ├── tests/                    # Unit tests (test_api.py)
│   ├── config.py                 # Configuration classes (Dev / Prod)
│   ├── requirements.txt          # Python dependencies
│   └── run.py                    # Flask development server launcher
│
├── frontend/                     # ⚛️ React 19 + Tailwind CSS Frontend
│   ├── public/                   # Static icons & assets
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   ├── components/           # UI modules (Finance, Health, Academics, Goals, etc.)
│   │   ├── pages/                # High-level view views (DashboardPage)
│   │   ├── layouts/              # MainLayout wrapper (Sidebar + Header + Background)
│   │   ├── context/              # AppContext & state providers
│   │   ├── services/             # API client calls (apiService)
│   │   ├── hooks/                # Custom React hooks (useLocalStorage)
│   │   ├── utils/                # Audio, confetti, export, storage helpers
│   │   ├── assets/               # Responsive Light/Dark wallpapers
│   │   ├── App.jsx               # Application shell
│   │   ├── main.jsx              # React DOM entry
│   │   └── index.css             # Tailwind styling & animations
│   │
│   ├── index.html                # Single Page App Entry Point
│   ├── package.json              # Node dependencies & build scripts
│   ├── vite.config.js            # Vite build & backend proxy config
│   └── eslint.config.js          # ESLint rules
│
├── .env.example                  # Environment variable reference
├── .gitignore                    # Ignored artifacts
├── DEPLOYMENT.md                 # Complete GitHub, Local, Vercel & Render Guide
└── README.md                     # Project overview & documentation
```

---

## 🚀 Quick Local Setup

### 1. Run Backend (Python Flask)
```bash
cd backend
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py                   # Starts on http://127.0.0.1:5000
```

### 2. Run Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev                     # Starts on http://localhost:3000
```

---

## 🌐 Deploy to Vercel & Render

For complete step-by-step instructions on deploying the **Frontend to Vercel** and the **Backend to Render**, see [DEPLOYMENT.md](DEPLOYMENT.md).
