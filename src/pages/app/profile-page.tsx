import {
  Cake,
  Edit3,
  Mail,
  MapPin,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";

function calculateAge(dateOfBirth: string | null): string {
  if (!dateOfBirth) return "Not set";
  const birth = new Date(dateOfBirth);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  return `${age} years old`;
}

export function ProfilePage() {
  const { account } = useAuth();

  if (!account) return null;

  const { profile, user } = account;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          My profile
        </h1>
        <p className="text-muted-foreground">
          Your personal information and activity preferences.
        </p>
      </header>

      <Card className="overflow-hidden shadow-none">
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-3xl font-bold text-white">
            {profile.avatarInitials}
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground">
              {profile.fullName}
            </h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            {profile.area ? (
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.area}, Surabaya
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link to="/app/profile/edit">
              <Edit3 className="size-4" aria-hidden="true" />
              Edit profile
            </Link>
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Mail className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-semibold text-foreground">{user.email}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Cake className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Age</p>
              <p className="font-semibold text-foreground">
                {calculateAge(profile.dateOfBirth)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Area</p>
              <p className="font-semibold text-foreground">
                {profile.area ?? "Not set"}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 py-5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs text-muted-foreground">Interests</p>
              <p className="font-semibold text-foreground">
                {profile.interests.length > 0
                  ? profile.interests.join(", ")
                  : "None set"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {profile.introduction ? (
        <Card className="shadow-none">
          <CardContent className="flex flex-col gap-2 py-5">
            <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <MessageSquareText className="size-3.5" aria-hidden="true" />
              About me
            </p>
            <p className="text-sm text-foreground">{profile.introduction}</p>
          </CardContent>
        </Card>
      ) : null}

      <Card className="border-dashed bg-muted/30 shadow-none">
        <CardContent className="flex flex-col items-center gap-2 py-8 text-center">
          <p className="font-semibold text-foreground">Activity history</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Your past and upcoming activities will appear here once you join
            groups in later stages.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
