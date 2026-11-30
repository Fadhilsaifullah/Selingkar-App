import { ArrowRight, CalendarClock, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { ActivityCard } from "@/components/shared/activity-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { dataService } from "@/services/data";
import { ACTIVITY_CATEGORIES } from "@/data/seed";
import { cn } from "@/lib/utils";
import type { ActivityListing } from "@/types/activity";

type DataState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; activities: ActivityListing[] };

export function DashboardPage() {
  const { account } = useAuth();
  const firstName = account?.profile.fullName.split(" ")[0] ?? "there";
  const initials = account?.profile.avatarInitials ?? "?";
  const [dataState, setDataState] = useState<DataState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;
    dataService
      .listActivities()
      .then((activities) => {
        if (isActive) setDataState({ status: "ready", activities });
      })
      .catch(() => {
        if (isActive) setDataState({ status: "error" });
      });
    return () => {
      isActive = false;
    };
  }, [attempt]);

  const retry = () => {
    setDataState({ status: "loading" });
    setAttempt((current) => current + 1);
  };

  const recommended =
    dataState.status === "ready"
      ? dataState.activities
          .filter((a) => a.status !== "FULL")
          .slice(0, 3)
      : [];

  const openCount =
    dataState.status === "ready"
      ? dataState.activities.filter((a) => a.status !== "FULL").length
      : 0;

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-center gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15 text-2xl font-bold backdrop-blur">
            {initials}
          </div>
          <div className="flex max-w-xl flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">
              Dashboard
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">
              Good to see you, {firstName}.
            </h1>
            <p className="text-primary-foreground/85">
              {account?.profile.area
                ? `Based in ${account.profile.area}. `
                : ""}
              Find a small circle of four to six people for your next offline activity.
            </p>
          </div>
        </div>
        <Button asChild size="lg" variant="secondary" className="shrink-0">
          <Link to="/app/discover">
            Find activity buddies
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-foreground">Activity categories</h2>
          <p className="text-sm text-muted-foreground">
            Pick the kind of time you want to spend offline.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVITY_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/app/discover?category=${category.id}`}
                className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="flex h-full flex-col overflow-hidden transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
                  <div
                    className={cn(
                      "flex h-24 items-center justify-center bg-gradient-to-br",
                      category.gradient,
                    )}
                  >
                    <Icon className="size-8 text-white/90" aria-hidden="true" />
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <CalendarClock className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <p className="text-2xl font-bold text-foreground">
                {dataState.status === "ready" ? openCount : "—"}
              </p>
              <p className="text-xs text-muted-foreground">Open activities</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <UsersRound className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <p className="text-2xl font-bold text-foreground">0</p>
              <p className="text-xs text-muted-foreground">Active groups</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
              <ArrowRight className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <p className="text-2xl font-bold text-foreground">0</p>
              <p className="text-xs text-muted-foreground">Upcoming activities</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-foreground">Recommended activities</h2>
            <p className="text-sm text-muted-foreground">
              Available activities across Surabaya right now.
            </p>
          </div>
          <Button asChild variant="ghost" size="sm" className="shrink-0">
            <Link to="/app/discover">
              View all
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {dataState.status === "loading" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : null}
        {dataState.status === "error" ? (
          <Card className="flex flex-col items-start gap-3 p-6 shadow-none">
            <p className="text-sm text-muted-foreground">
              We could not load the activities right now.
            </p>
            <Button variant="outline" size="sm" onClick={retry}>
              Try again
            </Button>
          </Card>
        ) : null}
        {dataState.status === "ready" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        ) : null}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-foreground">Your activity status</h2>
        <Card className="flex flex-col items-start gap-4 p-6 shadow-none sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-semibold text-foreground">No active group yet</p>
            <p className="text-sm text-muted-foreground">
              Browse activities and join one to start forming your circle.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/app/discover">Browse activities</Link>
          </Button>
        </Card>
      </section>
    </div>
  );
}
