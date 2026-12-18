import Link from "next/link";
import HeaderAuth from "@/components/HeaderAuth";
import Logo from "@/components/Logo";
import { siteConfig } from "@/lib/config";

type NavLink = { href: string; label: string };

// Links for the MineFriend side of the site.
export const appLinks: NavLink[] = [
  { href: "/minefriend", label: "MineFriend" },
  { href: "/servers", label: "Servers" },
  { href: siteConfig.discordInvite, label: "Discord" },
];

function NavA({ href, label, current }: NavLink & { current?: string }) {
  const cls = "nav-link whitespace-nowrap text-fg/75 hover:text-fg aria-[current=page]:text-fg";
  // Plain <a> for in-page anchors and external links, <Link> for routes.
  return href.startsWith("/") ? (
    <Link href={href} className={cls} aria-current={current === href ? "page" : undefined}>
      {label}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {label}
    </a>
  );
}

export function SiteHeader({
  mono = false,
  links = appLinks,
  current,
  auth = !mono,
  cta,
}: {
  mono?: boolean;
  links?: NavLink[];
  current?: string;
  auth?: boolean;
  /** A button on the right of the header. */
  cta?: NavLink;
}) {
  const few = links.length <= 2 && !auth;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-3 px-4 py-4 sm:gap-x-8 sm:px-6">
        <Logo mono={mono} />
        <nav
          aria-label="Main"
          className={
            // A couple of links share the top row with the logo and button on phones. More than that
            // can't fit, so they drop to their own scrolling row under the header.
            few
              ? "ml-auto flex gap-3 text-[13px] sm:gap-6 sm:text-sm"
              : "order-last -mx-4 flex w-[calc(100%+2rem)] gap-6 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 text-sm md:order-none md:mx-0 md:ml-auto md:w-auto md:overflow-visible md:p-0"
          }
        >
          {links.map((l) => (
            <NavA key={l.href} {...l} current={current} />
          ))}
        </nav>
        {cta && (
          <Link href={cta.href} className="btn btn-brand px-3 pb-2.5 pt-2 text-xs max-sm:ml-auto sm:px-4">
            {cta.label}
          </Link>
        )}
        {auth && <HeaderAuth href={current === "/minefriend" ? "/profile" : "/dashboard"} />}
      </div>
    </header>
  );
}

export function SiteFooter({ mono = false }: { mono?: boolean }) {
  return (
    <footer className={`mt-auto ${mono ? "border-t border-line" : ""}`}>
      {!mono && <div className="pixel-ground" aria-hidden />}
      <div className={mono ? "" : "bg-card"}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Logo mono={mono} className="opacity-80 [&_img]:h-4 sm:[&_img]:h-5" />
            <span className="text-xs">© 2026 {siteConfig.name}</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            <Link href="/minefriend" className="hover:text-fg">MineFriend</Link>
            <Link href="/servers" className="hover:text-fg">Servers</Link>
            <a href={siteConfig.discordInvite} className="hover:text-fg">Discord</a>
            <Link href="/privacy" className="hover:text-fg">Privacy</Link>
            <Link href="/terms" className="hover:text-fg">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
