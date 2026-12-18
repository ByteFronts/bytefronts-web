import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getViewer } from "@/lib/roles";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ContentSkeleton } from "@/app/dashboard/DashSkeleton";
import { updateServer } from "@/app/dashboard/servers/actions";
import ServerForm from "@/app/dashboard/servers/ServerForm";

export const metadata: Metadata = { title: "Edit server" };

async function EditServerContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await getViewer();
  if (viewer?.role !== "owner") redirect("/dashboard");

  const supabase = await createClient();
  const { data: server } = await supabase
    .from("servers")
    .select("id, name, address, edition, description, play_styles, discord_invite")
    .eq("id", id)
    .eq("owner_id", viewer.user.id)
    .maybeSingle();
  if (!server) notFound();

  if (viewer.ownerStatus === "suspended") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-2xl font-bold">{server.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p role="status" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Your owner account is suspended. Your servers are hidden and can&apos;t be changed.
          </p>
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-10 w-full")}>
            Back to dashboard
          </Link>
        </CardContent>
      </Card>
    );
  }

  return <ServerForm action={updateServer} initial={server} submitLabel="Save changes" />;
}

export default function EditServerPage(props: PageProps<"/dashboard/servers/[id]/edit">) {
  return (
    <div className="max-w-xl">
      <Suspense fallback={<ContentSkeleton />}>
        <EditServerContent params={props.params} />
      </Suspense>
    </div>
  );
}
