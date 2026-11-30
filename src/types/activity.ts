import type { LucideIcon } from "lucide-react";

export type ActivityCategoryId =
  | "padel"
  | "billiard"
  | "ngopi-nongkrong"
  | "kulineran";

export interface ActivityCategory {
  id: ActivityCategoryId;
  name: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
}

export type ActivityStatus = "OPEN" | "FILLING" | "FULL" | "SCHEDULED";

export interface ActivityListing {
  id: string;
  title: string;
  categoryId: ActivityCategoryId;
  description: string;
  area: string;
  location: string;
  schedule: string;
  estimatedBudget: number;
  groupCapacity: number;
  currentParticipants: number;
  status: ActivityStatus;
  notes: string | null;
}
