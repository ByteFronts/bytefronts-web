import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getDiscordIdentity, normalizeProfile, PROFILE_COLUMNS } from "@/lib/profile";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { deleteRegistration } from "@/app/register/actions";
import { getViewer } from "@/lib/roles";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import { ErrorBanner } from "@/components/form/controls";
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
    return (
      <p className="notch mx-auto mt-16 max-w-md bg-red-400/10 px-4 py-3 text-sm text-red-300">
        Couldn&apos;t load your profile. Please refresh, and check the Supabase migration has been run.
      </p>
    );
  }
  if (!row) redirect("/register");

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
