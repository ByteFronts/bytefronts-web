import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Shield, User } from "lucide-react";
import Logo from "@/components/Logo";
import type { Viewer } from "@/lib/roles";

// Sidebar on desktop, a scrolling link row on mobile. `dash dark` scopes the shadcn theme to this subtree.
// shortcut: no active-link highlight (needs a client component for usePathname), add if the nav grows.
export default function DashShell({ viewer, children }: { viewer: Viewer; children: React.ReactNode }) {
  const links = [
    { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { href: "/profile", label: "Profile", Icon: User },
    ...(viewer.role === "admin" ? [{ href: "/admin", label: "Admin", Icon: Shield }] : []),
    { href: "/minefriend", label: "MineFriend", Icon: ArrowLeft },
  ];

  return (
    <div className="dash dark flex flex-1 flex-col bg-background text-foreground md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 border-b bg-card p-4 md:w-60 md:border-r md:border-b-0">
        <Logo />
        <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto hidden truncate text-xs text-muted-foreground md:block">
          {viewer.discordName ?? viewer.user.email}
        </p>
      </aside>
      <main className="flex-1 p-5 md:p-10">
        <div className="mx-auto max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
