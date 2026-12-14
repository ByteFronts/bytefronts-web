import Link from "next/link";
import AsciiField from "@/components/AsciiField";
import MatchCard from "@/components/MatchCard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import Spotlight from "@/components/Spotlight";
import { siteConfig } from "@/lib/config";

const team = [
  { name: "sw1ft_z", role: "Founder & Developer", bio: "Don't be afraid to make a difference.", href: "/portfolio/sw1ft_z" },
  { name: "adx0.ry", role: "Software Engineer", bio: "La peace" },
];

const links = [
  { href: "#work", label: "Our work" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

const h2 = "font-medium text-4xl leading-none tracking-[-0.025em] sm:text-5xl";

// The ByteFronts company page is strictly black and white (.mono re-points the brand tokens).
// Layout is a "blueprint frame": one column between dashed rails, sections split by .bp-join lines.
export default function Home() {
  return (
    <div className="mono contents">
      <SiteHeader mono links={links} cta={{ href: "/contact", label: "Contact us" }} collapse />

      <main className="bp-dots flex-1 px-3 sm:px-6">
        <div className="bp-frame mx-auto w-full max-w-6xl">
          <section className="relative">
            <Spotlight />
            <div className="relative grid gap-12 px-6 pb-16 pt-20 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:pb-24 md:pt-32">
              <div>
                <h1 className="anim-hero max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.035em]">
                  We build the ideas others overlook.
                </h1>
                <p
                  className="anim-hero mt-8 max-w-md text-lg leading-relaxed text-muted"
                  style={{ animationDelay: "0.12s" }}
                >
                  In a world chasing the future, we choose to build it.
                </p>
                <div className="anim-hero mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.2s" }}>
                  <a href="#work" className="btn btn-brand">View our work</a>
                  <Link href="/contact" className="btn">Contact us</Link>
                </div>
              </div>

              <div className="anim-hero flex flex-col gap-3 text-sm md:w-56" style={{ animationDelay: "0.3s" }}>
                <p className="bp-callout px-4 py-3">
                  <span className="block text-muted">Built by</span>
                  2 Gamers, for all Gamers
                </p>
                <Link href="/minefriend" className="bp-callout px-4 py-3">
                  <span className="block text-muted">Live now</span>
                  MineFriend →
                </Link>
              </div>
            </div>
          </section>

          <section id="work" className="bp-join">
            <h2 className={`${h2} px-6 pb-10 pt-10 md:px-12 md:pt-14`}>What we&apos;re building</h2>

            <article className="grid border-t border-dashed border-line md:grid-cols-[1fr_minmax(0,26rem)]">
              <div className="flex flex-col px-6 py-10 md:px-12 md:py-14">
                <p className="text-sm text-muted">Available now</p>
                <h3 className="mt-2 font-display text-4xl font-bold tracking-tight">MineFriend</h3>
                <p className="mt-4 max-w-md leading-relaxed text-muted">
                  Minecraft matching built around how you play. Find friends and servers that fit your style, right
                  inside Discord.
                </p>
                <Link href="/minefriend" className="btn btn-brand mt-8 w-fit md:mt-auto">
                  Open MineFriend
                </Link>
              </div>
              <div className="border-t border-dashed border-line px-6 py-10 md:border-l md:border-t-0 md:px-10 md:py-14">
                <div className="slot p-4 pb-5">
                  <MatchCard
                    label="Try it: tap a tag"
                    name="Alex"
                    subtitle="Java, evenings, chill"
                    match={87}
                    avatar="brand"
                    tags={[{ text: "Survival", active: true }, { text: "Redstone" }, { text: "Building" }]}
                  />
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-2 border-t border-dashed border-line px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-12">
              <h3 className="text-lg font-medium">Next project</h3>
              <p className="text-sm text-muted">In development. A website for a film studio.</p>
            </div>
          </section>

          {/* clip with a margin so the canvas stays inside but the .bp-join corner squares still show */}
          <section id="team" className="bp-join relative [overflow-clip-margin:8px] [overflow:clip]">
            <AsciiField rgb="242, 245, 247" />
            <h2 data-ascii-quiet className={`relative w-fit ${h2} px-6 pb-10 pt-10 md:px-12 md:pt-14`}>
              The people behind the work
            </h2>
            <ul className="relative grid border-t border-dashed border-line md:grid-cols-2">
              {team.map((m, i) => (
                <li
                  key={m.name}
                  className={`bg-bg/80 px-6 py-10 md:px-10 ${i > 0 ? "border-t border-dashed border-line md:border-l md:border-t-0" : ""}`}
                >
                  <span
                    aria-hidden
                    className="flex h-12 w-12 rounded-full items-center justify-center bg-surface text-sm font-semibold uppercase"
                  >
                    {m.name.slice(0, 2)}
                  </span>
                  <h3 className="mt-6 text-lg font-medium">{m.name}</h3>
                  <p className="text-sm text-muted">{m.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-fg/80">{m.bio}</p>
                  {m.href && (
                    <Link href={m.href} className="nav-link mt-4 inline-block text-sm">
                      View portfolio →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className="bp-join p-3 sm:p-6">
            <div className="panel rounded-3xl bg-fg shadow-none [--ring:var(--bg)] [clip-path:none] px-6 py-10 text-bg md:px-12 md:py-14">
              <h2 className={h2}>Get in touch</h2>
              <p className="mt-5 max-w-md leading-relaxed text-bg/70">
                Questions, partnerships or feedback? Send us a message, or reach the team on Discord.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-brand bg-bg text-fg">Send us a message</Link>
                <a href={siteConfig.discordInvite} className="btn text-bg">Join our Discord</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter mono />
    </div>
  );
}
