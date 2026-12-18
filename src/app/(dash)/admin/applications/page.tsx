import { ListSkeleton } from "@/app/dashboard/DashSkeleton";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { siteConfig } from "@/lib/config";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: `Applications · Admin · ${siteConfig.name}` };

const STATUSES = ["pending", "approved", "rejected"] as const;
type Status = (typeof STATUSES)[number];

async function List({ searchParams }: { searchParams: PageProps<"/admin/applications">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const raw = Array.isArray(sp.status) ? sp.status[0] : sp.status;
  const status: Status = STATUSES.includes(raw as Status) ? (raw as Status) : "pending";

  const supabase = await createClient();
  const { data } = await supabase
    .from("owner_applications")
    .select("id, server_name, discord_username, created_at, reviewed_at, reject_reason")
    .eq("status", status)
    // Pending: oldest first (queue). History: most recently reviewed first.
    .order(status === "pending" ? "created_at" : "reviewed_at", { ascending: status === "pending" })
    .limit(50);

  return (
    <>
      <nav className="flex gap-2" aria-label="Application status">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={s === "pending" ? "/admin/applications" : `/admin/applications?status=${s}`}
            aria-current={s === status ? "page" : undefined}
            className={buttonVariants({ variant: s === status ? "default" : "outline", size: "sm" }) + " capitalize"}
          >
            {s}
          </Link>
        ))}
      </nav>
      {!data?.length ? (
        <p className="rounded-lg border px-6 py-10 text-muted-foreground">No {status} applications.</p>
      ) : (
        <ul className="space-y-3">
          {data.map((a) => (
            <li key={a.id}>
              <Card size="sm">
                <CardContent className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="truncate font-medium">{a.server_name}</h2>
                    <p className="text-sm text-muted-foreground">
                      {a.discord_username} · {new Date(a.reviewed_at ?? a.created_at).toLocaleDateString("en-GB")}
                    </p>
                    {a.reject_reason && <p className="mt-1 text-sm">Reason: {a.reject_reason}</p>}
                  </div>
                  <Link href={`/admin/applications/${a.id}`} className={buttonVariants({ variant: "outline" })}>
                    {status === "pending" ? "Review" : "View"}
                  </Link>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function ApplicationsPage(props: PageProps<"/admin/applications">) {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Applications</h1>
      <Suspense fallback={<ListSkeleton />}>
        <List searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
