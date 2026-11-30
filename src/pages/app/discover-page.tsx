import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import { ActivityCard } from "@/components/shared/activity-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ACTIVITY_CATEGORIES, SURABAYA_AREAS } from "@/data/seed";
import { dataService } from "@/services/data";
import { cn } from "@/lib/utils";
import type { ActivityCategoryId, ActivityListing } from "@/types/activity";

type BudgetFilter = "all" | "low" | "mid" | "high";

const BUDGET_RANGES: Record<Exclude<BudgetFilter, "all">, [number, number]> = {
  low: [0, 40000],
  mid: [40001, 70000],
  high: [70001, 200000],
};

export function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activities, setActivities] = useState<ActivityListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ActivityCategoryId | "all">(
    "all",
  );
  const [areaFilter, setAreaFilter] = useState<string>("all");
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>("all");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setCategoryFilter(categoryParam as ActivityCategoryId);
    }
  }, [searchParams]);

  useEffect(() => {
    let isActive = true;
    dataService
      .listActivities()
      .then((data) => {
        if (isActive) setActivities(data);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });
    return () => {
      isActive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return activities.filter((activity) => {
      if (categoryFilter !== "all" && activity.categoryId !== categoryFilter) {
        return false;
      }
      if (areaFilter !== "all" && activity.area !== areaFilter) {
        return false;
      }
      if (budgetFilter !== "all") {
        const [min, max] = BUDGET_RANGES[budgetFilter];
        if (activity.estimatedBudget < min || activity.estimatedBudget > max) {
          return false;
        }
      }
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesTitle = activity.title.toLowerCase().includes(query);
        const matchesArea = activity.area.toLowerCase().includes(query);
        const matchesLocation = activity.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesArea && !matchesLocation) {
          return false;
        }
      }
      return true;
    });
  }, [activities, categoryFilter, areaFilter, budgetFilter, search]);

  const activeFilterCount =
    (categoryFilter !== "all" ? 1 : 0) +
    (areaFilter !== "all" ? 1 : 0) +
    (budgetFilter !== "all" ? 1 : 0);

  const clearFilters = () => {
    setCategoryFilter("all");
    setAreaFilter("all");
    setBudgetFilter("all");
    setSearch("");
    setSearchParams({});
  };

  const handleCategoryClick = (categoryId: ActivityCategoryId | "all") => {
    setCategoryFilter(categoryId);
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Discover activities
        </h1>
        <p className="text-muted-foreground">
          Find something to do across Surabaya with a small group.
        </p>
      </header>

      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              placeholder="Search by name, area, or venue..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Toggle filters"
            onClick={() => setShowFilters((prev) => !prev)}
            className="relative shrink-0"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            {activeFilterCount > 0 ? (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={categoryFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => handleCategoryClick("all")}
          >
            All
          </Button>
          {ACTIVITY_CATEGORIES.map((category) => (
            <Button
              key={category.id}
              variant={categoryFilter === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryClick(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {showFilters ? (
          <Card className="shadow-none">
            <CardContent className="grid gap-4 py-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label className="flex items-center gap-1.5 text-sm font-medium">
                  <Filter className="size-3.5" aria-hidden="true" />
                  Area
                </Label>
                <Select
                  value={areaFilter}
                  onValueChange={setAreaFilter}
                >
                  <SelectTrigger className="w-full" aria-label="Filter by area">
                    <SelectValue placeholder="All areas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All areas</SelectItem>
                    {SURABAYA_AREAS.map((area) => (
                      <SelectItem key={area} value={area}>
                        {area}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium">Budget range</Label>
                <Select
                  value={budgetFilter}
                  onValueChange={(value) => setBudgetFilter(value as BudgetFilter)}
                >
                  <SelectTrigger className="w-full" aria-label="Filter by budget">
                    <SelectValue placeholder="Any budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any budget</SelectItem>
                    <SelectItem value="low">Under Rp40.000</SelectItem>
                    <SelectItem value="mid">Rp40.000 - Rp70.000</SelectItem>
                    <SelectItem value="high">Above Rp70.000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {activeFilterCount > 0 || search ? (
                <div className="sm:col-span-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Clear all filters
                  </Button>
                </div>
              ) : null}
            </CardContent>
          </Card>
        ) : null}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {isLoading
            ? "Loading activities..."
            : `${filtered.length} activit${filtered.length === 1 ? "y" : "ies"} found`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className={cn("h-64 animate-pulse rounded-xl bg-muted")}
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-12 text-center shadow-none">
          <Search className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="font-semibold text-foreground">No activities found</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try adjusting your search or filters. There may be activities in
            other areas or categories.
          </p>
          <Button variant="outline" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}
