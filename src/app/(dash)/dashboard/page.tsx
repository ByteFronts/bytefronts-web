import type { Metadata } from "next";
import { Suspense } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getViewer } from "@/lib/roles";
import RegisterShell, { Notice } from "@/app/register/RegisterShell";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import AdminView from "@/app/dashboard/views/AdminView";
import ApplicantView from "@/app/dashboard/views/ApplicantView";
import LoggedOutView from "@/app/dashboard/views/LoggedOutView";
import OwnerView from "@/app/dashboard/views/OwnerView";
import SavedNotice from "@/app/dashboard/SavedNotice";
import { isSavedKind } from "@/app/dashboard/saved";

export const metadata: Metadata = { title: "Dashboard" };

const dashboardCopy = {
  eyebrow: "Servers",
  title: ["Get your server", "found."],
  blurb: "Apply to list your Minecraft server. Once you're approved, you can add and manage it here.",
  bullets: ["Log in with Discord, no passwords", "We review every application", "Free to list"],
};

async function DashboardContent({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { error, saved } = await searchParams;

  // Logged-out and unconfigured keep the sign-in page; logged-in users get the dashboard (the shell comes from the layout).
  if (!isSupabaseConfigured()) {
    return (
      <RegisterShell copy={dashboardCopy} backToMineFriend>
        <Notice className="mb-0">
          Supabase isn&apos;t configured yet. Copy <code>.env.example</code> to <code>.env.local</code> and fill in your
          Supabase URL and key.
        </Notice>
      </RegisterShell>
    );
  }

  const viewer = await getViewer();

  if (!viewer) {
    return (
      <RegisterShell copy={dashboardCopy} backToMineFriend>
        <LoggedOutView error={error} />
      </RegisterShell>
    );
  }

  return (
    <>
      {isSavedKind(saved) && <SavedNotice kind={saved} />}
      {viewer.role === "admin" ? (
        <AdminView />
      ) : viewer.role === "owner" ? (
        <OwnerView userId={viewer.user.id} suspended={viewer.ownerStatus === "suspended"} />
      ) : (
        <ApplicantView />
      )}
    </>
  );
}

export default function DashboardPage(props: PageProps<"/dashboard">) {
  return (
    <Suspense fallback={<ContentSkeleton />}>
      <DashboardContent searchParams={props.searchParams} />
    </Suspense>
  );
}
