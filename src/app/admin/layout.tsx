import { Suspense } from "react";
import DashShell from "@/app/dashboard/DashShell";
import DashSkeleton from "@/app/dashboard/DashSkeleton";
import { requireAdmin } from "@/lib/roles";

async function Shell({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdmin();
  return <DashShell viewer={viewer} wide adminOpen>{children}</DashShell>;
}

// Every admin page renders inside the dashboard shell, so the pages carry no header, footer or nav of their own.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<DashSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
