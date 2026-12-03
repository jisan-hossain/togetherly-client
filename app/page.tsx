import Link from "next/link";
import {
  ArrowRight,
  CalendarPlus,
  Globe2,
  Handshake,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { EventImage } from "@/components/event-image";
import { HomeStats, HomeUpcoming } from "@/components/home-events";
import { Newsletter } from "@/components/newsletter";
import { buttonVariants } from "@/components/ui/button";

const stats = [
  { icon: Users, title: "Real neighbors", text: "People who live nearby and want to do things." },
  {
    icon: Handshake,
    title: "Low-friction hosting",
    text: "Create a plan in under a minute — no forms, no fees.",
  },
  {
    icon: ShieldCheck,
    title: "Creator ownership",
    text: "Only the host can edit or delete. Guests just show up.",
  },
  {
    icon: Globe2,
    title: "Open to everyone",
    text: "Public events, clear details, one RSVP per person.",
  },
];

const steps = [
  {
    icon: CalendarPlus,
    title: "Create the plan",
    text: "Pick a title, time, place, and how many people you can host.",
  },
  {
    icon: Users,
    title: "Invite your circle",
    text: "Share the link. Friends join in one tap — no group-chat chaos.",
  },
  {
    icon: Handshake,
    title: "Show up",
    text: "Every RSVP lands in one place, so nobody double-books the night.",
  },
];

const moments = [
  {
    title: "Saturday clean-ups",
    text: "Neighbors, gloves, and a park that looks better by noon.",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Skill shares",
    text: "Someone knows sourdough. Someone else wants to learn.",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Weekend hikes",
    text: "A trail, a time, and a group chat that finally becomes a plan.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_0%,var(--color-primary),transparent)] opacity-10 dark:opacity-20"
        />
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-24">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
              <Sparkles className="size-3.5 text-primary" />
              Grassroots plans, actually happening
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Togetherly
              <span className="block text-muted-foreground">
                because good things start nearby.
              </span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Host a dinner, organize a clean-up, or start a study night. Find your
              people, share the details, and keep every RSVP in one calm place.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/events" className={buttonVariants({ size: "lg" })}>
                Upcoming Events <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/events/create"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <CalendarPlus className="size-4" /> Create Event
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-primary/70" /> One RSVP per person
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="size-4 text-primary/70" /> Free to host and join
              </span>
            </div>
          </div>

          <div className="lg:pl-4">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-3xl bg-primary/10 blur-2xl"
              />
              <div className="relative space-y-5 rounded-3xl border border-border/70 bg-card p-6 shadow-sm sm:p-7">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    What happens here
                  </p>
                  <h2 className="text-xl font-semibold tracking-tight">
                    From idea to a full room
                  </h2>
                </div>
                <ol className="space-y-4">
                  {steps.map((step) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <step.icon className="size-4" />
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">{step.title}</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/events"
                  className={`${buttonVariants({ variant: "outline", size: "sm" })} w-full`}
                >
                  See what&apos;s coming up <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <HomeStats />
      </section>

      {/* Built for grassroots action */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Why Togetherly
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Built for Grassroots Action
            </h2>
            <p className="text-muted-foreground">
              The tooling stays out of the way so the organizing can happen.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-border"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent upcoming events */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              On the calendar
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Recent Upcoming Events
            </h2>
            <p className="text-muted-foreground">
              Soonest first. Everything here is open to join.
            </p>
          </div>
          <Link href="/events" className={buttonVariants({ variant: "outline", size: "sm" })}>
            See all events <ArrowRight className="size-4" />
          </Link>
        </div>
        <HomeUpcoming />
      </section>

      {/* Community in action */}
      <section className="border-t border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-9 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Community in Action
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Small plans, real momentum
            </h2>
            <p className="text-muted-foreground">
              A few of the ways people use Togetherly to make their corner of the world
              a little better.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {moments.map((moment) => (
              <div
                key={moment.title}
                className="group relative h-64 overflow-hidden rounded-2xl ring-1 ring-foreground/10"
              >
                <EventImage
                  src={moment.image}
                  alt={moment.title}
                  className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <Megaphone className="mb-2 size-4 text-white/70" />
                  <h3 className="font-semibold">{moment.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{moment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <Newsletter />
        </div>
      </section>
    </div>
  );
}
