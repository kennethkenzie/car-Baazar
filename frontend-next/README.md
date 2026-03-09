# Cazoo-style Frontend (Next.js)

Frontend-only UK car marketplace UI built with:

- Next.js App Router (14+)
- TypeScript
- Tailwind CSS
- Radix UI
- TanStack Query
- React Hook Form + Zod
- Recharts

## Setup

```bash
cd frontend-next
npm install
npm run dev
```

Open http://localhost:3000

## Routes

Public:

- `/`
- `/cars`
- `/vans`
- `/cars/[slug]`
- `/dealers`
- `/dealers/[slug]`
- `/sell-my-car`
- `/advice`
- `/advice/[slug]`
- `/login`

Dealer dashboard:

- `/dashboard`
- `/dashboard/inventory`
- `/dashboard/inventory/new`
- `/dashboard/inventory/[id]/edit`
- `/dashboard/enquiries`
- `/dashboard/profile`
- `/dashboard/team`

Admin:

- `/admin`
- `/admin/dealers`
- `/admin/listings`
- `/admin/content`
- `/admin/settings`

## Notes

- All data is mock data in `lib/mock/*`.
- API functions are centralized in `lib/api.ts` and return Promises with simulated latency.
- URL query params drive filters on `/cars` and `/vans`.
- Save search stores current filter state in `localStorage`.
- Login is mock-only. Use `/login` to choose dealer/admin role.
