"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Check, MapPin, Users } from "lucide-react";
import { EventImage } from "@/components/event-image";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { categoryOf } from "@/lib/categories";
import { formatDate } from "@/lib/format";
import type { Event } from "@/lib/types";

function EventDetails() {
  const params = useParams<{ id: string }>();
  const { data: session } = authClient.useSession();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    let active = true;

    apiFetch<Event>(`/api/events/${params.id}`)
      .then((data) => active && setEvent(data))
      .catch((err: Error) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [params.id]);

  // Keeps the Join button in sync with "My bookings" after a reload.
  useEffect(() => {
    if (!session) return;
    let active = true;

    apiFetch<Event[]>("/api/joined-events", {}, true)
      .then((list) => {
        if (active) setJoined(list.some((item) => item._id === params.id));
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [session, params.id]);

  async function join() {
    if (!session) return;
    setJoining(true);
    setError(null);

    try {
      await apiFetch(`/api/events/${params.id}/join`, { method: "POST" }, true);
      setJoined(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setJoining(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-12">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Event not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {error ?? "This event may have been removed."}
        </p>
        <Link href="/events" className={`${buttonVariants({ variant: "outline" })} mt-6`}>
          Back to events
        </Link>
      </div>
    );
  }

  const isOwner = session?.user.id === event.creatorId;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All events
      </Link>

      <Card className="gap-0 overflow-hidden py-0">
        <EventImage src={event.imageUrl} alt={event.title} className="h-56 w-full sm:h-72" />
        <CardHeader className="space-y-3 px-6 pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="text-[11px] font-semibold uppercase tracking-wide">
              <CalendarDays className="size-3" /> {formatDate(event.date)}
            </Badge>
            {event.capacity ? (
              <Badge variant="outline" className="text-[11px] font-semibold uppercase tracking-wide">
                <Users className="size-3" /> {event.capacity} spots
              </Badge>
            ) : (
              <Badge variant="outline" className="text-[11px] font-semibold uppercase tracking-wide">
                Open capacity
              </Badge>
            )}
            <Badge variant="outline" className="text-[11px] font-semibold uppercase tracking-wide">
              {categoryOf(event.category)}
            </Badge>
          </div>
          <CardTitle className="text-3xl leading-tight tracking-tight sm:text-4xl">
            {event.title}
          </CardTitle>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MapPin className="size-4 text-primary" /> {event.location}
          </p>
        </CardHeader>
        <CardContent className="space-y-6 px-6 pb-7 pt-4">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {event.description}
          </p>

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-2 border-t border-border/60 pt-5">
            {isOwner ? (
              <>
                <Link href="/events/manage" className={buttonVariants()}>
                  Manage this event
                </Link>
                <Link href="/events/manage" className={buttonVariants({ variant: "outline" })}>
                  Edit details
                </Link>
              </>
            ) : joined ? (
              <Link href="/joined-events" className={buttonVariants()}>
                <Check className="size-4" /> Joined — view in My bookings
              </Link>
            ) : session ? (
              <Button onClick={join} disabled={joining}>
                {joining ? "Joining…" : "Join event"}
              </Button>
            ) : (
              <Link href="/login" className={buttonVariants()}>
                Log in to join
              </Link>
            )}
            <Link href="/joined-events" className={buttonVariants({ variant: "ghost" })}>
              My bookings
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function EventDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-12">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-56 w-full" />
        </div>
      }
    >
      <EventDetails />
    </Suspense>
  );
}
