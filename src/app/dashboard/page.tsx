import type { Metadata } from "next";
import { Suspense } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/config";
import { getViewer } from "@/lib/roles";
import RegisterShell from "@/app/register/RegisterShell";
import DashShell from "./DashShell";
import DashSkeleton from "./DashSkeleton";
import AdminView from "./views/AdminView";
import ApplicantView from "./views/ApplicantView";
import LoggedOutView from "./views/LoggedOutView";
import OwnerView from "./views/OwnerView";

export const metadata: Metadata = { title: `Dashboard · ${siteConfig.name}` };

const dashboardCopy = {
  eyebrow: "Servers",
  title: ["Get your server", "found."],
  blurb: "Apply to list your Minecraft server. Once you're approved, you can add and manage it here.",
  bullets: ["Log in with Discord, no passwords", "We review every application", "Free to list"],
};

async function DashboardContent({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  // Logged-out and unconfigured keep the sign-in page; logged-in users get the dashboard shell.
  if (!isSupabaseConfigured()) {
    return (
      <RegisterShell copy={dashboardCopy} backToMineFriend>
        <p className="notch bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
          Supabase isn&apos;t configured yet. Copy <code>.env.example</code> to <code>.env.local</code> and fill in your
          Supabase URL and key.
        </p>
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
    <DashShell viewer={viewer}>
      {viewer.role === "admin" ? (
        <AdminView />
      ) : viewer.role === "owner" ? (
        <OwnerView userId={viewer.user.id} suspended={viewer.ownerStatus === "suspended"} />
      ) : (
        <ApplicantView />
      )}
    </DashShell>
  );
}

export default function DashboardPage(props: PageProps<"/dashboard">) {
  return (
    <Suspense fallback={<DashSkeleton />}>
      <DashboardContent searchParams={props.searchParams} />
    </Suspense>
  );
}
