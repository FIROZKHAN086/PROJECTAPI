<div align="center">

# ⚡ ProjectAPI & Developer Command Center
### *A Full-Stack Project Management Platform, Headless API, & Global Edge Toolkit*

[![Next.js 16](https://img.shields.io/badge/Next.js_16-App_Router-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Express 5](https://img.shields.io/badge/Express_5-TypeScript-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma 7](https://img.shields.io/badge/Prisma_7-PostgreSQL-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-UI/UX-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Spring_Physics-F43F5E?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## 🌟 About The Project

**ProjectAPI** is an enterprise-grade full-stack project management platform and developer API toolkit. It empowers developers, creators, and teams to manage projects, generate secure API keys, inspect live REST endpoints, and hydrate modern web applications from a single, high-performance dark-themed dashboard.

Featuring a cinematic marketing landing page, interactive API playgrounds, zero-migration schemas, and sub-15ms global edge responses, ProjectAPI bridges the gap between powerful backend infrastructure and gorgeous, frictionless user interfaces.

---

## 📂 Repository Architecture

```text
.
├── frentent/     # Next.js 16 Frontend (App Router, Tailwind CSS 4, GSAP, Framer Motion)
├── backend/      # Express 5 API (TypeScript, Prisma 7, PostgreSQL, Redis, ImageKit)
└── README.md
```

---

## 🚀 Core Features & Capabilities

### 🎨 Frontend (`frentent/`)
- **Cinematic Landing Experience**: Animated 3D hero sections, immersive horizontal scroll journey, dynamic stats counters, and interactive API test runners.
- **Developer Command Center & Dashboard**:
  - **Overview**: Live analytics, animated stats counters, and recent activity streams.
  - **Projects Management**: Advanced search, filtering, custom fields, and CRUD workflows with strict validation.
  - **API Keys**: Secure key generation, rate-limit visibility, and one-click copy.
  - **API Data / Playground**: Request runner with JSON, table, and grid response views.
  - **Support & Docs**: Integrated ticketing system and comprehensive documentation.
- **Secure Routing & Auth**: Cookie-based sessions (`authToken`) protected via Next.js proxy middleware.

### ⚙️ Backend (`backend/`)
- **Robust REST API**: Built with **Express 5**, **TypeScript**, and **Prisma 7** on **PostgreSQL**.
- **Enterprise Security**: JWT authentication with bcrypt, secure HTTP-only cookies, Zod schema validation, Helmet, CORS, and rate limiting.
- **Asset Acceleration**: Automated image transformations and uploads via **ImageKit**.
- **High-Performance Caching**: **Redis** integration for lightning-fast cache invalidation and session management.

---

## 🛠️ Complete Tech Stack

| Layer | Technology & Tools |
| :--- | :--- |
| **Frontend UI / UX** | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, shadcn/ui |
| **State Management** | Redux Toolkit, TanStack Query |
| **Animation & Motion** | GSAP (ScrollTrigger), Framer Motion, Lenis Smooth Scroll, Lucide React |
| **Backend API** | Express 5, TypeScript, Prisma 7, PostgreSQL, Redis, Zod |
| **Storage & Security** | ImageKit CDN, JWT + bcrypt, cookie-based sessions |

---

## 📦 Getting Started & Installation

### Prerequisites
- **Node.js**: v20 or higher
- **PostgreSQL**: Running instance or local database
- **Redis**: Running instance for caching

### 1. Database & Backend Setup (`backend/`)
```bash
cd backend
npm install
cp .env .env.local        # Fill in DATABASE_URL, JWT_SECRET, REDIS_URL, etc.
npx prisma migrate dev    # Initialize PostgreSQL schema
npm run dev               # Starts API server on http://localhost:5000
```

### 2. Frontend Setup (`frentent/`)
```bash
cd frentent
npm install
# Create .env.local with:
# NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
npm run dev               # Starts Next.js app on http://localhost:3000
```

---

## 🔐 Environment Variables Reference

### **`frentent/.env.local`**
| Key | Description | Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_BACKEND_URL` | Base URL of the Express API | `http://localhost:5000` |
| `NEXT_PUBLIC_ENV` | Application environment | `development` |

### **`backend/.env`**
| Key | Description |
| :--- | :--- |
| `PORT` | API listen port (e.g. `5000`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret signing key for JWT access tokens |
| `REDIS_URL` | Redis connection URL |
| `FRONTEND_URL` | Allowed CORS origin |
| `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, `IMAGEKIT_URL_ENDPOINT` | Media upload configuration |

---

## 🛡️ Routing & Authentication Flow
- **Protected Routes**: Gated by `frentent/proxy.ts` (Next 16 proxy middleware). Unauthenticated requests redirect to `/login?auth=login&next=<path>`.
- **Public Routes**: `/`, `/docs`, `/login`, `/contact`, `/about`.
- **Session Handling**: Stored securely in `authToken` cookies and synced with client state.

---

## 📄 License
All rights reserved © 2026 **ProjectAPI**. Crafted for elite developer workflows.
