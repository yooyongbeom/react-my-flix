# MYFLIX

A Netflix-style movie app built to relearn React with the modern stack.
Movie data comes from [TMDB](https://www.themoviedb.org/). Login runs against a mock auth server (MSW) that issues real JWTs, so the app works without a backend.

## Tech Stack

| Area | Tools |
| --- | --- |
| Build | Vite 8, TypeScript 6, React 19, React Compiler |
| Styling | Tailwind CSS v4, `clsx` + `tailwind-merge` (`cn()`) |
| Routing | TanStack Router (file-based, `loader` / `beforeLoad`) |
| Server state | TanStack Query v5 (`queryOptions`, Devtools) |
| Client state | Zustand 5 (`persist` for favorites, in-memory auth) |
| Forms & validation | react-hook-form + zod 4 (forms and API responses) |
| Mock backend | MSW 3 + jose (JWT signing and verification) |
| Animation | motion (Day 7, not installed yet) |

## Progress

- [x] Day 1 - Home page with dummy data (Vite, Tailwind)
- [x] Day 2 - Search form and profile avatar (React 19)
- [x] Day 3 - Page routing (TanStack Router)
- [x] Day 4 - Real movie data (TanStack Query)
- [x] Day 5 - Favorites list (Zustand)
- [ ] Day 6 - Login with JWT (react-hook-form, zod, MSW)
  - [x] Mock auth server (`mocks/auth.ts`): login, refresh with rotation, logout, Bearer guard, `/api/me`
  - [x] Auth store with the access token in memory only (`store/auth.ts`)
  - [x] Login / refresh / logout logic (`lib/auth.ts`) and Bearer API client with one retry on 401 (`lib/api.ts`)
  - [x] `/api/me` query with a zod response schema (`queries/me.ts`)
  - [ ] Start MSW and handle logout in `main.tsx`
  - [ ] Login page (`routes/login.tsx`)
  - [ ] Restore the session in `__root.tsx` and protect `/my-list`
  - [ ] Login / logout in the header
- [ ] Day 7 - Animations (motion)

## Getting Started

1. Install dependencies.

   ```bash
   pnpm install
   ```

2. Create `.env.local` in the project root with a TMDB API Read Access Token (TMDB → Settings → API).

   ```bash
   VITE_TMDB_TOKEN=your_tmdb_read_access_token
   ```

   `.env.local` is git-ignored. Any `VITE_` variable ends up in the built JavaScript, so only use a read-only token here.

3. Start the dev server and open http://localhost:5173.

   ```bash
   pnpm dev
   ```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check (`tsc -b`) and build to `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run ESLint |

## Authentication (mock)

Demo account: `demo@myflix.dev` / `password1234`

- **Access token** (JWT, 1 minute in the mock): kept in memory only and sent as `Authorization: Bearer <token>` to `/api/*`. It is never stored in localStorage.
- **Refresh token**: set by the server as an `HttpOnly; Secure; SameSite=Strict; Path=/api/auth` cookie. It is rotated on every refresh, and reusing an old one revokes the whole token family.
- On a 401 the client refreshes once (single-flight, Web Locks across tabs) and retries the request once. Logout is broadcast to other tabs.
- API responses are validated with zod instead of type assertions.

Mock limitations: MSW runs inside the browser, so it cannot create real HttpOnly cookies. It simulates them in localStorage (`__msw-cookie-store__`, `mock-refresh-tokens`). That cookie store is not shared live between tabs, so use a single tab while testing. The app code in `lib/` stays the same when a real backend replaces the mock.

## Project Structure

```
src/
  main.tsx              # QueryClient, router, providers
  index.css             # Tailwind + theme
  types.ts              # Movie types
  lib/
    cn.ts               # class name helper
    tmdb.ts             # TMDB requests + image URLs
    api.ts              # our /api client (Bearer token, 401 retry, zod)
    auth.ts             # login, refresh, restore session, logout
  queries/
    movies.ts           # TMDB queryOptions
    me.ts               # /api/me (needs a token)
  store/
    favorites.ts        # favorites (persisted)
    auth.ts             # user + access token (memory only)
  mocks/
    browser.ts          # MSW worker
    auth.ts             # mock auth server (JWT)
  contexts/
    ProfileContext.tsx
  components/           # Header, Hero, MovieCard, MovieRow, SearchForm, ...
  routes/               # __root, index, search, movies/$movieId, my-list
```
