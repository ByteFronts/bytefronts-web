import { Suspense } from "react";
import DashShell from "@/app/dashboard/DashShell";
import { requireAdmin } from "@/lib/roles";

async function Shell({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdmin();
  return <DashShell viewer={viewer} wide adminOpen>{children}</DashShell>;
}

// Every admin page renders inside the dashboard shell, so the pages carry no header, footer or nav of their own.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-muted">Loading…</p>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
