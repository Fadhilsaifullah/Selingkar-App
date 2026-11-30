import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Compass,
  LayoutDashboard,
  Store,
  UserRound,
  Users,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export const USER_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", to: "/app/dashboard", icon: LayoutDashboard },
  { label: "Discover", to: "/app/discover", icon: Compass },
  { label: "My Circle", to: "/app/my-circle", icon: UsersRound },
  { label: "Bookings", to: "/app/bookings", icon: CalendarCheck },
  { label: "Profile", to: "/app/profile", icon: UserRound },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: "Overview", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users", to: "/admin/users", icon: Users },
  { label: "Groups", to: "/admin/groups", icon: UsersRound },
  { label: "Venues", to: "/admin/venues", icon: Store },
  { label: "Reservations", to: "/admin/reservations", icon: ClipboardList },
  { label: "Reports", to: "/admin/reports", icon: BarChart3 },
];
