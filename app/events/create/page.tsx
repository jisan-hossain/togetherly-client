"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { EventForm } from "@/components/event-form";
import { Protected } from "@/components/protected";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { apiFetch } from "@/lib/api";
import type { Event, EventPayload } from "@/lib/types";

export default function CreateEventPage() {
  const router = useRouter();

  async function create(payload: EventPayload) {
    const created = await apiFetch<Event>(
      "/api/events",
      { method: "POST", body: JSON.stringify(payload) },
      true,
    );
    toast.success("Event created");
    router.push(`/events/${created._id}`);
    router.refresh();
  }

  return (
    <Protected>
      <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-12">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Host
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Create an event</h1>
          <p className="text-muted-foreground">
            Give people the details they need to show up. You can edit this later.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Event details</CardTitle>
            <CardDescription>
              Required fields are marked by your browser. Add a cover image if you have one.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EventForm submitLabel="Create event" onSubmit={create} />
          </CardContent>
        </Card>
      </div>
    </Protected>
  );
}
