import { NavLink } from "react-router";

import { BrandLogo } from "@/components/shared/brand-logo";
import { AccountSummary } from "@/components/navigation/account-summary";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/config/navigation";

interface SideNavigationProps {
  items: NavItem[];
  onNavigate?: () => void;
}

export function SideNavigation({ items, onNavigate }: SideNavigationProps) {
  return (
    <div className="flex h-full flex-col gap-8 p-6">
      <BrandLogo />
      <nav aria-label="Main navigation" className="flex flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )
            }
          >
            <item.icon className="size-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto">
        <AccountSummary />
      </div>
    </div>
  );
}
