# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Artifacts

### Sai Fabrication (react-vite) — `/`
E-commerce website for a metal fabrication workshop.

**Pages:**
- `/` — Home (hero, stats, featured products, services, about, testimonials)
- `/products` — Product listing with search + category filter
- `/products/:id` — Product detail with add to cart
- `/cart` — Shopping cart with quantity controls and order summary
- `/login` — Customer + Admin login (demo admin credentials shown)
- `/contact` — Contact form + shop info
- `/admin/admin1` — Admin 1 dashboard (full product CRUD, orders, customers, analytics)
- `/admin/admin2` — Admin 2 dashboard (order management, customers, view-only products)

**Admin Demo Credentials:**
- Admin 1: `admin1@sai.com` / `admin123`
- Admin 2: `admin2@sai.com` / `admin123`

**Tech:** React + Vite, Tailwind CSS, Wouter routing, Context API for cart

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
