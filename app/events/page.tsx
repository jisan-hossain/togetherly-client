"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, Search, SearchX } from "lucide-react";
import { EventCard } from "@/components/event-card";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { CATEGORIES, categoryOf } from "@/lib/categories";
import { sortBySoonest } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Event } from "@/lib/types";

const TABS = ["All", ...CATEGORIES] as const;

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;

    apiFetch<Event[]>("/api/events")
      .then((data) => active && setEvents(sortBySoonest(data)))
      .catch((err: Error) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return events.filter((event) => {
      const matchesCategory =
        category === "All" || categoryOf(event.category) === category;
      const matchesQuery =
        !needle ||
        [event.title, event.description, event.location]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [events, category, query]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            On the calendar
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Upcoming events
          </h1>
          <p className="text-muted-foreground">
            Soonest first. Filter by event type or search for something specific.
          </p>
        </div>
        <Link href="/events/create" className={buttonVariants()}>
          <CalendarPlus className="size-4" /> Create Event
        </Link>
      </div>

      <div className="mb-6 space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events, places, or hosts…"
            className="pl-9"
            aria-label="Search events"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCategory(tab)}
              aria-pressed={category === tab}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors",
                category === tab
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {!loading && !error && (
          <p className="text-xs text-muted-foreground">
            {visible.length} event{visible.length === 1 ? "" : "s"}
            {category !== "All" ? ` in ${category}` : ""}
            {query.trim() ? ` matching “${query.trim()}”` : ""}
          </p>
        )}
      </div>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-72 w-full rounded-2xl" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error}
        </p>
      ) : visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <div className="space-y-1">
            <p className="font-medium">
              {events.length === 0
                ? "No upcoming events yet"
                : "No events match your search or filters"}
            </p>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              {events.length === 0
                ? "Be the first to put something on the calendar — it only takes a minute."
                : `Nothing matches ${
                    [
                      category !== "All" ? `the ${category} event type` : null,
                      query.trim() ? `“${query.trim()}”` : null,
                    ]
                      .filter(Boolean)
                      .join(" and ") || "your current filters"
                  }. Try a different event type or search term.`}
            </p>
          </div>
          {events.length === 0 ? (
            <Link href="/events/create" className={buttonVariants({ size: "sm" })}>
              Create an event
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Clear search &amp; filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
