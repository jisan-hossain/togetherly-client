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
