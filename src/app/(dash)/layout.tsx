import { Suspense } from "react";
import DashShell from "@/app/dashboard/DashShell";
import DashSkeleton from "@/app/dashboard/DashSkeleton";
import { getViewer } from "@/lib/roles";

async function Shell({ children }: { children: React.ReactNode }) {
  const viewer = await getViewer();
  // Signed-out visitors get each page's own sign-in screen instead of the sidebar.
  if (!viewer) return <>{children}</>;
  return <DashShell viewer={viewer}>{children}</DashShell>;
}

// /dashboard, /profile and /admin share this layout, so the sidebar stays mounted while you move
// between them and only the content area loads. The viewer is read once here, not once per page.
export default function DashLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
