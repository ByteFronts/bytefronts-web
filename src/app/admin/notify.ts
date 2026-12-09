import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";
import { CONTACT_EMAIL } from "@/lib/contact";

type Event = "approved" | "rejected" | "suspended" | "reactivated" | "removed";

const COPY: Record<Event, { subject: string; line: string }> = {
  approved: { subject: "Your server application was approved", line: "Your server owner application was approved. You can now add your server from your dashboard." },
  rejected: { subject: "Your server application was not approved", line: "Thanks for applying. We couldn't approve your server owner application this time." },
  suspended: { subject: "Your owner account was suspended", line: "Your server owner account has been suspended, so your servers are no longer editable or listed." },
  reactivated: { subject: "Your owner account was reactivated", line: "Your server owner account has been reactivated." },
  removed: { subject: "Your server was removed from the listing", line: "One of your servers was removed from the ByteFronts listing." },
};

// Best-effort: a failed email never fails the admin action. `reason` is admin-written text.
export async function notifyOwner(userId: string, event: Event, reason?: string | null) {
  try {
    const key = process.env.RESEND_API_KEY;
    const domain = process.env.RESEND_EMAIL_DOMAIN;
    if (!key || !domain) return console.error("[notify] RESEND_API_KEY or RESEND_EMAIL_DOMAIN is not set");

    const supabase = await createClient();
    const { data } = await supabase
      .from("owner_applications")
      .select("contact_email")
      .eq("user_id", userId)
      .not("contact_email", "is", null)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!data?.contact_email) return; // applied before the email question existed

    const { subject, line } = COPY[event];
    const text = [`Hi,`, "", line, reason ? `\nReason: ${reason}` : "", `\nQuestions? Reply to this email or write to ${CONTACT_EMAIL}.`, "", "ByteFronts"].join("\n");
    const { error } = await new Resend(key).emails.send({
      from: `ByteFronts <no-reply@${domain}>`,
      to: data.contact_email,
      replyTo: CONTACT_EMAIL,
      subject,
      text,
    });
    if (error) console.error("[notify] send failed:", error.name, error.message);
  } catch (e) {
    console.error("[notify] failed:", e);
  }
}
