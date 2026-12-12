import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { getDiscordIdentity } from "@/lib/profile";
import RegisterForm from "./RegisterForm";
import DiscordSubmit from "@/components/DiscordSubmit";
import RegisterShell, { Notice, Steps, shellCard } from "./RegisterShell";
import { signInWithDiscord } from "./actions";

export const metadata: Metadata = { title: "Join MineFriend" };

async function RegisterContent({ searchParams }: { searchParams: Promise<{ error?: string; deleted?: string }> }) {
  const { error, deleted } = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <Notice>
        Supabase isn&apos;t configured yet. Copy <code>.env.example</code> to <code>.env.local</code> and fill in
        your Supabase URL and key.
      </Notice>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        {error && <Notice>Discord login didn&apos;t complete. Please try again.</Notice>}
        {deleted && <Notice>Your profile and login were deleted. You can join again any time.</Notice>}
        <div className={shellCard}>
          <Steps step={1} />
          <h2 className="font-display text-2xl font-bold">Join MineFriend</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Log in with Discord to create your player profile. Matching happens in our Discord server.
          </p>
          <form action={signInWithDiscord} className="mt-6">
            <DiscordSubmit />
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            We only read your Discord username and avatar. We never post for you.
          </p>
          <p className="mt-5 border-t border-border pt-4 text-center text-xs text-muted-foreground">
            Already registered? Just log in to update your profile.
          </p>
        </div>
      </>
    );
  }

  const { data: existing } = await supabase
    .from("registrations")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (existing) redirect("/profile");

  const discord = getDiscordIdentity(user);
  return <RegisterForm discordName={discord.name} discordAvatar={discord.avatarUrl} />;
}

export default function RegisterPage(props: PageProps<"/register">) {
  return (
    <RegisterShell backToMineFriend>
      <Suspense fallback={<div aria-label="Loading" className={`${shellCard} h-72 animate-pulse`} />}>
        <RegisterContent searchParams={props.searchParams} />
      </Suspense>
    </RegisterShell>
  );
}
