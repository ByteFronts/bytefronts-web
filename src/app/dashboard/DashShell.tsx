import NavLink from "./NavLink";
import { ArrowLeft, ChevronDown, Inbox, LayoutDashboard, ScrollText, Server, Shield, User, Users } from "lucide-react";
import LogoutButton from "./LogoutButton";
import Avatar from "@/components/Avatar";
import { getDiscordIdentity } from "@/lib/profile";
import Logo from "@/components/Logo";
import type { Viewer } from "@/lib/roles";

const linkClass =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-[0.97] active:bg-muted/70";

const admin = [
  { href: "/admin", label: "Overview", Icon: Shield },
  { href: "/admin/applications", label: "Applications", Icon: Inbox },
  { href: "/admin/servers", label: "Servers", Icon: Server },
  { href: "/admin/owners", label: "Owners", Icon: Users },
  { href: "/admin/audit", label: "Audit", Icon: ScrollText },
];

const main = [
  { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/profile", label: "Profile", Icon: User },
];

const back = [{ href: "/minefriend", label: "MineFriend", Icon: ArrowLeft }];

// Sidebar on desktop, a scrolling link row on mobile. `dash dark` scopes the shadcn theme to this subtree.
export default function DashShell({
  viewer,
  wide = false,
  adminOpen = false,
  children,
}: {
  viewer: Viewer;
  wide?: boolean;
  adminOpen?: boolean;
  children: React.ReactNode;
}) {
  const navLinks = (links: typeof admin) =>
    links.map(({ href, label, Icon }) => (
      <NavLink key={href} href={href} className={linkClass}>
        <Icon className="size-4" aria-hidden />
        {label}
      </NavLink>
    ));

  return (
    <div className="dash dark flex flex-1 flex-col bg-background text-foreground md:flex-row">
      <aside className="sticky top-0 z-10 flex shrink-0 flex-col gap-4 border-b bg-card p-4 md:h-dvh md:w-60 md:overflow-y-auto md:border-r md:border-b-0">
        <Logo />
        <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col md:gap-4 md:overflow-visible">
          <div className="flex gap-1 md:flex-col">{navLinks(main)}</div>
          {viewer.role === "admin" && (
            // Native <details>: toggles without client JS. Admin pages open it since they share the layout.
            <details open={adminOpen} className="nav-drop group flex gap-1 md:flex-col">
              <summary className={`${linkClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                <Shield className="size-4" aria-hidden />
                Admin
                <ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="flex gap-1 md:mt-1 md:ml-3 md:flex-col md:border-l md:pl-2">{navLinks(admin)}</div>
            </details>
          )}
          <div className="flex gap-1 md:flex-col">{navLinks(back)}</div>
        </nav>
        <div className="flex items-center gap-1 md:mt-auto md:flex-col md:items-stretch">
          <div className="hidden items-center gap-2 px-3 md:flex">
            <Avatar
              source="discord"
              discordUrl={getDiscordIdentity(viewer.user).avatarUrl}
              size={28}
              className="rounded-full [clip-path:none]"
            />
            <p className="truncate text-sm">{viewer.discordName ?? viewer.user.email}</p>
          </div>
          <LogoutButton className={`${linkClass} w-full cursor-pointer`} />
        </div>
      </aside>
      <main className="flex-1 p-5 md:p-10">
        <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</div>
      </main>
    </div>
  );
}
