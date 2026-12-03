import Link from "next/link";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { EventImage } from "@/components/event-image";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { categoryOf } from "@/lib/categories";
import { formatDate } from "@/lib/format";
import type { Event } from "@/lib/types";

export function EventCard({ event, compact = false }: { event: Event; compact?: boolean }) {
  return (
    <Card className="group h-full gap-0 overflow-hidden py-0 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:ring-foreground/20">
      <div className="p-3 pb-0">
        <div className="relative overflow-hidden rounded-xl">
          <EventImage
            src={event.imageUrl}
            alt={event.title}
            className={compact ? "h-28 w-full" : "h-40 w-full"}
          />
          <Badge
            variant="secondary"
            className="absolute left-2.5 top-2.5 border border-border/50 bg-background/90 text-[11px] font-semibold tracking-wide backdrop-blur"
          >
            {formatDate(event.date)}
          </Badge>
          <Badge
            variant="outline"
            className="absolute right-2.5 top-2.5 border-border/50 bg-background/90 text-[10px] font-semibold uppercase tracking-widest backdrop-blur"
          >
            {categoryOf(event.category)}
          </Badge>
        </div>
      </div>

      <CardHeader className="px-5 pb-0 pt-4">
        <CardTitle className="flex items-start justify-between gap-2 text-base leading-snug">
          <Link href={`/events/${event._id}`} className="hover:underline">
            {event.title}
          </Link>
          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-2">
        {!compact && (
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {event.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-primary/70" />
            <span className="truncate">{event.location}</span>
          </span>
          {event.capacity ? (
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5 text-primary/70" /> {event.capacity} spots
            </span>
          ) : null}
        </div>

        <Link
          href={`/events/${event._id}`}
          className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-auto w-full`}
        >
          View event <ArrowUpRight className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}
