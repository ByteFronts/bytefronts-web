import { signInWithDiscord } from "@/app/register/actions";
import { card } from "./card";

export default function LoggedOutView({ error }: { error?: string }) {
  return (
    <>
      {error && (
        <p className="notch mb-4 bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
          Discord login didn&apos;t complete. Please try again.
        </p>
      )}
      <div className={card}>
        <h2 className="font-display text-2xl font-bold">Server dashboard</h2>
        <p className="mt-3 text-sm text-muted">Log in with Discord to apply or manage your servers.</p>
        <form action={signInWithDiscord} className="mt-6">
          <input type="hidden" name="next" value="/dashboard" />
          <button type="submit" className="btn btn-discord w-full">
            Continue with Discord
          </button>
        </form>
      </div>
    </>
  );
}
