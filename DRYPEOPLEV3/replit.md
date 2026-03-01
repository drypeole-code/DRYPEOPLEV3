# DRY PEOPLE - Streetwear Brand Website

## Overview
A React-based streetwear brand website for "DRY PEOPLE" with a bold, street-authentic aesthetic. Built with Vite, React, TypeScript, and Tailwind CSS with shadcn/ui components.

## Project Architecture
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui (Radix UI primitives)
- **Routing**: React Router DOM v6
- **State Management**: TanStack React Query
- **Package Manager**: npm (originally pnpm)

## Project Structure
```
frontend/
  src/
    components/     # Reusable components (Navbar, Footer, ProductCard, ui/)
    pages/          # Route pages (Index, Catalog, ProductDetail, AuthCallback, AuthError)
    data/           # Static data (products)
    hooks/          # Custom hooks (use-toast, use-mobile)
    lib/            # Utilities (utils, config, api)
  public/           # Static assets
  vite.config.ts    # Vite configuration (port 5000, all hosts allowed)
```

## Key Configuration
- Dev server runs on port 5000 (0.0.0.0)
- All hosts allowed for Replit proxy compatibility
- Static deployment builds to `frontend/dist`
- API proxy configured for `/api` routes to localhost:8000 (no backend currently)

## Recent Changes
- 2026-02-22: Initial import and Replit environment setup
  - Configured Vite for port 5000 with allowedHosts
  - Removed @metagptx platform-specific plugins
  - Created missing shadcn/ui components (button, sonner, tooltip, toast)
  - Fixed AuthCallback.tsx (was truncated during import)
  - Set up static deployment
