"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { serverSchema } from "@/lib/servers";
import { MAX_SERVERS_PER_OWNER } from "@/lib/config";
import { getViewer } from "@/lib/roles";
import type { FormState } from "@/app/register/actions";
import { announceServer } from "./announce";

// Only these fields are read from the form: never owner, Discord ID, status or hidden flags.
function parseServer(formData: FormData) {
  return serverSchema.safeParse({
    name: formData.get("name") ?? "",
    address: formData.get("address") ?? "",
    edition: formData.get("edition"),
    description: formData.get("description") ?? "",
    play_styles: formData.getAll("play_styles").map(String),
    discord_invite: formData.get("discord_invite") ?? "",
  });
}

const CAP_ERROR = `You can list up to ${MAX_SERVERS_PER_OWNER} servers.`;
const SUSPENDED = "Your owner account is suspended.";

function revalidateServers() {
  revalidatePath("/dashboard");
  revalidatePath("/servers");
}

export async function createServer(_prev: FormState, formData: FormData): Promise<FormState> {
  const viewer = await getViewer();
  if (!viewer) return { error: "Your session expired. Please log in with Discord again." };
  if (viewer.role !== "owner") return { error: "Only server owners can add servers." };

  const parsed = parseServer(formData);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };

  const supabase = await createClient();
  const { count } = await supabase
    .from("servers")
    .select("id", { count: "exact", head: true })
    .eq("owner_id", viewer.user.id);
  if ((count ?? 0) >= MAX_SERVERS_PER_OWNER) return { error: CAP_ERROR };

  // owner_id comes from the column default (auth.uid()).
  const { data, error } = await supabase.from("servers").insert(parsed.data).select("id").single();
  if (error || !data) {
    if (error?.code === "23505") return { fieldErrors: { address: ["That server is already registered"] } };
    if (error?.message.includes("server_limit")) return { error: CAP_ERROR };
    if (viewer.ownerStatus === "suspended") return { error: SUSPENDED };
    return { error: "Something went wrong adding your server. Please try again." };
  }

  const id = data.id as string;
  after(() => announceServer(id));
  revalidateServers();
  redirect("/dashboard?saved=added");
}

export async function updateServer(_prev: FormState, formData: FormData): Promise<FormState> {
  const viewer = await getViewer();
  if (!viewer) return { error: "Your session expired. Please log in with Discord again." };
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: "Missing server." };

  const parsed = parseServer(formData);
  if (!parsed.success) return { fieldErrors: z.flattenError(parsed.error).fieldErrors };

  const supabase = await createClient();
  // RLS limits this to the caller's own servers while they're an active owner.
  const { data, error } = await supabase.from("servers").update(parsed.data).eq("id", id).select("id");
  if (error?.code === "23505") return { fieldErrors: { address: ["That server is already registered"] } };
  if (error || !data?.length) {
    if (viewer.ownerStatus === "suspended") return { error: SUSPENDED };
    return { error: "Something went wrong saving your server. Please try again." };
  }

  revalidateServers();
  redirect("/dashboard?saved=updated");
}

export async function deleteServer(_prev: FormState, formData: FormData): Promise<FormState> {
  const id = String(formData.get("id") ?? "");
  if (!id) return { error: "Missing server." };
  const supabase = await createClient();
  // RLS: active owners delete their own unhidden servers; admins delete any. A blocked delete returns 0 rows, not an error.
  const { data, error } = await supabase.from("servers").delete().eq("id", id).select("id");
  if (error || !data?.length) {
    if (error) console.error("[servers] delete failed:", error.code, error.message);
    return { error: "Couldn't delete this server. It may be hidden by an admin, or your account is suspended." };
  }
  revalidateServers();
  revalidatePath("/admin", "layout");
  // Owners deleting from their dashboard get the same "saved" notice as add and edit; admins stay on their list.
  if (formData.get("from") === "dashboard") redirect("/dashboard?saved=deleted");
  return { ok: true };
}
