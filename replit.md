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

## Canvas Editor

The Fabric.js canvas editor is fully implemented and accessible at `/pages/editor/new` and `/pages/editor/[id]`.

### Key files
- `src/hooks/useFabricEditor.ts` — Core Fabric.js editor hook (undo/redo, shapes, text, image, drawing, alignment, grouping, layers, zoom, export, grid/snap, keyboard shortcuts)
- `src/app/pages/editor/_components/EditorApp.tsx` — Main editor layout component
- `src/app/pages/editor/_components/EditorCanvas.tsx` — Canvas mount (callback ref pattern for cross-component ref sharing)
- `src/app/pages/editor/_components/EditorToolbar.tsx` — Top toolbar
- `src/app/pages/editor/_components/LeftPanel.tsx` — Shapes/text/image/draw/bg tabs
- `src/app/pages/editor/_components/PropertiesPanel.tsx` — Object properties right panel
- `src/app/pages/editor/_components/LayersPanel.tsx` — Layer management panel
- `src/app/pages/editor/_components/EditorStatusBar.tsx` — Bottom status bar

### Canvas fix notes
- Used callback ref in EditorCanvas to forward the `canvasRef` from the hook to the canvas element across component boundaries
- The canvas wrapper uses `width: max-content` + `minWidth: 100%` with inner `margin: auto` to properly center large canvases in the scroll area (avoids the flexbox overflow clipping bug)
- Added `background: white` CSS on the canvas element itself so it's visible before Fabric.js initializes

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
