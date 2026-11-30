import { MapPin, UsersRound } from "lucide-react";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ACTIVITY_CATEGORIES } from "@/data/seed";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { ActivityListing } from "@/types/activity";

const STATUS_LABELS: Record<ActivityListing["status"], string> = {
  OPEN: "Open",
  FILLING: "Filling up",
  FULL: "Full",
  SCHEDULED: "Scheduled",
};

const STATUS_VARIANTS: Record<
  ActivityListing["status"],
  "default" | "secondary" | "outline"
> = {
  OPEN: "default",
  FILLING: "secondary",
  FULL: "outline",
  SCHEDULED: "outline",
};

interface ActivityCardProps {
  activity: ActivityListing;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const category = ACTIVITY_CATEGORIES.find(
    (entry) => entry.id === activity.categoryId,
  );
  const Icon = category?.icon;
  const spotsLeft = activity.groupCapacity - activity.currentParticipants;

  return (
    <Link
      to={`/app/discover/${activity.id}`}
      className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <div
          className={cn(
            "flex h-28 items-center justify-center bg-gradient-to-br",
            category?.gradient ?? "from-primary to-primary",
          )}
        >
          {Icon ? (
            <Icon className="size-10 text-white/90" aria-hidden="true" />
          ) : null}
        </div>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-tight">
              {activity.title}
            </CardTitle>
            <Badge variant={STATUS_VARIANTS[activity.status]}>
              {STATUS_LABELS[activity.status]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3">
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {activity.description}
          </p>
          <div className="mt-auto flex flex-col gap-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              {activity.area}
            </span>
            <span className="flex items-center gap-1.5">
              <UsersRound className="size-3.5 shrink-0" aria-hidden="true" />
              {activity.currentParticipants}/{activity.groupCapacity} joined
              {spotsLeft > 0 ? ` · ${spotsLeft} spots left` : ""}
            </span>
            <span className="font-medium text-primary">
              ~{formatRupiah(activity.estimatedBudget)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
