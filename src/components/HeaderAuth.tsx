import Link from "next/link";
import { Suspense } from "react";
import Avatar from "@/components/Avatar";
import { getDiscordIdentity } from "@/lib/profile";
import { getViewer } from "@/lib/roles";

const loginClass = "btn btn-discord whitespace-nowrap px-4 pb-2.5 pt-2";

function LoginLink() {
  return (
    <Link href="/register" className={loginClass}>
      Login with Discord
    </Link>
  );
}

async function Account({ href }: { href: string }) {
  const viewer = await getViewer();
  if (!viewer) return <LoginLink />;

  const { avatarUrl, name } = getDiscordIdentity(viewer.user);
  return (
    <Link href={href} className="btn gap-2.5 pb-2 pl-1.5 pr-4 pt-1.5">
      <Avatar source="discord" discordUrl={avatarUrl} size={28} className="rounded-full [clip-path:none]" />
      {name || (href === "/profile" ? "Profile" : "Dashboard")}
    </Link>
  );
}

// Shows the signed-in user's button (dashboard by default), or the login button for visitors.
export default function HeaderAuth({ href = "/dashboard" }: { href?: string }) {
  return (
    <Suspense fallback={<LoginLink />}>
      <Account href={href} />
    </Suspense>
  );
}
