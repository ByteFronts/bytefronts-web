import Link from "next/link";
import { ArrowLeft, Inbox, LayoutDashboard, LogOut, ScrollText, Server, Shield, User, Users } from "lucide-react";
import { signOut } from "@/app/register/actions";
import Avatar from "@/components/Avatar";
import { getDiscordIdentity } from "@/lib/profile";
import Logo from "@/components/Logo";
import type { Viewer } from "@/lib/roles";

const linkClass =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition hover:bg-muted hover:text-foreground";

const admin = [
  { href: "/admin", label: "Overview", Icon: Shield },
  { href: "/admin/applications", label: "Applications", Icon: Inbox },
  { href: "/admin/servers", label: "Servers", Icon: Server },
  { href: "/admin/owners", label: "Owners", Icon: Users },
  { href: "/admin/audit", label: "Audit", Icon: ScrollText },
];

// Sidebar on desktop, a scrolling link row on mobile. `dash dark` scopes the shadcn theme to this subtree.
// shortcut: no active-link highlight (needs a client component for usePathname), add if the nav grows.
export default function DashShell({
  viewer,
  wide = false,
  children,
}: {
  viewer: Viewer;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const groups = [
    {
      links: [
        { href: "/dashboard", label: "Dashboard", Icon: LayoutDashboard },
        { href: "/profile", label: "Profile", Icon: User },
      ],
    },
    ...(viewer.role === "admin" ? [{ title: "Admin", links: admin }] : []),
    { links: [{ href: "/minefriend", label: "MineFriend", Icon: ArrowLeft }] },
  ];

  return (
    <div className="dash dark flex flex-1 flex-col bg-background text-foreground md:flex-row">
      <aside className="sticky top-0 z-10 flex shrink-0 flex-col gap-4 border-b bg-card p-4 md:h-dvh md:w-60 md:overflow-y-auto md:border-r md:border-b-0">
        <Logo />
        <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:flex-col md:gap-4 md:overflow-visible">
          {groups.map((g, i) => (
            <div key={i} className="flex gap-1 md:flex-col">
              {"title" in g && <p className="hidden px-3 text-xs font-medium text-muted-foreground md:block">{g.title}</p>}
              {g.links.map(({ href, label, Icon }) => (
                <Link key={href} href={href} className={linkClass}>
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              ))}
            </div>
          ))}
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
          <form action={signOut}>
            <button type="submit" className={`${linkClass} w-full cursor-pointer`}>
              <LogOut className="size-4" aria-hidden />
              Log out
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-5 md:p-10">
        <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</div>
      </main>
    </div>
  );
}
