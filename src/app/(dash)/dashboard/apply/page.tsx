import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/config";
import { getViewer } from "@/lib/roles";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import ApplyForm from "@/app/dashboard/ApplyForm";

export const metadata: Metadata = { title: `Apply · ${siteConfig.name}` };

async function ApplyContent() {
  const viewer = await getViewer();
  if (!viewer || viewer.role !== "player") redirect("/dashboard");

  const supabase = await createClient();
  const { data: pending } = await supabase
    .from("owner_applications")
    .select("id")
    .eq("status", "pending")
    .limit(1)
    .maybeSingle();
  if (pending) redirect("/dashboard");

  return <ApplyForm />;
}

export default function ApplyPage() {
  return (
    <div className="site-tokens max-w-xl">
      <Suspense fallback={<ContentSkeleton />}>
        <ApplyContent />
      </Suspense>
    </div>
  );
}
