import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "@/hooks/use-auth";
import type { UserRole } from "@/types/user";

export const USER_HOME_PATH = "/app/dashboard";
export const ADMIN_HOME_PATH = "/admin/dashboard";

export function homePathForRole(role: UserRole): string {
  return role === "admin" ? ADMIN_HOME_PATH : USER_HOME_PATH;
}

function SessionLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center text-sm text-muted-foreground">
      Loading your session...
    </div>
  );
}

export function RootRedirect() {
  const { account, isLoading } = useAuth();
  if (isLoading) return <SessionLoading />;
  if (!account) return <Navigate to="/login" replace />;

  if (account.user.status === "SUSPENDED") {
    return <Navigate to="/suspended" replace />;
  }
  if (account.user.status === "PENDING_VERIFICATION") {
    return <Navigate to="/verify-email" replace />;
  }
  if (account.user.role === "user" && account.user.onboardingStatus === "INCOMPLETE") {
    return <Navigate to="/onboarding/profile" replace />;
  }
  return <Navigate to={homePathForRole(account.user.role)} replace />;
}

export function RedirectIfAuthenticated() {
  const { account, isLoading } = useAuth();
  if (isLoading) return <SessionLoading />;
  if (!account) return <Outlet />;

  if (account.user.status === "SUSPENDED") {
    return <Navigate to="/suspended" replace />;
  }
  if (account.user.status === "PENDING_VERIFICATION") {
    return <Navigate to="/verify-email" replace />;
  }
  if (account.user.role === "user" && account.user.onboardingStatus === "INCOMPLETE") {
    return <Navigate to="/onboarding/profile" replace />;
  }
  return <Navigate to={homePathForRole(account.user.role)} replace />;
}

export function RequireRole({ role }: { role: UserRole }) {
  const { account, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <SessionLoading />;
  if (!account) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (account.user.status === "SUSPENDED") {
    return <Navigate to="/suspended" replace />;
  }
  if (account.user.status === "PENDING_VERIFICATION") {
    return <Navigate to="/verify-email" replace />;
  }
  if (account.user.role !== role) {
    return <Navigate to={homePathForRole(account.user.role)} replace />;
  }

  if (role === "user" && account.user.onboardingStatus === "INCOMPLETE") {
    return <Navigate to="/onboarding/profile" replace />;
  }

  return <Outlet />;
}
