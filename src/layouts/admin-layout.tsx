import { Menu } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router";

import { LogoutButton } from "@/components/navigation/account-summary";
import { SideNavigation } from "@/components/navigation/side-navigation";
import { ModeToggle } from "@/components/mode-toggle";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ADMIN_NAV_ITEMS } from "@/config/navigation";

export function AdminLayout() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="min-h-svh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">
        <SideNavigation items={ADMIN_NAV_ITEMS} />
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur lg:justify-end lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Open admin menu">
                  <Menu className="size-4" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-sidebar p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Admin navigation</SheetTitle>
                  <SheetDescription>Choose an admin section.</SheetDescription>
                </SheetHeader>
                <SideNavigation
                  items={ADMIN_NAV_ITEMS}
                  onNavigate={() => setIsDrawerOpen(false)}
                />
              </SheetContent>
            </Sheet>
            <BrandLogo />
          </div>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <div className="lg:hidden">
              <LogoutButton iconOnly />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-8 lg:px-8 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
