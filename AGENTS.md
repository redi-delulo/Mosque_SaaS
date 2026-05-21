# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This is a **Next.js 16** (App Router, Turbopack) prayer display screen application for mosques. It has no database — data comes from either an external Mosque API or directly from Google Sheets.

### Quick Reference

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Lint | `npx eslint . --ext .ts,.tsx,.js,.jsx` |
| Test | `npm test` |
| Build | `npm run build` |

### Important Gotchas

1. **`next lint` does not exist in Next.js 16.** Use `npx eslint . --ext .ts,.tsx,.js,.jsx` directly.

2. **Google Sheets credentials in `.env.local` must be empty for local dev.** If `ADMIN_GOOGLE_SA_PRIVATE_KEY` and `ADMIN_GOOGLE_SA_EMAIL` are set to any non-empty value (even dummy placeholders), the app will bypass the mock API and attempt to use Google Sheets directly, causing OpenSSL errors. Keep them empty to use the mock API at `http://localhost:3000/api/example-mosque`.

3. **Dev server startup:** After `npm run dev`, the server is ready in ~300ms (Turbopack). The first page load takes ~5s due to SSR compilation.

4. **`.env.local` setup:** Copy from `.env.local.example` — the defaults use the built-in mock API endpoint which returns example prayer times for East London Mosque.

5. **No external services required:** The mock API (`/api/example-mosque`) serves complete example data. No database, Redis, Docker, or external API access is needed for local development.
