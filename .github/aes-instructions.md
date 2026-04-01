# AES Build Instructions

This repo is managed by AES v12.

## Stack
- Next.js (App Router)
- Convex (backend + database)
- Clerk (auth + orgs)
- Tailwind CSS
- Vercel (deploy)

## Conventions
- All Convex queries filter by orgId
- All mutations call audit.log
- All routes under /app are protected by Clerk middleware
- Feature code lives under app/<feature-slug>/
- Convex functions live under convex/<feature-slug>/
- Components live under components/<feature-slug>/
- Tests live under tests/<feature-slug>/

## App: Team Recognition and Appreciation Tool
