import type { Metadata } from "next";
import Link from "next/link";
import AsciiField from "@/components/AsciiField";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "sw1ft_z",
  description: "Projects, skills and contact details of sw1ft_z, founder and developer at ByteFronts.",
};

// A project without an href is still in development: its card is not a link.
const projects = [
  { name: "ByteFronts website", about: "The studio site, with a dashboard and server listings.", href: "/" },
  { name: "MineFriend", about: "Minecraft matching built around how you play, right inside Discord.", href: "/minefriend" },
  { name: "Film studio website", about: "A website for a film studio, currently in development." },
];
const stack = [
  { group: "frontend", tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "backend", tools: ["Supabase", "Resend", "Zod"] },
  { group: "hosting", tools: ["Vercel", "Cloudflare"] },
  { group: "tools", tools: ["GitHub"] },
];
const links = [
  { label: "discord", href: siteConfig.discordInvite },
  { label: "github", href: "https://github.com/sw1ftz" },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";
const link = `text-muted underline-offset-4 hover:text-brand hover:underline ${focus}`;
const wrap = "mx-auto w-full max-w-6xl px-6";
const h2 = "font-display text-4xl font-bold tracking-tight sm:text-6xl";

// Terminal-style page: its own header and footer, an interactive ASCII hero, one green accent.
export default function Portfolio() {
  return (
    <div className="flex w-full flex-1 flex-col font-mono">
      <header className={`${wrap} flex items-center justify-between gap-4 py-6 text-sm`}>
        <Link href="/" className={link}>← bytefronts</Link>
        <nav aria-label="Main" className="flex gap-5">
          <a href="#projects" className={link}>projects</a>
          <a href="#stack" className={link}>stack</a>
          <Link href="/contact" className={link}>contact</Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* move the pointer to light the field up, click to send a wave */}
        <section className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden border-y border-line">
          <AsciiField />
          <div className={`${wrap} relative py-20`}>
            <p data-ascii-quiet className="anim-hero w-fit text-sm text-brand">founder &amp; developer</p>
            <h1
              data-ascii-quiet
              className="anim-hero mt-4 w-fit font-sans text-[clamp(4rem,15vw,11rem)] font-bold leading-[0.9] tracking-[-0.01em]"
              style={{ animationDelay: "0.08s" }}
            >
              sw1ft_z
              <span aria-hidden className="animate-pulse text-brand motion-reduce:animate-none">.</span>
            </h1>
            <p
              data-ascii-quiet
              className="anim-hero mt-8 w-fit max-w-lg text-balance font-sans text-xl leading-snug text-muted sm:text-3xl"
              style={{ animationDelay: "0.16s" }}
            >
              Don&apos;t be afraid to make a difference.
            </p>
            <div data-ascii-quiet className="anim-hero mt-10 flex w-fit flex-wrap gap-3 text-sm" style={{ animationDelay: "0.24s" }}>
              <Link href="/contact" className={`bg-brand px-6 py-3.5 font-semibold text-bg hover:bg-fg ${focus}`}>
                contact me
              </Link>
              <a href="#projects" className={`border border-line bg-bg px-6 py-3.5 hover:border-brand hover:text-brand ${focus}`}>
                view projects ↓
              </a>
            </div>
          </div>
        </section>

        <section id="projects" className={`${wrap} py-20 md:py-28`}>
          <h2 className={h2}>Projects</h2>
          <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {projects.map((p, i) => {
              const Card = p.href ? Link : "div";
              return (
                <li key={p.name} className="bg-bg">
                  <Card
                    href={p.href as string}
                    className={`flex h-full min-h-72 flex-col justify-between gap-10 p-8 ${p.href ? `group hover:bg-surface ${focus}` : ""}`}
                  >
                    <span className="flex items-start justify-between">
                      <span aria-hidden className="font-display text-7xl font-bold leading-none text-line group-hover:text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p.href ? (
                        <span aria-hidden className="text-2xl text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand">
                          ↗
                        </span>
                      ) : (
                        <span className="border border-brand px-2 py-1 text-xs text-brand">in development</span>
                      )}
                    </span>
                    <span>
                      <span className="block text-balance font-display text-3xl font-bold leading-tight tracking-tight">{p.name}</span>
                      <span className="mt-3 block max-w-sm text-pretty font-sans text-base leading-relaxed text-muted">{p.about}</span>
                    </span>
                  </Card>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="stack" className={`${wrap} py-12`}>
          <h2 className={h2}>Tech stack</h2>
          <ul className="mt-10 border-t border-line">
            {stack.map(({ group, tools }) => (
              <li key={group} className="grid gap-3 border-b border-line py-6 md:grid-cols-[12rem_1fr] md:items-baseline">
                <span className="text-sm text-brand">{group}</span>
                <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-2xl text-muted sm:text-4xl">
                  {tools.map((t) => (
                    <li key={t} className="hover:text-fg">{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${wrap} py-20 md:py-28`}>
          <Link href="/contact" className={`group block bg-brand p-8 text-bg md:p-14 ${focus}`}>
            <span className="block text-sm">have a project in mind?</span>
            <span className="mt-4 block font-display text-4xl font-bold tracking-tight sm:text-7xl">
              Work with me <span aria-hidden className="inline-block transition-transform group-hover:translate-x-3">→</span>
            </span>
          </Link>
        </section>
      </main>

      <footer className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-line py-6 text-xs`}>
        <span className="text-muted">© 2026 sw1ft_z</span>
        <div className="flex gap-5">
          {links.map((l) => (
            <a key={l.label} href={l.href} className={link}>{l.label}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
