# Intelligent School ERP

**A full-stack MERN school-management platform with six role-based dashboards, an official Tunisian bulletin engine, one-tap attendance, tuition tracking, an AI parent chatbot and explainable dropout-risk scoring.**

[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docker.com/)

## Overview

This is a standalone full-stack engineering project — not tied to a particular internship. The frontend is an interactive React prototype with realistic seeded school data; the backend is a real Express/Mongoose API covering the same domain. Run the API for the full stack, or use the frontend alone in **demo mode** (all data lives in `src/data/mockData.js`).

## Architecture

```mermaid
flowchart LR
    subgraph Client["React 19 SPA (Vite + Tailwind v4)"]
        LOGIN[Login / role switcher]
        DASH[6 role dashboards]
        CHAT[Parent chatbot widget]
        CHARTS[Recharts analytics]
    end

    subgraph API["Express REST API"]
        AUTH[JWT auth + RBAC guard]
        CRUD[Students / Classes / Grades / Invoices]
        BUL["Bulletin engine<br/>subject coefficients"]
        ATT[One-tap attendance]
        RISK[Explainable risk score]
        BOT[Intent-based chatbot]
    end

    DB[(MongoDB)]
    Client -->|/api| AUTH --> CRUD
    AUTH --> BUL & ATT & RISK & BOT
    CRUD <--> DB
```

## Six roles & permissions

| Role | Scope |
|---|---|
| **Admin** | Users, roles, school settings, full statistics |
| **Director** | School-wide analytics, bulletins, budgets |
| **General Supervisor** | Discipline, attendance overview, all classes |
| **Floor Supervisor** | Assigned floor, attendance validation, incident follow-up |
| **Teacher** | Own subjects, grade entry, one-tap attendance, class view |
| **Student / Parent** | Own grades, attendance, tuition and chatbot |

## Features

- **Bulletin engine** — weighted subject averages (`coefficient`), 20-point scale, mention bands (`Insuffisant` → `Très bien`), class rank, term selection. See `backend/src/services.js::buildBulletin`.
- **One-tap attendance** — a single `POST /api/attendance` upserts a full day of sessions per student; supports `present / absent / late / excused`.
- **Tuition** — invoices with partial payments, due dates and `unpaid / partial / paid / overdue` status.
- **AI parent chatbot** — deterministic intents over live school data (attendance, grades, tuition, risk); optional OpenAI hook via `OPENAI_API_KEY`.
- **Dropout risk** — explainable weighted score (absence rate, grade trend, unpaid tuition, suspension) with a band and human-readable reasons. No opaque model: supervisors can see *why* a flag was raised.

## Database schema

```mermaid
erDiagram
    USER ||--o| STUDENT : "parent of"
    CLASSROOM ||--o{ STUDENT : "enrolls"
    STUDENT ||--o{ GRADE : "receives"
    SUBJECT ||--o{ GRADE : "graded in"
    STUDENT ||--o{ ATTENDANCE : "recorded"
    STUDENT ||--o{ INVOICE : "owes"
    STUDENT ||--o{ BULLETIN : "issued"
    STUDENT ||--o{ RISK_ASSESSMENT : "evaluated"
    USER ||--o{ CONVERSATION : "chats"
```

## API reference

All routes are prefixed with `/api`. Except `/health` and `/auth/login|register`, every route requires `Authorization: Bearer <token>`.

| Group | Method | Path | Roles |
|---|---|---|---|
| Health | `GET` | `/health` | public |
| Auth | `POST` | `/auth/register`, `/auth/login` | public |
| Auth | `GET` | `/auth/me` | all |
| Dashboard | `GET` | `/dashboard` | staff |
| Users | `GET` | `/users` | admin, director, general supervisor |
| Students | `GET/POST` | `/students` | read all / write managers |
| Students | `GET/PUT` | `/students/:id` | read all / write managers |
| Classes | `GET/POST` | `/classes` | read all / write managers |
| Subjects | `GET/POST` | `/subjects` | read all / write managers |
| Grades | `GET/POST` | `/grades` | read all / teacher+ |
| Attendance | `GET/POST` | `/attendance` | read all / teacher+ |
| Invoices | `GET/POST` | `/invoices` | read all / write managers |
| Invoices | `POST` | `/invoices/:id/pay` | managers |
| Bulletins | `GET` | `/bulletins` | all |
| Bulletins | `POST` | `/bulletins/generate` | managers |
| Risk | `GET` | `/risks` | staff |
| Risk | `POST` | `/risks/:id/compute` | staff |
| Chatbot | `POST/GET` | `/chatbot/ask`, `/chatbot/history` | all |

## Screenshots / demo

Screenshots can be added under [`docs/screenshots/`](docs/screenshots/) (empty in this repository). To see the UI today:

```bash
cd frontend && npm install && npm run dev
# http://localhost:5173 — use the one-click role switcher on the login page
```

## Quick start

### Docker (whole stack)

```bash
cp backend/.env.example backend/.env   # set JWT_SECRET
docker compose up --build
# Frontend: http://localhost   API: http://localhost:5000/api/health
docker compose exec backend npm run seed    # optional demo data
```

### Local

```bash
# backend
cd backend && npm install
cp .env.example .env
npm run seed          # needs MongoDB running locally
npm run dev

# frontend (new terminal)
cd frontend && npm install
cp .env.example .env
npm run dev
```

**Demo accounts** (after seeding): `admin@esprit.tn`, `directeur@esprit.tn`, `surveillant_general@esprit.tn`, `surveillant@esprit.tn`, `professeur@esprit.tn`, `eleve@esprit.tn` — password `password123`.

## Project structure

```
Intelligent-School-ERP/
├── frontend/          React 19 + Vite + Tailwind v4 prototype (existing UI)
│   └── src/           pages, dashboards, chatbot, mock data
├── backend/           Express + Mongoose API
│   └── src/           config, models, middleware, services, controllers, routes, seed
├── docker-compose.yml mongo + backend + frontend
└── docs/screenshots/
```

## Roadmap

- [ ] Wire the demo UI to `VITE_API_URL` instead of mock data
- [ ] Automated bulletin PDF export
- [ ] Real ML dropout model with explainability layer (currently rule-based)
- [ ] Push notifications for tuition deadlines

## Contact

[Mohamed Koussay Ben Messadi](https://github.com/koussay-messaadi) · mohamedkoussay.benmessadi@esprit.tn
