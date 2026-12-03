"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  MapPin,
  Settings2,
  UserPlus,
  Users,
} from "lucide-react";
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
  const [leaving, setLeaving] = useState(false);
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
      await apiFetch(`/api/events/${params.id}/join`, {
        method: "POST",
      }, true);
      setJoined(true);
      toast.success("You're in — added to My bookings");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setJoining(false);
    }
  }

  async function leave() {
    if (!session) return;
    setLeaving(true);
    setError(null);

    try {
      await apiFetch(`/api/events/${params.id}/join`, { method: "DELETE" }, true);
      setJoined(false);
      toast.success("Removed from My bookings");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLeaving(false);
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
          {error ?? "This event may have been removed, or the link is incorrect."}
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
          {event.creatorEmail ? (
            <p className="text-xs text-muted-foreground">
              Hosted by <span className="font-medium text-foreground">{event.creatorEmail}</span>
            </p>
          ) : null}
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

          <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-5">
            {joined ? (
              <>
                <Link href="/joined-events" className={buttonVariants()}>
                  <Check className="size-4" /> Joined — view in My bookings
                </Link>
                <Button variant="outline" onClick={leave} disabled={leaving}>
                  {leaving ? "Leaving…" : "Leave"}
                </Button>
              </>
            ) : session ? (
              <Button onClick={join} disabled={joining}>
                <UserPlus className="size-4" />
                {joining ? "Joining…" : "Join Event"}
              </Button>
            ) : (
              <Link href="/login" className={buttonVariants()}>
                <UserPlus className="size-4" /> Log in to Join Event
              </Link>
            )}

            {isOwner && (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">
                  You&apos;re hosting
                </span>
                <Link
                  href="/events/manage"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <Settings2 className="size-4" /> Manage event
                </Link>
              </>
            )}

            <Link href="/joined-events" className={buttonVariants({ variant: "ghost" })}>
              My bookings
            </Link>
          </div>

          {!isOwner && (
            <p className="text-xs text-muted-foreground">
              Only the event creator can edit or delete this event from Manage Events.
            </p>
          )}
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
