"use client";

import { useEffect, useState } from "react";
import { EventCard } from "@/components/event-card";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { sortBySoonest } from "@/lib/format";
import type { Event } from "@/lib/types";

function useUpcoming() {
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    apiFetch<Event[]>("/api/events")
      .then((data) => {
        if (active) setUpcoming(sortBySoonest(data));
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  return { upcoming, loading };
}

export function HomeSpotlight() {
  const { upcoming, loading } = useUpcoming();

  if (loading) {
    return (
      <div className="grid gap-3">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    );
  }

  if (upcoming.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
        No upcoming events yet. Be the first to host one.
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {upcoming.slice(0, 2).map((event) => (
        <EventCard key={event._id} event={event} compact />
      ))}
    </div>
  );
}

export function HomeUpcoming() {
  const { upcoming, loading } = useUpcoming();

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-72 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (upcoming.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
        Nothing on the calendar yet — your event could be the first.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {upcoming.slice(0, 6).map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}

export function HomeStats() {
  const { upcoming, loading } = useUpcoming();

  const stats = [
    {
      label: "Upcoming events",
      value: loading ? "—" : String(upcoming.length),
    },
    { label: "Focus areas", value: "6" },
    { label: "Cost to join", value: "$0" },
    { label: "RSVPs per person", value: "1" },
  ];

  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-background px-5 py-6 text-center">
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</p>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
