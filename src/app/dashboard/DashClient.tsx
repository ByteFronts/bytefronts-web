"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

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
    <details open={open} className="nav-drop group flex flex-col gap-1">
      {summary}
      {children}
    </details>
  );
}

// Sidebar on desktop. On a phone it is a slim top bar (logo + menu button) and the links open as a
// panel over the page, so the header takes 56px instead of a quarter of the screen.
export function SidebarFrame({ logo, children }: { logo: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  // Close the panel after navigating (the layout stays mounted, so state would otherwise survive).
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside className="sticky top-0 z-20 flex shrink-0 flex-col border-b bg-card md:h-dvh md:w-60 md:gap-4 md:overflow-y-auto md:border-r md:border-b-0 md:p-4">
      <div className="flex h-14 items-center justify-between px-4 md:h-auto md:p-0">
        {logo}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="dash-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 grid size-11 place-items-center rounded-lg text-foreground transition active:scale-95 active:bg-muted md:hidden"
        >
          {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>
      {open && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 top-14 bottom-0 bg-black/60 md:hidden"
        />
      )}
      <div
        id="dash-menu"
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] flex-col gap-4 overflow-y-auto overscroll-contain border-b bg-card p-3 shadow-2xl md:static md:flex md:max-h-none md:flex-1 md:overflow-visible md:border-0 md:p-0 md:shadow-none`}
      >
        {children}
      </div>
    </aside>
  );
}
