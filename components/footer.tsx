import Link from "next/link";
import { FooterYear } from "@/components/footer-year";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-2">
          <p className="font-semibold tracking-tight">Togetherly</p>
          <p className="text-sm text-muted-foreground">
            Plan meetups, share them with your circle, and keep every RSVP in one place.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div className="space-y-2">
            <p className="font-medium">Explore</p>
            <Link href="/events" className="block text-muted-foreground hover:text-foreground">
              Upcoming events
            </Link>
            <Link href="/events/create" className="block text-muted-foreground hover:text-foreground">
              Create event
            </Link>
          </div>
          <div className="space-y-2">
            <p className="font-medium">Account</p>
            <Link href="/login" className="block text-muted-foreground hover:text-foreground">
              Log in
            </Link>
            <Link href="/register" className="block text-muted-foreground hover:text-foreground">
              Sign up
            </Link>
            <Link href="/joined-events" className="block text-muted-foreground hover:text-foreground">
              My bookings
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © <FooterYear /> Togetherly. Built for people who like showing up.
      </div>
    </footer>
  );
}
