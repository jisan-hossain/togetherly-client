"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EventCard } from "@/components/event-card";
import { Protected } from "@/components/protected";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { sortBySoonest } from "@/lib/format";
import type { Event } from "@/lib/types";

function JoinedContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    apiFetch<Event[]>("/api/joined-events", {}, true)
      .then((data) => active && setEvents(sortBySoonest(data)))
      .catch((err: Error) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Your plans</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">My bookings</h1>
        <p className="text-muted-foreground">
          {events.length > 0
            ? `${events.length} event${events.length === 1 ? "" : "s"} you've joined.`
            : "Every event you've joined, in one list."}
        </p>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-44 w-full" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {error}
        </p>
      ) : events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <p className="font-medium">No bookings yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Find something worth showing up for.
          </p>
          <Link href="/events" className={`${buttonVariants({ size: "sm" })} mt-4`}>
            Browse events
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function JoinedEventsPage() {
  return (
    <Protected>
      <JoinedContent />
    </Protected>
  );
}
