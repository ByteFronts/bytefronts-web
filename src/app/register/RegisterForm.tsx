"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { saveProfile, type FormState } from "./actions";
import LogoutButton from "@/app/dashboard/LogoutButton";
import { Loader2 } from "lucide-react";
import { Steps, shellCard } from "./RegisterShell";
import Avatar from "@/components/Avatar";
import Confetti from "@/components/Confetti";
import { Chips, ErrorBanner, Field, Segmented, inputClass } from "@/components/form/controls";
import { buttonVariants } from "@/components/ui/button";
import { EDITIONS, LOOKING_FOR, PLAY_STYLES, PLAY_TIMES, siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const card = shellCard;
const wide = cn(buttonVariants({ size: "lg" }), "h-10 w-full");

export default function RegisterForm({ discordName, discordAvatar }: { discordName: string; discordAvatar: string | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProfile, {});
  const fe = state.fieldErrors ?? {};

  const [edition, setEdition] = useState("java");
  const [styles, setStyles] = useState<string[]>([]);
  const [playTime, setPlayTime] = useState("evenings");
  const [lookingFor, setLookingFor] = useState<string[]>(["friends"]);
  const [bio, setBio] = useState("");

  if (state.ok) {
    return (
      <div className={`${card} anim-hero`}>
        <Steps step={2} />
        <Confetti trigger={1} />
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden>
          <circle cx="28" cy="28" r="24" stroke="#5bd66a" strokeWidth="4" strokeLinecap="round" className="anim-draw-circle" />
          <path d="M17 29l8 8 15-17" stroke="#5bd66a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="anim-draw-check" />
        </svg>
        <h2 className="mt-4 font-display text-2xl font-bold">You&apos;re in!</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Your profile is saved. Open our Discord server and the matching bot will message you when it finds your
          squad.
        </p>
        <a
          href={siteConfig.discordInvite}
          className={cn(wide, "mt-6 bg-discord text-white hover:bg-discord-hover")}
        >
          Open the Discord server
        </a>
        <Link href="/profile" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-3 h-10 w-full")}>
          Edit my profile
        </Link>
      </div>
    );
  }

  return (
    <div className={card}>
      <Steps step={2} />
      <h2 className="font-display text-2xl font-bold">Your player profile</h2>

      <div className="mt-5 flex items-center gap-3 rounded-lg bg-secondary p-3">
        <Avatar source="discord" discordUrl={discordAvatar} size={32} />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted-foreground">Logged in with Discord</p>
          <p className="truncate text-sm font-medium">{discordName}</p>
        </div>
        <LogoutButton className="cursor-pointer text-xs text-primary hover:underline">Change</LogoutButton>
      </div>

      <form action={action} className="mt-5 space-y-5">
        <input type="hidden" name="_form" value="register" />

        <Field label="Minecraft username" htmlFor="minecraft_username" error={fe.minecraft_username?.[0]}>
          <input
            id="minecraft_username"
            name="minecraft_username"
            placeholder="e.g. Steve_Builder"
            autoComplete="off"
            className={inputClass}
            required
          />
        </Field>

        <Field label="Edition" error={fe.edition?.[0]}>
          <Segmented name="edition" value={edition} onChange={setEdition} options={EDITIONS} />
        </Field>

        <Field label="Play style" hint="Pick all that fit" error={fe.play_styles?.[0]}>
          <Chips name="play_styles" value={styles} onChange={setStyles} options={PLAY_STYLES} />
        </Field>

        <Field label="When do you play?" error={fe.play_time?.[0]}>
          <Segmented name="play_time" value={playTime} onChange={setPlayTime} options={PLAY_TIMES} />
        </Field>

        <Field label="I am looking for" error={fe.looking_for?.[0]}>
          <Chips name="looking_for" value={lookingFor} onChange={setLookingFor} options={LOOKING_FOR} />
        </Field>

        <Field label="About you" htmlFor="bio" hint={`${bio.length} / 200`} error={fe.bio?.[0]}>
          <textarea
            id="bio"
            name="bio"
            rows={3}
            maxLength={200}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us a little about how you play..."
            className={inputClass}
          />
        </Field>

        <div>
          <label className="flex items-start gap-2.5 text-xs text-muted-foreground">
            <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary" />
            <span>
              I&apos;m 13 or older and I agree to share this profile with the MineFriend matching system, as
              described in the{" "}
              <Link href="/privacy" target="_blank" className="text-brand underline">Privacy Policy</Link>. I can delete it at
              any time.
            </span>
          </label>
          {fe.consent && <p className="mt-1.5 text-xs text-destructive">{fe.consent[0]}</p>}
        </div>

        {state.error && <ErrorBanner>{state.error}</ErrorBanner>}

        <button type="submit" disabled={pending} aria-busy={pending} className={cn(wide, "cursor-pointer disabled:cursor-wait")}>
          {pending && <Loader2 className="animate-spin" aria-hidden />}
          {pending ? "Creating your profile…" : "Create my profile"}
        </button>
      </form>
    </div>
  );
}
