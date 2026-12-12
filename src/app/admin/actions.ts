"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/roles";
import { reasonSchema } from "@/lib/owners";
import type { FormState } from "@/app/register/actions";
import { notifyOwner } from "./notify";

const GENERIC = "Something went wrong. Please try again.";

// RPCs raise the bare message text (`not_pending`, `reason_required`, ...).
// `publicList`: the action changes what the public /servers page shows (hide/unhide a server,
// suspend/reactivate an owner), so that cached page must be rebuilt too.
async function call(name: string, args: Record<string, unknown>, opts: { publicList?: boolean } = {}): Promise<FormState> {
  const supabase = await createClient();
  const { error } = await supabase.rpc(name, args);
  if (error) {
    if (error.message === "not_pending") return { error: "This application was already reviewed." };
    if (error.message === "reason_required") return { fieldErrors: { reason: ["Enter a reason"] } };
    // unique_violation on user_roles: the applicant already has a role (e.g. they are an admin).
    if (error.code === "23505") return { error: "This player already has a role (owner or admin), so they can't be approved again." };
    console.error(`[admin] ${name} failed:`, error.code, error.message);
    return { error: GENERIC };
  }
  revalidatePath("/admin", "layout");
  if (opts.publicList) {
    revalidatePath("/servers");
    revalidatePath("/dashboard");
  }
  return { ok: true };
}

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "");

function reason(fd: FormData) {
  const r = reasonSchema.safeParse(fd.get("reason") ?? "");
  return r.success ? { value: r.data } : { state: { fieldErrors: { reason: r.error.issues.map((i) => i.message) } } as FormState };
}

export async function approveApplication(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const supabase = await createClient();
  const { data: app } = await supabase.from("owner_applications").select("user_id").eq("id", id).maybeSingle();
  const res = await call("approve_application", { app_id: id });
  if (res.ok && app) await notifyOwner(app.user_id, "approved");
  return res;
}

export async function rejectApplication(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const r = reason(fd);
  if (!("value" in r)) return r.state;
  const id = str(fd, "id");
  const supabase = await createClient();
  const { data: app } = await supabase.from("owner_applications").select("user_id").eq("id", id).maybeSingle();
  const res = await call("reject_application", { app_id: id, reason: r.value });
  if (res.ok && app) await notifyOwner(app.user_id, "rejected", r.value);
  return res;
}

export async function setServerHidden(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const hidden = str(fd, "hidden") === "true";
  if (!hidden) return call("set_server_hidden", { server_id: str(fd, "id"), hidden, reason: null }, { publicList: true });
  const r = reason(fd);
  if (!("value" in r)) return r.state;
  const id = str(fd, "id");
  const supabase = await createClient();
  const { data: server } = await supabase.from("servers").select("owner_id").eq("id", id).maybeSingle();
  const res = await call("set_server_hidden", { server_id: id, hidden, reason: r.value }, { publicList: true });
  if (res.ok && server) await notifyOwner(server.owner_id, "removed", r.value);
  return res;
}

export async function setOwnerStatus(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const status = z.enum(["active", "suspended"]).safeParse(str(fd, "status"));
  if (!status.success) return { error: GENERIC };
  const target = str(fd, "user_id");
  const res = await call("set_owner_status", { target, status: status.data }, { publicList: true });
  if (res.ok) await notifyOwner(target, status.data === "suspended" ? "suspended" : "reactivated");
  return res;
}

export async function markAuditReviewed(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const ids = fd.getAll("ids").map(String);
  if (ids.length === 0) return { ok: true };
  return call("mark_audit_reviewed", { ids });
}
