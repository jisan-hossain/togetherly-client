"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function subscribe(event: React.FormEvent) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      toast.error("Enter a valid email address");
      return;
    }
    setStatus("done");
    toast.success("Subscribed — check your inbox for the digest");
    setEmail("");
  }

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
      {status === "done" ? (
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <CheckCircle2 className="size-8 text-primary" />
          <p className="font-semibold">You&apos;re on the list</p>
          <p className="text-sm text-muted-foreground">
            We&apos;ll send one calm digest — no daily pings, ever.
          </p>
          <Button variant="ghost" size="sm" onClick={() => setStatus("idle")}>
            Add another email
          </Button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight">Get the weekly digest</h3>
            <p className="text-sm text-muted-foreground">
              New grassroots events, once a week. Unsubscribe in one click.
            </p>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@example.com"
                className="pl-9"
                aria-invalid={status === "error"}
              />
            </div>
            {status === "error" && (
              <p className="text-xs text-destructive">Enter a valid email address.</p>
            )}
          </div>
          <Button type="button" onClick={subscribe} className="md:mb-0.5">
            Subscribe
          </Button>
        </div>
      )}
    </div>
  );
}
