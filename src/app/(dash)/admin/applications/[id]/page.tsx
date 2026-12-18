import { ListSkeleton } from "@/app/dashboard/DashSkeleton";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { isDiscordInvite } from "@/lib/servers";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ApproveForm, RejectForm } from "./ReviewForms";

export const metadata: Metadata = { title: `Application · Admin · ${siteConfig.name}` };

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = await createClient();
  // A malformed id makes Postgres error on the uuid cast; both cases are a 404.
  const { data: a } = await supabase.from("owner_applications").select("*").eq("id", id).maybeSingle();
  if (!a) notFound();

  const rows: [string, React.ReactNode][] = [
    ["Server name", a.server_name],
    ["Address", a.server_address],
    ["Edition", a.edition],
    ["About", a.server_about],
    ["Play styles", [...a.play_styles, a.play_styles_other].filter(Boolean).join(", ")],
    ["Player base", a.player_base_size],
    ["Community size", a.community_size],
    ["Running since", a.running_since],
    [
      "Discord invite",
      isDiscordInvite(a.discord_link) ? (
        <a href={a.discord_link} rel="noopener noreferrer" className="underline underline-offset-4">
          {a.discord_link}
        </a>
      ) : (
        "Not a valid Discord invite"
      ),
    ],
    ["Why join", a.why_join],
    ["Contact email", a.contact_email ?? "Not provided"],
    ["Applicant", `${a.discord_username} (${a.discord_id})`],
    ["Submitted", new Date(a.created_at).toLocaleString("en-GB")],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <Card>
        <CardContent>
          <dl className="space-y-4">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-medium text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-sm break-words whitespace-pre-wrap">{v}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
      <Card className="h-fit">
        <CardContent className="space-y-6">
          {a.status === "pending" ? (
            <>
              <ApproveForm id={a.id} />
              <RejectForm id={a.id} />
            </>
          ) : (
            <div>
              <Badge variant={a.status === "approved" ? "default" : "destructive"} className="capitalize">
                {a.status}
              </Badge>
              {a.reject_reason && <p className="mt-2 text-sm text-muted-foreground">Reason: {a.reject_reason}</p>}
              {a.reviewed_at && (
                <p className="mt-2 text-xs text-muted-foreground">{new Date(a.reviewed_at).toLocaleString("en-GB")}</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function ApplicationPage(props: PageProps<"/admin/applications/[id]">) {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Application</h1>
      <Suspense fallback={<ListSkeleton />}>
        <Detail params={props.params} />
      </Suspense>
    </div>
  );
}
