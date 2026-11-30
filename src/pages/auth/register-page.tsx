import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import {
  getPasswordStrength,
  registerSchema,
  toFieldErrors,
  type FieldErrors,
  type RegisterValues,
} from "@/lib/validation";

interface RegisterFormState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

const EMPTY_VALUES: RegisterFormState = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState<RegisterFormState>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const updateField = (field: keyof RegisterValues, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const strength = getPasswordStrength(values.password);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await register(parsed.data as RegisterValues);
      navigate("/verify-email", { replace: true });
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
          Create your account
        </h1>
        <p className="text-muted-foreground">
          Join SELINGKAR and start discovering activities in Surabaya.
        </p>
      </header>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        <FormField
          id="register-name"
          label="Full name"
          autoComplete="name"
          value={values.fullName}
          error={errors.fullName}
          onChange={(event) => updateField("fullName", event.target.value)}
        />
        <FormField
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
        <div className="flex flex-col gap-2">
          <FormField
            id="register-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            value={values.password}
            error={errors.password}
            onChange={(event) => updateField("password", event.target.value)}
          />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-3.5" aria-hidden="true" />
              ) : (
                <Eye className="size-3.5" aria-hidden="true" />
              )}
              {showPassword ? "Hide" : "Show"} password
            </button>
            {values.password.length > 0 ? (
              <span
                className={
                  strength.label === "Strong"
                    ? "text-xs font-semibold text-success"
                    : strength.label === "Fair"
                      ? "text-xs font-semibold text-warning"
                      : "text-xs font-semibold text-destructive"
                }
              >
                {strength.label}
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <FormField
            id="register-confirm-password"
            label="Confirm password"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            value={values.confirmPassword}
            error={errors.confirmPassword}
            onChange={(event) =>
              updateField("confirmPassword", event.target.value)
            }
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {showConfirm ? (
              <EyeOff className="size-3.5" aria-hidden="true" />
            ) : (
              <Eye className="size-3.5" aria-hidden="true" />
            )}
            {showConfirm ? "Hide" : "Show"} password
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-3">
            <Checkbox
              id="register-terms"
              checked={values.acceptTerms === true}
              onCheckedChange={(checked) =>
                updateField("acceptTerms", checked === true)
              }
              aria-invalid={errors.acceptTerms ? true : undefined}
            />
            <Label htmlFor="register-terms" className="text-sm font-normal leading-snug">
              I accept the{" "}
              <span className="font-semibold">Terms and Privacy Policy</span>
            </Label>
          </div>
          {errors.acceptTerms ? (
            <p className="text-sm text-destructive">{errors.acceptTerms}</p>
          ) : null}
        </div>
        {formError ? (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <Card className="border-dashed bg-muted/40 shadow-none">
        <CardContent className="py-4">
          <p className="text-center text-xs text-muted-foreground">
            This is a prototype demo. No real emails will be sent. Your data
            stays in this browser.
          </p>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
