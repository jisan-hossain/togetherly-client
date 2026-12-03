# Togetherly — Frontend

Togetherly is a social development events platform for grassroots action: cleanup drives,
plantation days, donation rounds, skill shares, and community meetups. This app is the
Next.js client for the Togetherly Express API in `../backend`.

**Live URL:** https://togetherly.example.com _(placeholder — replace when deployed)_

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

## Scripts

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
