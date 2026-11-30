import { Link } from "react-router";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Page not found</p>
      <h1 className="text-3xl font-bold text-foreground">This moment does not exist yet.</h1>
      <p className="max-w-sm text-muted-foreground">
        The page you are looking for may have moved. Head back to SELINGKAR to continue.
      </p>
      <Button asChild>
        <Link to="/">Back to SELINGKAR</Link>
      </Button>
    </div>
  );
}
