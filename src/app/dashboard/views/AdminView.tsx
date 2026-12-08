import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminView() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Admin area</CardTitle>
          <CardDescription>Review applications, owners and servers.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/admin" className={buttonVariants()}>
            Open admin
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
