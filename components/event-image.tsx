"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  iconClassName?: string;
};

/** Event image with a graceful gradient fallback for empty or broken URLs. */
export function EventImage({ src, alt, className, iconClassName }: Props) {
  const [broken, setBroken] = useState(false);

  if (!src || broken) {
    return (
      <div
        className={cn(
          "grid place-items-center bg-gradient-to-br from-primary/15 via-muted to-secondary/20",
          className,
        )}
        aria-hidden
      >
        <CalendarDays className={cn("size-8 text-primary/60", iconClassName)} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setBroken(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
