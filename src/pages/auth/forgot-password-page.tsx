import { Mail, RefreshCw } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth } from "@/hooks/use-auth";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  toFieldErrors,
  type FieldErrors,
  type ForgotPasswordValues,
  type ResetPasswordValues,
} from "@/lib/validation";

type Step = "request" | "reset" | "done";

const RESEND_COOLDOWN_SECONDS = 30;

export function ForgotPasswordPage() {
  const { sendPasswordReset, resetPassword } = useAuth();
  const [step, setStep] = useState<Step>("request");
  const [requestValues, setRequestValues] = useState<ForgotPasswordValues>({
    email: "",
  });
  const [resetValues, setResetValues] = useState<ResetPasswordValues>({
    code: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [requestErrors, setRequestErrors] = useState<FieldErrors>({});
  const [resetErrors, setResetErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const handleRequestSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = forgotPasswordSchema.safeParse(requestValues);
    if (!parsed.success) {
      setRequestErrors(toFieldErrors(parsed.error));
      return;
    }

    setRequestErrors({});
    setIsSubmitting(true);
    try {
      await sendPasswordReset(parsed.data.email);
      setInfoMessage(
        "If an account exists for this email, a reset code has been generated. Check the demo notice below.",
      );
      setStep("reset");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const parsed = resetPasswordSchema.safeParse(resetValues);
    if (!parsed.success) {
      setResetErrors(toFieldErrors(parsed.error));
      return;
    }

    setResetErrors({});
    setIsSubmitting(true);
    try {
      await resetPassword(
        requestValues.email,
        parsed.data.code,
        parsed.data.newPassword,
      );
      setStep("done");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Reset failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === "done") {
    return (
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Password reset
          </h1>
        </header>
        <Card className="shadow-none">
          <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-success/10">
              <Mail className="size-6 text-success" aria-hidden="true" />
            </div>
            <p className="font-semibold text-foreground">Your password has been reset</p>
            <p className="text-sm text-muted-foreground">
              You can now sign in with your new password.
            </p>
            <Button asChild>
              <Link to="/login">Sign in</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === "reset") {
    return (
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Enter reset code
          </h1>
          <p className="text-muted-foreground">
            Enter the 6-digit code and your new password for{" "}
            <span className="font-semibold text-foreground">{requestValues.email}</span>.
          </p>
        </header>

        <Card className="border-dashed bg-muted/40 shadow-none">
          <CardContent className="py-3">
            <p className="text-center text-xs text-muted-foreground">
              Simulated password recovery. No real email is sent.
            </p>
          </CardContent>
        </Card>

        <form className="flex flex-col gap-5" onSubmit={handleResetSubmit} noValidate>
          <div className="flex flex-col items-center gap-2">
            <InputOTP
              maxLength={6}
              value={resetValues.code}
              onChange={(value) =>
                setResetValues((prev) => ({ ...prev, code: value }))
              }
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
            {resetErrors.code ? (
              <p className="text-sm text-destructive">{resetErrors.code}</p>
            ) : null}
          </div>
          <FormField
            id="reset-new-password"
            label="New password"
            type="password"
            autoComplete="new-password"
            value={resetValues.newPassword}
            error={resetErrors.newPassword}
            onChange={(event) =>
              setResetValues((prev) => ({
                ...prev,
                newPassword: event.target.value,
              }))
            }
          />
          <FormField
            id="reset-confirm-password"
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            value={resetValues.confirmPassword}
            error={resetErrors.confirmPassword}
            onChange={(event) =>
              setResetValues((prev) => ({
                ...prev,
                confirmPassword: event.target.value,
              }))
            }
          />
          {formError ? (
            <p role="alert" className="text-sm text-destructive">
              {formError}
            </p>
          ) : null}
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Resetting..." : "Reset password"}
          </Button>
        </form>

        <div className="flex items-center justify-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={cooldown > 0 || isSubmitting}
            onClick={async () => {
              await sendPasswordReset(requestValues.email);
              setCooldown(RESEND_COOLDOWN_SECONDS);
            }}
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Forgot password
        </h1>
        <p className="text-muted-foreground">
          Enter your email and we will generate a reset code for you.
        </p>
      </header>

      <Card className="border-dashed bg-muted/40 shadow-none">
        <CardContent className="py-3">
          <p className="text-center text-xs text-muted-foreground">
            Simulated password recovery. No real email is sent.
          </p>
        </CardContent>
      </Card>

      {infoMessage ? (
        <p className="rounded-lg bg-primary/5 px-4 py-3 text-sm text-foreground">
          {infoMessage}
        </p>
      ) : null}

      <form
        className="flex flex-col gap-5"
        onSubmit={handleRequestSubmit}
        noValidate
      >
        <FormField
          id="forgot-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={requestValues.email}
          error={requestErrors.email}
          onChange={(event) =>
            setRequestValues((prev) => ({ ...prev, email: event.target.value }))
          }
        />
        {formError ? (
          <p role="alert" className="text-sm text-destructive">
            {formError}
          </p>
        ) : null}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send reset code"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Remember your password?{" "}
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
