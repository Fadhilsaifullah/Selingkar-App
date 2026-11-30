import { Ban, LogOut } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";

export function SuspendedPage() {
  const { account, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
        <Ban className="size-8 text-destructive" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">Account suspended</h1>
        <p className="max-w-sm text-muted-foreground">
          {account
            ? `The account ${account.user.email} has been suspended. Please contact SELINGKAR support for assistance.`
            : "This account has been suspended. Please contact SELINGKAR support for assistance."}
        </p>
      </div>
      <Card className="w-full max-w-sm shadow-none">
        <CardContent className="flex flex-col gap-3 py-6">
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="size-4" aria-hidden="true" />
            Log out
          </Button>
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">Back to login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
