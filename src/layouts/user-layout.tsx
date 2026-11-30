import { Outlet } from "react-router";

import { BottomNavigation } from "@/components/navigation/bottom-navigation";
import { SideNavigation } from "@/components/navigation/side-navigation";
import { LogoutButton } from "@/components/navigation/account-summary";
import { ModeToggle } from "@/components/mode-toggle";
import { BrandLogo } from "@/components/shared/brand-logo";
import { USER_NAV_ITEMS } from "@/config/navigation";

export function UserLayout() {
  return (
    <div className="min-h-svh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">
        <SideNavigation items={USER_NAV_ITEMS} />
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur lg:justify-end lg:px-8">
          <BrandLogo className="lg:hidden" />
          <div className="flex items-center gap-2">
            <ModeToggle />
            <div className="lg:hidden">
              <LogoutButton iconOnly />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 py-8 pb-28 lg:px-8 lg:pb-12">
          <Outlet />
        </main>
      </div>
      <BottomNavigation items={USER_NAV_ITEMS} />
    </div>
  );
}
