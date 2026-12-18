import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./env";

export function isAdminClientConfigured() {
  return Boolean(supabaseUrl && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

// Service-role client: bypasses RLS. Server-side only, and only for things a user can't do for themselves
// (like deleting their own login). Never import this from a client component.
export function createAdminClient() {
  return createClient(supabaseUrl!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
