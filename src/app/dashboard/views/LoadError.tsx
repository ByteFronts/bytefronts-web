import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// A query failed: say so plainly instead of showing an empty list that looks like real data.
export default function LoadError({ title, what }: { title: string; what: string }) {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <Card role="alert">
        <CardHeader>
          <CardTitle>We couldn&apos;t load {what}</CardTitle>
          <CardDescription>Something went wrong on our side. Please refresh the page in a moment.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
