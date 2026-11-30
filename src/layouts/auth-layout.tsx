import { Outlet } from "react-router";

import { ModeToggle } from "@/components/mode-toggle";
import { BrandLogo } from "@/components/shared/brand-logo";

export function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <BrandLogo inverted />
        <div className="flex max-w-md flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/75">
            Activity-based social discovery
          </p>
          <h2 className="text-5xl font-bold leading-tight">Live the Moment.</h2>
          <p className="text-base leading-relaxed text-primary-foreground/85">
            Find activity buddies, form small circles of four to six people, and
            meet offline for padel, billiards, coffee, and food across Surabaya.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/75">
          Prototype demo. Venues and bookings shown in this app are fictional.
        </p>
      </aside>
      <main className="flex min-h-svh flex-col">
        <header className="flex items-center justify-between p-6">
          <BrandLogo className="lg:hidden" />
          <div className="ml-auto">
            <ModeToggle />
          </div>
        </header>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
