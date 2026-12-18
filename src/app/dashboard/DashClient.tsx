"use client";

import { usePathname } from "next/navigation";

// The shell lives in a shared layout, so it can't be told per page what width to use or whether
// the Admin menu is open. It reads the URL instead.
const isWide = (path: string) => path.startsWith("/admin") || path.startsWith("/profile");

export function ShellMain({ children }: { children: React.ReactNode }) {
  const wide = isWide(usePathname());
  return (
    <main className="flex-1 p-5 md:p-10">
      <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</div>
    </main>
  );
}

// Native <details>: toggles without JS state. Open on admin pages, which share the layout.
export function AdminMenu({ summary, children }: { summary: React.ReactNode; children: React.ReactNode }) {
  const open = usePathname().startsWith("/admin");
  return (
    <details open={open} className="nav-drop group flex gap-1 md:flex-col">
      {summary}
      {children}
    </details>
  );
}
