# PortSight — Project Portfolio Management Dashboard

**PortSight** is a full-stack web application for managing and monitoring a portfolio of projects. It provides real-time dashboards, risk analysis, project health tracking, decision logging, and AI-powered project simulation — all in one place.

> **Live Demo:** [https://port-sight.vercel.app](https://port-sight.vercel.app)

---

## Screenshots

### Dashboard Overview
![Dashboard](Screenshots/ss1.png)

### Project List
![Project List](Screenshots/ss2.png)

### Risk Overview
![Risk Overview](Screenshots/ss3.png)

### Decision Log
![Decision Log](Screenshots/ss4.png)

### Project Ranking
![Project Ranking](Screenshots/ss5.png)

---

## Features

- **Portfolio Dashboard** — Bird's-eye view of all projects with health scores, budget utilization, and status breakdown
- **Project Management** — Create, view, and track projects with detailed timelines and budgets
- **Risk Heatmap** — Visual probability × impact matrix for identifying high-risk projects
- **Decision Log** — Governance audit trail for all project decisions (Continue, Pause, Stop, Accelerate, Replan)
- **Project Ranking** — Weighted scoring system to prioritize projects by strategic value, health, and risk
- **Project Simulator** — AI-powered what-if analysis to predict project outcomes
- **Authentication** — Secure JWT-based login/register with role-based access (Admin, Executive, Portfolio Manager, Project Manager)

---

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| TypeScript | Type Safety |
| Vite 7 | Build Tool |
| Tailwind CSS 3 | Styling |
| Recharts | Charts & Visualizations |
| React Router DOM 7 | Routing |
| Axios | HTTP Client |
| Lucide React | Icons |

### Backend
| Technology | Purpose |
|------------|---------|
| Express 5 | Web Framework |
| TypeScript | Type Safety |
| Prisma ORM | Database Access |
| PostgreSQL | Database |
| JSON Web Tokens | Authentication |
| bcryptjs | Password Hashing |

### Deployment
| Service | Component |
|---------|-----------|
| Vercel | Frontend Hosting |
| Render | Backend Hosting |
| Render PostgreSQL | Production Database |

---

## Project Structure

```
PortSight-main/
├── portsight-backend/
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   ├── src/
│   │   ├── index.ts               # Express server entry point
│   │   ├── middleware/
│   │   │   └── auth.ts            # JWT authentication middleware
│   │   └── routes/
│   │       ├── authRoutes.ts      # Login & Register endpoints
│   │       └── projectRoutes.ts   # Project CRUD & seed endpoints
│   ├── package.json
│   └── tsconfig.json
│
├── portsight-frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.ts             # Axios API client
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── charts/
│   │   │   │   ├── RiskHeatmap.tsx
│   │   │   │   └── ValueRiskBubbleChart.tsx
│   │   │   ├── common/
│   │   │   │   ├── StatCard.tsx
│   │   │   │   └── StatusBadge.tsx
│   │   │   ├── intelligence/
│   │   │   │   └── ProjectSimulator.tsx
│   │   │   └── layout/
│   │   │       ├── MainLayout.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       └── Topbar.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx     # Auth state management
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.tsx
│   │   │   │   └── Register.tsx
│   │   │   ├── dashboard/
│   │   │   │   ├── DecisionLog.tsx
│   │   │   │   ├── PortfolioDashboard.tsx
│   │   │   │   ├── ProjectRanking.tsx
│   │   │   │   └── RiskOverview.tsx
│   │   │   └── projects/
│   │   │       ├── ProjectDetails.tsx
│   │   │       └── ProjectList.tsx
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── Screenshots/
│   ├── ss1.png
│   ├── ss2.png
│   ├── ss3.png
│   ├── ss4.png
│   └── ss5.png
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **PostgreSQL** (local via Docker or cloud)
- **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/RaynishaJain/PortSight.git
cd PortSight
```

### 2. Backend Setup

```bash
cd portsight-backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/portsight"
DIRECT_URL="postgresql://user:password@localhost:5432/portsight"
JWT_SECRET="your-secret-key"
FRONTEND_URL="http://localhost:5173"
```

Push the database schema and start the server:

```bash
npx prisma db push
npm run dev
```

The backend runs on **http://localhost:5000**.

### 3. Frontend Setup

```bash
cd portsight-frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:5173**.

### 4. Seed the Database

Register a user, then call the seed endpoint:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@portsight.com","password":"Admin123!","role":"PORTFOLIO_MANAGER"}'

# Use the returned token to seed
curl http://localhost:5000/api/projects/master-seed \
  -H "Authorization: Bearer <your-token>"
```

---

## API Endpoints

### Authentication (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user (requires token) |

### Projects (Protected — requires JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create a new project |
| GET | `/api/projects/:id` | Get project details |
| POST | `/api/projects/:id/decisions` | Add a decision to a project |
| GET | `/api/projects/global/decisions` | Get all decisions |
| GET | `/api/projects/master-seed` | Seed database with sample data |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check if backend is running |

---

## Deployment

### Frontend (Vercel)
1. Import the GitHub repo on [Vercel](https://vercel.com)
2. Set **Root Directory** to `portsight-frontend`
3. Add env var: `VITE_API_URL` = `https://your-backend-url.onrender.com/api`
4. Deploy

### Backend (Render)
1. Create a new **Web Service** on [Render](https://render.com)
2. Set **Root Directory** to `portsight-backend`
3. **Build Command**: `npm install --include=dev && npm run build`
4. **Start Command**: `npm start`
5. Add env vars: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `FRONTEND_URL`
6. Create a **PostgreSQL** database and link it

---

## Environment Variables

### Backend
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `DIRECT_URL` | Direct PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `FRONTEND_URL` | Frontend URL for CORS (e.g., `https://port-sight.vercel.app`) |
| `PORT` | Server port (default: 5000) |

### Frontend
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL (e.g., `https://your-backend.onrender.com/api`) |

---

## License

ISC

---

Built with React, Express, Prisma & PostgreSQL.
