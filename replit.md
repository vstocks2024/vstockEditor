# VStock Web App

A Next.js stock media platform with Supabase auth, Razorpay payments, and Flowbite/Tailwind UI. Migrated from Vercel to Replit.

## Architecture

- **Framework**: Next.js 16 (App Router, Turbopack disabled for Replit compat)
- **Auth & Database**: Supabase (via `@supabase/ssr`)
- **Payments**: Razorpay
- **UI**: Tailwind CSS v4, Flowbite React, Radix UI, Lucide, React Icons
- **Canvas/Editor**: Fabric.js
- **Package Manager**: pnpm

## Key Directories

- `src/app/` — Next.js App Router pages and layouts
- `src/app/api/` — API route handlers (server-side)
- `src/actions/` — Next.js Server Actions
- `src/components/` — Shared UI components
- `src/context/` — React context providers
- `src/lib/` — Library utilities (Supabase clients, etc.)
- `src/utils/` — General utilities
- `src/functions/` — Business logic functions
- `src/middleware.ts` — Supabase session middleware (runs on Edge)

## Replit Setup

- Dev server runs on port 5000 bound to `0.0.0.0` (required for Replit preview)
- `pnpm run dev` starts the development server
- Auth callback URL (`NEXT_PUBLIC_REDIRECT_DOMAIN_CALLBACK`) is set to the Replit dev domain
- `allowedDevOrigins` configured in `next.config.ts` to allow Replit's proxied preview iframe

## Environment Variables

All set via Replit's environment variable system (shared environment):
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project credentials
- `SUPABASE_SERVICE_ROLE_KEY` / `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` — Supabase admin key
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` / `NEXT_PUBLIC_RAZORPAY_KEY` — Razorpay payment keys
- `NEXT_PUBLIC_SUPABASE_BUCKET_NAME` — Storage bucket name (`vstock.bucket.1`)
- `NEXT_PUBLIC_SUPABASE_IMAGE_URL` / `NEXT_PUBLIC_SUPABASE_VECTOR_PATH` / `NEXT_PUBLIC_SUPABASE_OBJECT_PATH` — Storage URLs
- `NEXT_PUBLIC_SUPABASE_STORAGE_*_FOLDER` — Storage folder names for vectors, images, videos, assets
- `NEXT_PUBLIC_USD_INR_RATE` — Exchange rate config
- `NEXT_PUBLIC_PLACEHOLDER_URL` / `NEXT_PUBLIC_HOME_PLACEHOLDER_URL` — Placeholder image URLs
- `NEXT_PUBLIC_REDIRECT_DOMAIN_CALLBACK` — OAuth callback URL (points to Replit dev domain)
