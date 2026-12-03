# Togetherly — Frontend

Togetherly is a social development events platform for grassroots action: cleanup drives,
plantation days, donation rounds, skill shares, and community meetups. This app is the
Next.js client for the Togetherly Express API in `../backend`.

***Live URL:** https://togetherly-client-green.vercel.app  
**API URL:** https://togetherly-server-three.vercel.app

## Features

- **Home** — focused hero, platform stats, feature grid, six soonest upcoming events, a
  community gallery, and an email-digest form (local validation only, no backend yet).
- **Browse events** — future events only, sorted soonest-first, with event-type tabs,
  keyword search, and a View action on every card.
- **Event details** — public view with date, location, host email, capacity, and type;
  Join Event requires sign-in and persists to the API.
- **My bookings** — every joined event, date-sorted, restored from the API after reload,
  with a Leave action.
- **Host tools** — create events with title, description, type, thumbnail URL, location,
  capacity, and a future date; edit or delete only your own events from Manage Events.
- **Auth** — email/password (min 6 chars, upper + lowercase checked client-side) and
  Google sign-in via Better Auth; JWT bearer tokens protect API calls.
- **UI** — emerald/teal accents, light and night themes via next-themes, and sonner toasts
  for auth, event, booking, subscribe, and API-error feedback.

## Stack

- Next.js 16.5 App Router, React 19, TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI primitives) + lucide-react
- Better Auth with the MongoDB adapter and the `jwt()` plugin
- `next-themes` for light/dark mode; `sonner` for notifications

## Environment Variables

Client and Better Auth variables live in `.env.local`. Copy `.env.local.example` and fill in
real values; never commit `.env.local`.

| Variable                | Required | Purpose                                                        |
| ----------------------- | -------- | -------------------------------------------------------------- |
| `BETTER_AUTH_SECRET`    | Yes      | Signs Better Auth sessions/tokens (use a long random value)    |
| `BETTER_AUTH_URL`       | Yes      | Public origin of this app, e.g. `http://localhost:3000`        |
| `MONGODB_URI`           | Yes      | MongoDB connection string for Better Auth users/sessions       |
| `GOOGLE_CLIENT_ID`      | For Google | Google OAuth client ID                                       |
| `GOOGLE_CLIENT_SECRET`  | For Google | Google OAuth client secret                                   |
| `NEXT_PUBLIC_API_URL`   | No       | Express API base URL, defaults to `http://localhost:4000`      |

Better Auth publishes its JWKS at `/api/auth/jwks`; the backend verifies tokens against
`${BETTER_AUTH_URL}` (via its `CLIENT_URL`), so both values must point at the same origin.

## Project Structure & Scripts

```text
app/
  page.tsx              Home (hero, stats, upcoming events, community, digest)
  events/               Browse, detail ([id]), create, and manage routes
  joined-events/        Authenticated My bookings
  login/ register/      Better Auth sign-in and sign-up
  api/auth/[...all]/    Better Auth route handler (sessions, JWKS, tokens)
components/             Shared UI: navbar, user menu, event card/form,
                        home sections, newsletter, theme toggle, protected
components/ui/          shadcn/Base UI primitives (button, dialog, input, …)
lib/                    API client, auth client/config, types, formatting
```

```bash
npm install          # install dependencies
npm run dev          # start the dev server at http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run typecheck    # generate route types and run tsc --noEmit
```

Run the backend (`../backend`, default `http://localhost:4000`) alongside this app for
event and booking data. A local MongoDB instance is required for authentication.

## Deployment

- **Live client URL:** https://togetherly.example.com _(placeholder — replace with your deployed frontend)_
- **Server API URL:** https://api.togetherly.example.com _(placeholder — replace with your deployed backend)_

Set `NEXT_PUBLIC_API_URL` to the deployed API URL, `BETTER_AUTH_URL` to the deployed client
URL, and set the backend's `CLIENT_URL` to that same client origin so CORS and JWKS
verification line up. Keep `BETTER_AUTH_SECRET`, `MONGODB_URI`, and the Google OAuth
credentials in the host's secret manager, never in the repository.

## Verification Checklist

- [ ] **Sign up** with name, email, optional photo URL, and a password of at least 6
      characters containing upper and lowercase letters; a success toast appears.
- [ ] **Log in** with email/password or Google; the navbar shows your avatar, and the
      dropdown exposes Create Event, Manage Events, Joined Events, and Logout.
- [ ] **Browse** `/events`: only future events appear, sorted soonest-first; event-type
      tabs, search, empty states, and View buttons work.
- [ ] **Create** an event with title, description, type, thumbnail URL, location, and a
      future date; it appears in Manage Events and on the browse page.
- [ ] **Join** from `/events/[id]` while signed in; the button changes to Joined, My
      bookings lists the event, and Leave removes it.
- [ ] **Reload** `/joined-events` and `/events/manage` while signed in; session, bookings,
      and owned events persist.
- [ ] **Verify** `npm run typecheck` and `npm run build` both pass.

## Troubleshooting

- **Browser blocked by CORS** — the backend allows its `CLIENT_URL` (default
  `http://localhost:3000`) plus `http://localhost:3000`. Set `CLIENT_URL` to the exact
  origin you open in the browser, including protocol and port.
- **API requests hit the wrong server** — set `NEXT_PUBLIC_API_URL` (default
  `http://localhost:4000`) to the running Express API, then restart `npm run dev`.
- **Auth redirects or cookies fail** — `BETTER_AUTH_URL` must match the browser origin, and
  the backend's `CLIENT_URL` must match it too so JWKS verification succeeds. Google
  sign-in also needs the authorized redirect URI `${BETTER_AUTH_URL}/api/auth/callback/google`.
- **401s on private routes** — confirm you are signed in, the frontend and backend point at
  the same Better Auth origin, and the backend can reach `${CLIENT_URL}/api/auth/jwks`.
- **Auth or build errors about `BETTER_AUTH_SECRET`** — add a long random value to
  `.env.local`; builds and the `auth` route need it.
- **Mongo connection refused** — start MongoDB locally or point `MONGODB_URI` at Atlas.
- **Port already in use** — stop the other process or run `npm run dev -- -p 3001` and
  update `BETTER_AUTH_URL`/`CLIENT_URL` accordingly.
