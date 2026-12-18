import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Logo from "@/components/Logo";
import PixelScene from "@/components/PixelScene";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The card that holds the sign-in or profile form (shadcn Card look). */
export const shellCard = "rounded-xl bg-surface p-6 text-card-foreground ring-1 ring-foreground/10";

/** A short amber note above the card, e.g. "login didn't complete". */
export function Notice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      role="status"
      className={cn("mb-4 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-sm text-amber-200", className)}
    >
      {children}
    </p>
  );
}

const bullets = [
  "Matching runs in our Discord server",
  "Only your Discord name and avatar are used",
  "No passwords to remember",
];

export function Steps({ step }: { step: 1 | 2 }) {
  return (
    <div className="mb-5">
      <div className="flex gap-2" aria-hidden>
        {[1, 2].map((n) => (
          <span key={n} className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <span
              className={`block h-full rounded-full bg-primary transition-all duration-700 ${n <= step ? "w-full" : "w-0"}`}
            />
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Step {step} of 2</p>
    </div>
  );
}

const playerCopy = {
  eyebrow: "MineFriend",
  title: ["Find your squad.", "Play your way."],
  blurb:
    "Create your player profile in under a minute. We match you with friends and servers that fit how you play.",
  bullets,
};

export default function RegisterShell({
  children,
  copy = playerCopy,
  backToMineFriend = false,
}: {
  children: React.ReactNode;
  copy?: typeof playerCopy;
  backToMineFriend?: boolean;
}) {
  return (
    // On phones the form comes first and the pitch follows it, so the login button is on screen
    // without scrolling past the scene. From md up they sit side by side, pitch on the left.
    <main className="grid flex-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="relative order-last flex flex-col overflow-hidden bg-surface md:order-none">
        <PixelScene startPhase={0.1} />
        {/* The sun and clouds can sit behind the text, so dim the scene behind the copy. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-b from-surface/85 via-surface/55 to-transparent" />
        <div className="relative hidden px-8 pt-6 md:block md:px-10">
          <Logo />
        </div>
        <div className="relative flex-1 px-6 pb-24 pt-10 md:px-10 md:pb-28 md:pt-16">
          <p className="text-sm font-medium text-primary">{copy.eyebrow}</p>
          <h1 className="anim-hero mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            {copy.title[0]}
            <br />
            {copy.title[1]}
          </h1>
          <p className="mt-5 max-w-sm text-muted-foreground">{copy.blurb}</p>
          <ul className="mt-8 space-y-3 text-sm text-foreground/80">
            {copy.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="pixel-ground" aria-hidden />
      </aside>

      <section className="flex flex-col items-center justify-center px-5 py-8 md:px-10 md:py-12">
        <div className="mb-6 w-full max-w-md md:hidden">
          <Logo />
        </div>
        <div className="w-full max-w-md">
          {backToMineFriend && (
            <Link
              href="/minefriend"
              className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mb-4 w-fit")}
            >
              <ArrowLeft aria-hidden />
              Back to MineFriend
            </Link>
          )}
          {children}
        </div>
      </section>
    </main>
  );
}
