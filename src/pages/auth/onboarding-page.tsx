import { Check, CircleUserRound } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { ACTIVITY_INTERESTS, SURABAYA_AREAS } from "@/data/seed";
import {
  onboardingSchema,
  toFieldErrors,
  type FieldErrors,
  type OnboardingValues,
} from "@/lib/validation";
import type { Gender } from "@/types/user";

const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
];

export function OnboardingPage() {
  const { account, completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const initialValues = useMemo<OnboardingValues>(() => {
    return {
      fullName: account?.profile.fullName ?? "",
      dateOfBirth: account?.profile.dateOfBirth ?? "",
      gender: (account?.profile.gender ?? "") as OnboardingValues["gender"],
      area: account?.profile.area ?? "",
      interests: account?.profile.interests ?? [],
      introduction: account?.profile.introduction ?? "",
    };
  }, [account]);

  const [values, setValues] = useState<OnboardingValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!account) {
    return <Navigate to="/login" replace />;
  }
  if (account.user.status !== "ACTIVE") {
    return <Navigate to="/verify-email" replace />;
  }
  if (account.user.onboardingStatus === "COMPLETED") {
    return (
      <Navigate
        to={account.user.role === "admin" ? "/admin/dashboard" : "/app/dashboard"}
        replace
      />
    );
  }

  const updateField = <K extends keyof OnboardingValues>(
    field: K,
    value: OnboardingValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const toggleInterest = (interest: string) => {
    setValues((current) => {
      const has = current.interests.includes(interest);
      return {
        ...current,
        interests: has
          ? current.interests.filter((entry) => entry !== interest)
          : [...current.interests, interest],
      };
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = onboardingSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await completeOnboarding(parsed.data);
      navigate("/app/dashboard", { replace: true });
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const avatarInitials = (values.fullName || account.profile.fullName)
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col gap-8 px-4 py-8 lg:px-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Profile onboarding
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Let's set up your profile
        </h1>
        <p className="text-muted-foreground">
          Tell us a bit about yourself so we can find compatible activity buddies.
        </p>
      </header>

      <form className="flex flex-col gap-8" onSubmit={handleSubmit} noValidate>
        <Card className="shadow-none">
          <CardContent className="flex flex-col gap-6 py-6">
            <div className="flex items-center gap-4">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                {avatarInitials || (
                  <CircleUserRound className="size-8" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-foreground">Profile avatar</p>
                <p className="text-xs text-muted-foreground">
                  Your initials are generated from your name.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="onboarding-name">Full name</Label>
              <Input
                id="onboarding-name"
                value={values.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
              />
              {errors.fullName ? (
                <p className="text-sm text-destructive">{errors.fullName}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="onboarding-dob">Date of birth</Label>
              <Input
                id="onboarding-dob"
                type="date"
                value={values.dateOfBirth}
                onChange={(event) => updateField("dateOfBirth", event.target.value)}
              />
              {errors.dateOfBirth ? (
                <p className="text-sm text-destructive">{errors.dateOfBirth}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Gender</Label>
              <RadioGroup
                value={values.gender}
                onValueChange={(value) => updateField("gender", value as Gender)}
              >
                {GENDER_OPTIONS.map((option) => (
                  <div key={option.value} className="flex items-center gap-3">
                    <RadioGroupItem value={option.value} id={`gender-${option.value}`} />
                    <Label htmlFor={`gender-${option.value}`} className="font-normal">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.gender ? (
                <p className="text-sm text-destructive">{errors.gender}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Preferred area in Surabaya</Label>
              <Select
                value={values.area}
                onValueChange={(value) => updateField("area", value)}
              >
                <SelectTrigger className="w-full" aria-label="Select area">
                  <SelectValue placeholder="Select your preferred area" />
                </SelectTrigger>
                <SelectContent>
                  {SURABAYA_AREAS.map((area) => (
                    <SelectItem key={area} value={area}>
                      {area}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.area ? (
                <p className="text-sm text-destructive">{errors.area}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label>Activity interests</Label>
              <div className="flex flex-wrap gap-3">
                {ACTIVITY_INTERESTS.map((interest) => {
                  const checked = values.interests.includes(interest);
                  return (
                    <div key={interest} className="flex items-center gap-2">
                      <Checkbox
                        id={`interest-${interest}`}
                        checked={checked}
                        onCheckedChange={() => toggleInterest(interest)}
                      />
                      <Label
                        htmlFor={`interest-${interest}`}
                        className="font-normal"
                      >
                        {interest}
                      </Label>
                    </div>
                  );
                })}
              </div>
              {errors.interests ? (
                <p className="text-sm text-destructive">{errors.interests}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="onboarding-intro">Short introduction</Label>
              <Textarea
                id="onboarding-intro"
                rows={3}
                maxLength={200}
                placeholder="Tell potential buddies a bit about yourself..."
                value={values.introduction}
                onChange={(event) =>
                  updateField("introduction", event.target.value)
                }
              />
              <div className="flex items-center justify-between">
                {errors.introduction ? (
                  <p className="text-sm text-destructive">{errors.introduction}</p>
                ) : (
                  <span />
                )}
                <p className="text-xs text-muted-foreground">
                  {values.introduction.length}/200
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {formError ? (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        ) : null}

        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
          <Check className="size-4" aria-hidden="true" />
          {isSubmitting ? "Saving..." : "Complete profile"}
        </Button>
      </form>
    </div>
  );
}
