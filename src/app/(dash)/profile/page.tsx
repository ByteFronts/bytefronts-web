import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getDiscordIdentity, normalizeProfile, PROFILE_COLUMNS } from "@/lib/profile";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { deleteRegistration } from "@/app/register/actions";
import { getViewer } from "@/lib/roles";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import { ErrorBanner } from "@/components/form/controls";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ProfileEditor from "./ProfileEditor";

export const metadata: Metadata = { title: "Profile" };

async function ProfileContent({ searchParams }: { searchParams: Promise<{ delete_error?: string }> }) {
  const { delete_error } = await searchParams;
  if (!isSupabaseConfigured()) redirect("/register");

  const viewer = await getViewer();
  if (!viewer) redirect("/register");
  const user = viewer.user;
  const supabase = await createClient();

  const { data: row, error } = await supabase
    .from("registrations")
    .select(PROFILE_COLUMNS)
    .eq("user_id", user.id)
    .maybeSingle();
  // Only send people to /register when they truly have no profile. On a read error,
  // redirecting would bounce between /register and /profile forever.
  if (error) {
    console.error("[profile] couldn't read registration", error.message);
    return (
      <Card role="alert" className="max-w-xl">
        <CardHeader>
          <CardTitle>We couldn&apos;t load your profile</CardTitle>
          <CardDescription>Something went wrong on our side. Please refresh the page in a moment.</CardDescription>
        </CardHeader>
      </Card>
    );
  }
  if (!row) {
    // Players sign up through /register. Owners and admins already have the dashboard, so keep them in it
    // and offer the player profile as an extra instead of bouncing them out.
    if (viewer.role === "player") redirect("/register");
    return (
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>You don&apos;t have a player profile yet</CardTitle>
          <CardDescription>
            A player profile lets other players find you on MineFriend. Your server dashboard works without one.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/register" className={buttonVariants({ size: "lg" })}>
            Create player profile
          </Link>
        </CardContent>
      </Card>
    );
  }

  const discord = getDiscordIdentity(user);
  const profile = normalizeProfile(row);
  if (!profile.display_name) profile.display_name = discord.name;

  // Everyone (players, owners, admins) sees the profile inside the dashboard shell (from the layout).
  return (
    <div className="site-tokens">
      {delete_error && (
        <ErrorBanner>
          We couldn&apos;t delete your account. Nothing was changed. Please try again, or email contact@bytefronts.com and
          we&apos;ll do it for you.
        </ErrorBanner>
      )}
      <ProfileEditor initial={profile} discordAvatar={discord.avatarUrl} deleteAction={deleteRegistration} embedded />
    </div>
  );
}

export default function ProfilePage({ searchParams }: { searchParams: Promise<{ delete_error?: string }> }) {
  return (
    <Suspense fallback={<ContentSkeleton />}>
      <ProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
