"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import { EventForm } from "@/components/event-form";
import { EventImage } from "@/components/event-image";
import { Protected } from "@/components/protected";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { apiFetch } from "@/lib/api";
import { formatDate, sortBySoonest } from "@/lib/format";
import type { Event, EventPayload } from "@/lib/types";

function ManageContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    apiFetch<Event[]>("/api/my-events", {}, true)
      .then((data) => active && setEvents(sortBySoonest(data)))
      .catch((err: Error) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  async function update(id: string, payload: EventPayload) {
    const updated = await apiFetch<Event>(
      `/api/events/${id}`,
      { method: "PATCH", body: JSON.stringify(payload) },
      true,
    );
    setEvents((current) => current.map((event) => (event._id === id ? updated : event)));
    setEditing(null);
    toast.success("Event updated");
  }

  async function remove(id: string) {
    try {
      await apiFetch(`/api/events/${id}`, { method: "DELETE" }, true);
      setEvents((current) => current.filter((event) => event._id !== id));
      toast.success("Event deleted");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setConfirming(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Hosting
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Manage events</h1>
          <p className="text-muted-foreground">
            {events.length > 0
              ? `${events.length} event${events.length === 1 ? "" : "s"} under your name.`
              : "The events you host. Edit or remove anytime."}
          </p>
        </div>
        <Link href="/events/create" className={buttonVariants()}>
          Create event
        </Link>
      </div>

      {error && (
        <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center sm:p-12">
          <p className="font-medium">No hosted events under this account</p>
          <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
            Only events created by the currently signed-in account appear here. If you
            hosted events from another account, sign in with that account to edit or
            delete them.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link href="/events/create" className={buttonVariants({ size: "sm" })}>
              Create event
            </Link>
            <Link
              href="/events"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Browse upcoming events
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <Card key={event._id}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">
                      <Link href={`/events/${event._id}`} className="hover:underline">
                        {event.title}
                      </Link>
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="secondary">{formatDate(event.date)}</Badge>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditing(editing === event._id ? null : event._id)}
                    >
                      <Pencil className="size-3.5" />
                      {editing === event._id ? "Close" : "Edit"}
                    </Button>
                    {confirming === event._id ? (
                      <>
                        <Button variant="destructive" size="sm" onClick={() => remove(event._id)}>
                          Confirm delete
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setConfirming(null)}>
                          Keep
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setConfirming(event._id)}
                      >
                        <Trash2 className="size-3.5" /> Delete
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {editing === event._id ? (
                  <EventForm
                    initial={event}
                    submitLabel="Save changes"
                    onSubmit={(payload) => update(event._id, payload)}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <div className="flex gap-4">
                    <EventImage
                      src={event.imageUrl}
                      alt={event.title}
                      className="hidden h-20 w-28 shrink-0 rounded-lg sm:block"
                    />
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ManageEventsPage() {
  return (
    <Protected>
      <ManageContent />
    </Protected>
  );
}
