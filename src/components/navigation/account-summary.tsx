import { LogOut } from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function LogoutButton({ iconOnly = false }: { iconOnly?: boolean }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  if (iconOnly) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label="Log out"
        onClick={handleLogout}
      >
        <LogOut className="size-4" aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button variant="outline" size="sm" onClick={handleLogout}>
      <LogOut className="size-4" aria-hidden="true" />
      Log out
    </Button>
  );
}

export function AccountSummary() {
  const { account } = useAuth();

  if (!account) return null;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-sidebar-border bg-sidebar-accent/40 p-4">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-sidebar-foreground">
          {account.profile.fullName}
        </p>
        <p className="truncate text-xs text-sidebar-foreground/70">
          {account.user.email}
        </p>
      </div>
      <LogoutButton />
    </div>
  );
}
