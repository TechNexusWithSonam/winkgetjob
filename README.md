# 🚀 WinkGetJob – Freelance Hiring & Job Marketplace

### Connecting Businesses with Skilled Freelancers

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://winkgetjob.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## 📌 Overview

**WinkGetJob** is a modern freelance hiring and job marketplace platform designed to connect businesses with talented freelancers.

The platform provides an integrated ecosystem where employers can publish job opportunities, evaluate proposals, hire freelancers, manage projects, track working hours, and process payments through an escrow-based workflow.

Freelancers can discover opportunities, submit applications, manage projects, track their working hours, communicate with employers, and manage their earnings.

The platform also includes dedicated administration portals for managing users, transactions, disputes, and platform operations.

## ✨ Key Features

### 👨‍💻 Freelancer / Job Seeker Portal
- Personalized dashboard
- Browse and search job opportunities
- Apply for jobs and submit proposals
- Manage active projects
- Work-time tracking system
- Periodic work screenshots
- Earnings and withdrawal management
- Messaging and notifications
- Profile and portfolio management
- Reviews and ratings

### 🏢 Employer Portal
- Employer dashboard and analytics
- Create, edit, and manage job postings
- Review freelancer applications and proposals
- Hire and manage freelancers
- Monitor project progress
- Review work-tracking sessions and screenshots
- Fund escrow and manage payments
- Manage transactions and project reviews
- Messaging and profile settings

### 🛡️ Admin Portal
- Dashboard and platform monitoring
- User management
- Dispute management
- Payment and transaction monitoring
- Reports and operational management

### ⚙️ Super Admin Portal
- Complete platform administration
- Admin and user management
- Escrow release and refund management
- Payment transaction monitoring
- Content management
- Category and company management
- Audit logs and platform settings
- Feature flags and system controls

## ⭐ Standout Feature – Work Tracking System

One of the key capabilities of WinkGetJob is its freelancer work-tracking system.

- Start, pause, resume, and stop work sessions.
- Track working time on active projects.
- Capture periodic screenshots during active sessions.
- Maintain work-session records.
- Allow employers to review and approve or reject tracked sessions.
- Display active tracking status through a global tracking interface.

Screenshots are captured at configured 30-second intervals while tracking is active.

## 🏗️ System Architecture

WinkGetJob uses a frontend-backend architecture with a Backend-for-Frontend (BFF) proxy layer.

```text
                 CLIENT / BROWSER
                        |
                        |
              React 19 + Tailwind CSS
                        |
                        |
                Next.js 16 App
                  App Router
                        |
           +------------+------------+
           |            |            |
        Public       Middleware    API Routes
        Pages        Route Guards   / BFF Proxy
           |            |            |
           +------------+------------+
                        |
                  HTTP / REST API
                        |
                        |
                 WINKGET BACKEND
                        |
          +-------------+-------------+
          |             |             |
       Freelancer    Employer      Admin
          |             |             |
          +-------------+-------------+
                        |
                Database & Services
```

### Architecture Highlights

- Next.js App Router architecture
- Server-side rendering and React Server Components
- API proxy layer for backend communication
- JWT-based authentication
- HttpOnly cookie-based session management
- Automatic token refresh through the proxy layer
- Role-based route protection
- Separated frontend and backend services

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend Framework | Next.js 16 |
| UI Library | React 19 |
| Programming Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Backend Integration | REST APIs |
| Authentication | JWT, HttpOnly Cookies |
| API Architecture | BFF / API Proxy |
| Work Tracking | html-to-image, html2canvas |
| Development Tools | ESLint, Git, GitHub |
| Deployment | Vercel |

## 👥 Platform Roles

| Role | Responsibilities |
|---|---|
| Freelancer | Discover jobs, apply, manage projects and earnings |
| Employer | Post jobs, hire freelancers and manage payments |
| Admin | Manage users, disputes and platform operations |
| Super Admin | Control platform configuration and administration |

## 📂 Project Structure

```text
winkgetjob/
│
├── app/
│   ├── components/
│   ├── dashboard/
│   ├── employer/
│   ├── admin/
│   ├── super-admin/
│   ├── jobs/
│   ├── freelancers/
│   ├── employers/
│   ├── api/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── lib/
│   ├── proxy.ts
│   ├── hooks/
│   ├── user/
│   ├── employer/
│   ├── admin/
│   ├── super-admin/
│   └── workTracking/
│
├── docs/
├── public/
├── middleware.ts
├── next.config.ts
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- Git
- Access to the WinkGetJob backend service for full application functionality

### 1. Clone Repository

```bash
git clone https://github.com/TechNexusWithSonam/winkgetjob.git
```

### 2. Navigate to Project

```bash
cd winkgetjob
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
BACKEND_URL=http://localhost:5000
```

For production, configure the backend URL provided by the deployment environment.

### 5. Start Development Server

```bash
npm run dev
```

Open:

http://localhost:3000

## 🚀 Production Build

Build the application:

```bash
npm run build
```

Start production server:

```bash
npm start
```

Run lint checks:

```bash
npm run lint
```

## 🔐 Authentication & Security

The application implements a role-based authentication architecture.

- JWT-based authentication
- HttpOnly session cookies
- Role-specific authentication sessions
- Middleware-based protected routes
- Backend API proxy for authenticated requests
- Automatic token refresh handling
- Separate access controls for different platform roles

## 🌐 Live Project

**Live Website:** https://winkgetjob.vercel.app

## 👨‍💻 Developer

**Sonam Jaiswal**

Full Stack Developer

Specializing in building modern web applications, scalable backend integrations, interactive dashboards, and business-oriented software solutions.

- 🌐 Portfolio: https://sonam-jaiswal.vercel.app
- 💼 LinkedIn: https://www.linkedin.com/in/sonam-jaiswal-714668235
- 💻 GitHub: https://github.com/TechNexusWithSonam

## 🎯 Project Goals

WinkGetJob aims to simplify freelance hiring by bringing job discovery, recruitment, project management, work tracking, communication, and payment workflows into one platform.

The project demonstrates practical implementation of modern frontend architecture, API integration, authentication, role-based access control, and complex business workflows.

---

**Built with ❤️ using Next.js, React, TypeScript and modern web technologies.**
