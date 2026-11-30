import { Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-muted-foreground">{description}</p>
      </header>
      <Card className="flex flex-col items-center gap-3 border-dashed px-6 py-16 text-center shadow-none">
        <Sparkles className="size-6 text-primary" aria-hidden="true" />
        <p className="font-semibold text-foreground">Coming soon</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          This section is not available yet. Use the navigation to return to
          your dashboard.
        </p>
      </Card>
    </section>
  );
}
