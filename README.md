# MediVoice Web

AI-powered voice agent interface and clinic management dashboard for medical and dental practices.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI & Styling:** React 19, Tailwind CSS, Lucide React, Base UI, Framer Motion, GSAP
- **Data & Tables:** TanStack Table, Recharts
- **Auth & Backend Integration:** Supabase SSR, Stripe

## Project Structure

```
MediVoice/
├── src/
│   ├── app/           # Next.js App Router (pages, layouts, auth, dashboard)
│   ├── components/    # Reusable UI components & shadcn primitives
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions & Supabase clients
│   └── modules/       # Domain modules (landing, clinics, calls, billing)
├── public/            # Static assets
├── backend-api/       # Backend API services & Prisma migrations (standalone)
├── components.json    # shadcn/ui configuration
├── next.config.ts     # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Project dependencies & scripts
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and set your values:

```bash
cp .env.example .env.local
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Starts Next.js development server at http://localhost:3000
- `npm run build` — Builds the application for production
- `npm run start` — Runs the production build
- `npm run lint` — Runs ESLint checks
- `npm run typecheck` — Runs TypeScript compiler checks without emitting files

## Backend API

The original backend services, Prisma schemas, and scripts are preserved in the [`backend-api/`](./backend-api) directory.
