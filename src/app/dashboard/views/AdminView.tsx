import Link from "next/link";
import { card } from "./card";

export default function AdminView() {
  return (
    <div className={card}>
      <h2 className="font-display text-2xl font-bold">Server dashboard</h2>
      <p className="mt-3 text-sm text-muted">You&apos;re an admin. Review applications and servers from the admin area.</p>
      <Link href="/admin" className="btn mt-6 w-full">
        Admin
      </Link>
    </div>
  );
}
