import { signInWithDiscord } from "@/app/register/actions";
import { Notice, shellCard } from "@/app/register/RegisterShell";
import DiscordSubmit from "@/components/DiscordSubmit";

export default function LoggedOutView({ error }: { error?: string }) {
  return (
    <>
      {error && <Notice>Discord login didn&apos;t complete. Please try again.</Notice>}
      <div className={shellCard}>
        <h2 className="font-display text-2xl font-bold">Server dashboard</h2>
        <p className="mt-3 text-sm text-muted-foreground">Log in with Discord to apply or manage your servers.</p>
        <form action={signInWithDiscord} className="mt-6">
          <input type="hidden" name="next" value="/dashboard" />
          <DiscordSubmit />
        </form>
      </div>
    </>
  );
}
