"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LogOut, PlusCircle, Settings2, Ticket } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";

type Props = {
  name: string;
  email: string;
  image?: string | null;
};

function initials(name: string, email: string): string {
  const source = name.trim() || email;
  const parts = source.split(/[\s@._-]+/).filter(Boolean);
  return (parts[0]?.[0] ?? "T").concat(parts[1]?.[0] ?? "").toUpperCase();
}

export function UserMenu({ name, email, image }: Props) {
  const router = useRouter();

  async function logout() {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  }

  return (
    <DropdownMenu>
      <span className="group relative inline-flex">
        <DropdownMenuTrigger
          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={name ? `Open ${name}'s account menu` : "Open account menu"}
          title={name || email}
        >
          <Avatar>
            {image ? <AvatarImage src={image} alt={name || email} /> : null}
            <AvatarFallback className="bg-primary/10 font-semibold text-primary">
              {initials(name, email)}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <span className="pointer-events-none absolute -bottom-9 right-0 z-50 hidden whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground shadow-md ring-1 ring-border group-hover:block">
          {name || email}
        </span>
      </span>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2">
            <span className="block truncate text-sm font-medium text-foreground">
              {name || "Your account"}
            </span>
            <span className="block truncate text-xs font-normal">{email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => router.push("/events/create")}>
            <PlusCircle /> Create event
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/events/manage")}>
            <Settings2 /> Manage events
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/joined-events")}>
            <Ticket /> Joined events
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={logout}>
            <LogOut /> Logout
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
