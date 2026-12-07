"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Sidebar link that marks itself as the current page. "/admin" matches only itself so Overview doesn't light up on every admin page.
export default function NavLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/admin" && pathname.startsWith(href + "/"));
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "bg-muted font-medium text-foreground [box-shadow:inset_2px_0_0_var(--primary)]" : ""}`}
    >
      {children}
    </Link>
  );
}
