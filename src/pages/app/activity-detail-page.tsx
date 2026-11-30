import {
  ArrowLeft,
  CalendarClock,
  CircleAlert,
  Info,
  MapPin,
  UsersRound,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import { PagePlaceholder } from "@/components/shared/page-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ACTIVITY_CATEGORIES } from "@/data/seed";
import { formatRupiah } from "@/lib/format";
import { dataService } from "@/services/data";
import { cn } from "@/lib/utils";
import type { ActivityListing } from "@/types/activity";

const STATUS_LABELS: Record<ActivityListing["status"], string> = {
  OPEN: "Open for joining",
  FILLING: "Filling up",
  FULL: "Currently full",
  SCHEDULED: "Scheduled",
};

type DetailState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "ready"; activity: ActivityListing };

export function ActivityDetailPage() {
  const { activityId } = useParams();
  const [state, setState] = useState<DetailState>({ status: "loading" });

  useEffect(() => {
    if (!activityId) {
      setState({ status: "not-found" });
      return;
    }
    let isActive = true;
    dataService
      .findActivityById(activityId)
      .then((activity) => {
        if (isActive) {
          setState(
            activity
              ? { status: "ready", activity }
              : { status: "not-found" },
          );
        }
      })
      .catch(() => {
        if (isActive) setState({ status: "not-found" });
      });
    return () => {
      isActive = false;
    };
  }, [activityId]);

  if (state.status === "loading") {
    return (
      <div className="flex flex-col gap-6">
        <div className="h-48 animate-pulse rounded-2xl bg-muted" />
        <div className="h-8 w-64 animate-pulse rounded-lg bg-muted" />
        <div className="h-32 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (state.status === "not-found") {
    return (
      <div className="flex flex-col gap-6">
        <Button asChild variant="ghost" size="sm" className="w-fit">
          <Link to="/app/discover">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to discover
          </Link>
        </Button>
        <PagePlaceholder
          title="Activity not found"
          description="This activity may have been removed. Browse other activities on the discover page."
        />
      </div>
    );
  }

  const { activity } = state;
  const category = ACTIVITY_CATEGORIES.find(
    (entry) => entry.id === activity.categoryId,
  );
  const Icon = category?.icon;
  const spotsLeft = activity.groupCapacity - activity.currentParticipants;
  const isFull = activity.status === "FULL";

  return (
    <div className="flex flex-col gap-6">
      <Button asChild variant="ghost" size="sm" className="w-fit">
        <Link to="/app/discover">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to discover
        </Link>
      </Button>

      <div
        className={cn(
          "flex h-48 items-center justify-center rounded-2xl bg-gradient-to-br sm:h-56",
          category?.gradient ?? "from-primary to-primary",
        )}
      >
        {Icon ? (
          <Icon className="size-16 text-white/90" aria-hidden="true" />
        ) : null}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{category?.name ?? "Activity"}</Badge>
            <Badge variant="secondary">{STATUS_LABELS[activity.status]}</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {activity.title}
          </h1>
          <p className="text-muted-foreground">{activity.description}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-semibold text-foreground">{activity.location}</p>
              <p className="text-sm text-muted-foreground">{activity.area}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <CalendarClock className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Schedule</p>
              <p className="font-semibold text-foreground">{activity.schedule}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Wallet className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Estimated budget</p>
              <p className="font-semibold text-foreground">
                ~{formatRupiah(activity.estimatedBudget)}
              </p>
              <p className="text-xs text-muted-foreground">Per person</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <UsersRound className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Group size</p>
              <p className="font-semibold text-foreground">
                {activity.currentParticipants}/{activity.groupCapacity} joined
              </p>
              <p className="text-sm text-muted-foreground">
                {isFull
                  ? "This group is currently full"
                  : `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {activity.notes ? (
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Info className="size-4 text-primary" aria-hidden="true" />
              Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{activity.notes}</p>
          </CardContent>
        </Card>
      ) : null}

      <Card className="border-dashed bg-muted/30 shadow-none">
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
            <CircleAlert className="size-6 text-primary" aria-hidden="true" />
          </div>
          <p className="font-semibold text-foreground">
            Activity matching coming soon
          </p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Buddy matching and group formation will be available in the next
            stage. For now, you can explore activities and build your profile.
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/app/discover">Browse more activities</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
