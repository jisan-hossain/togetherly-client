"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { EventImage } from "@/components/event-image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/lib/categories";
import { toDateTimeLocal } from "@/lib/format";
import type { Event, EventPayload } from "@/lib/types";

type Props = {
  initial?: Event;
  submitLabel: string;
  onSubmit: (payload: EventPayload) => Promise<void>;
  onCancel?: () => void;
};

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function EventForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [date, setDate] = useState(initial ? toDateTimeLocal(initial.date) : "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [capacity, setCapacity] = useState(initial?.capacity ? String(initial.capacity) : "");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Community");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const trimmedImage = imageUrl.trim();
  const imageInvalid = trimmedImage.length > 0 && !isHttpUrl(trimmedImage);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (imageInvalid) {
      setError("Image URL must start with http:// or https://");
      return;
    }

    setSaving(true);

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        date: new Date(date).toISOString(),
        location: location.trim(),
        ...(capacity ? { capacity: Number(capacity) } : {}),
        ...(trimmedImage ? { imageUrl: trimmedImage } : {}),
        category,
      });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Rooftop dinner & board games"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          required
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What are we doing, and what should people bring?"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="date">Date & time</Label>
          <Input
            id="date"
            type="datetime-local"
            required
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="capacity">Capacity (optional)</Label>
          <Input
            id="capacity"
            type="number"
            min={1}
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
            placeholder="e.g. 20 — leave blank for unlimited"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            required
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="The Green Mill, 4802 N Broadway"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Event Type</Label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
          >
            {CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="imageUrl">
          Thumbnail Image URL <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
          placeholder="https://images.example.com/rooftop.jpg"
          aria-invalid={imageInvalid}
        />
        <p className="text-xs text-muted-foreground">
          Paste a public image link. Leave it blank and we&apos;ll use a clean gradient.
        </p>

        <div className="overflow-hidden rounded-xl border border-border/70">
          {imageInvalid ? (
            <div className="flex h-36 flex-col items-center justify-center gap-1 bg-destructive/5 px-4 text-center">
              <ImageIcon className="size-6 text-destructive" />
              <p className="text-xs font-medium text-destructive">
                That doesn&apos;t look like a valid image URL.
              </p>
            </div>
          ) : (
            <EventImage
              src={trimmedImage || undefined}
              alt="Event cover preview"
              className="h-36 w-full"
            />
          )}
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
        <Button type="submit" disabled={saving || imageInvalid}>
          {saving ? "Saving…" : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
