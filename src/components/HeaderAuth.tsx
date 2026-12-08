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

async function Account() {
  const viewer = await getViewer();
  if (!viewer) return <LoginLink />;

  const { avatarUrl, name } = getDiscordIdentity(viewer.user);
  // Owners and admins land in the dashboard (the profile is a page inside it); players go straight to their profile.
  const isOwner = viewer.role !== "player";
  return (
    <Link href={isOwner ? "/dashboard" : "/profile"} className="btn gap-2.5 pb-2 pl-1.5 pr-4 pt-1.5">
      <Avatar source="discord" discordUrl={avatarUrl} size={28} className="rounded-full [clip-path:none]" />
      {name || (isOwner ? "Dashboard" : "Profile")}
    </Link>
  );
}

// Shows the signed-in user's profile or dashboard button, or the login button for visitors.
export default function HeaderAuth() {
  return (
    <Suspense fallback={<LoginLink />}>
      <Account />
    </Suspense>
  );
}
