<<<<<<< HEAD
# Togetherly

**Togetherly** is a community-driven social development event management platform where neighbors and volunteers can discover upcoming local initiatives, host future-dated social service events, join events, and manage their own hosted plans.

- **Live Site:** [YOUR_LIVE_SITE_URL]

## Key Features

- **Upcoming Social Events Discovery:** Browse future-dated community events sorted soonest-first with category filtering and search, while automatically excluding past events.
- **Create & Manage Events:** Signed-in hosts can create events with title, description, event type, thumbnail image URL, location, and strict future-date validation, and edit or delete only their own hosted events.
- **Event Details & Join Flow:** View full event details publicly and join or leave events with database persistence synced to **My bookings / Joined Events** across page reloads.
- **Authentication & Protected Routes:** Supports email/password registration and login with password strength validation, Google sign-in, Better Auth + JWT session handling, toast notifications, and reload-safe private routes.
- **Responsive Light & Night Theme:** Designed with a responsive layout, balanced emerald/teal accent palette, accessible navigation and profile menu, and seamless Light/Night mode switching.
- **Community Showcase & Newsletter UI:** Includes a landing page with hero actions, impact stats, grassroots feature highlights, recent upcoming events, a community photo showcase, and a newsletter subscription section.

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, `next-themes`, `sonner`
- **Authentication:** Better Auth (MongoDB Adapter + JWT)
- **Backend:** Express.js, TypeScript, MongoDB / Mongoose
=======
# Togetherly — Frontend

Togetherly is a social development events platform for grassroots action: cleanup drives,
plantation days, donation rounds, skill shares, and community meetups.

**Live URL:** https://togetherly.example.com _(placeholder — replace when deployed)_

## Features

- Browse upcoming social-impact events, filtered by event type and sorted soonest-first.
- Email/password and Google sign-in via Better Auth, with JWT access to the Express API.
- Create events with title, description, event type, thumbnail, location, capacity, and a future date.
- Join and leave events with one click; every booking appears in My bookings across reloads.
- Host tools: edit or delete only the events you created, with creator ownership enforced server-side.
- Light and night themes powered by next-themes, with an emerald/teal accent palette.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- Better Auth (`mongodbAdapter`, `jwt()` + `jwtClient()`)
- Sonner toasts

## Run locally

```bash
npm install
cp .env.local.example .env.local   # fill in Better Auth + MongoDB + Google values
npm run dev                        # http://localhost:3000
```

The API lives in the separate `../backend` project (default `http://localhost:4000`).
>>>>>>> bb10cd4 (Update client changes for Togetherly)
