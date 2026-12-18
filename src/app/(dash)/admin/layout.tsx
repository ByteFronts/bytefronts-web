import { Suspense } from "react";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import { requireAdmin } from "@/lib/roles";

async function Guard({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}

// The sidebar comes from the shared (dash) layout, so admin pages carry no header, footer or nav of their own.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<ContentSkeleton />}>
      <Guard>{children}</Guard>
    </Suspense>
  );
}
