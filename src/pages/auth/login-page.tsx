import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import {
  loginSchema,
  toFieldErrors,
  type FieldErrors,
  type LoginValues,
} from "@/lib/validation";
import { DEMO_CREDENTIALS } from "@/data/seed";

const EMPTY_VALUES: LoginValues = { email: "", password: "" };

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState<LoginValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof LoginValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const account = await login(parsed.data);
      if (account.user.status === "PENDING_VERIFICATION") {
        navigate("/verify-email", { replace: true });
      } else if (account.user.onboardingStatus === "INCOMPLETE") {
        navigate("/onboarding/profile", { replace: true });
      } else {
        navigate(account.user.role === "admin" ? "/admin/dashboard" : "/app/dashboard", {
          replace: true,
        });
      }
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Welcome back
        </h1>
        <p className="text-muted-foreground">
          Sign in to continue finding your activity circle.
        </p>
      </header>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <FormField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
        <FormField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onChange={(event) => updateField("password", event.target.value)}
        />
        {formError ? (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <div className="text-right">
        <Link
          to="/forgot-password"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      <Card className="shadow-none">
        <CardHeader>
          <CardTitle className="text-base">Demo accounts</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <p className="text-muted-foreground">
            Password for both accounts:{" "}
            <span className="font-semibold text-foreground">demo123</span>
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {DEMO_CREDENTIALS.map((credential) => (
              <Button
                key={credential.email}
                type="button"
                variant="outline"
                onClick={() =>
                  setValues({
                    email: credential.email,
                    password: credential.password,
                  })
                }
              >
                {credential.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        New to SELINGKAR?{" "}
        <Link
          to="/register"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
