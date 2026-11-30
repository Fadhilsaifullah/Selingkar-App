import { MailCheck, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useAuth } from "@/hooks/use-auth";

const RESEND_COOLDOWN_SECONDS = 60;

export function VerifyEmailPage() {
  const { account, verifyEmail, resendVerificationCode } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [displayCode, setDisplayCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const handleSendCode = useCallback(async () => {
    setIsResending(true);
    setError(null);
    try {
      const generated = await resendVerificationCode();
      setDisplayCode(generated);
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch {
      setError("Could not send a new code. Please try again.");
    } finally {
      setIsResending(false);
    }
  }, [resendVerificationCode]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (account && account.user.status === "PENDING_VERIFICATION") {
      handleSendCode();
    }
  }, [account, handleSendCode]);

  if (!account) {
    return <Navigate to="/login" replace />;
  }

  if (account.user.status === "SUSPENDED") {
    return <Navigate to="/suspended" replace />;
  }

  if (account.user.status === "ACTIVE" && account.user.onboardingStatus === "COMPLETED") {
    return <Navigate to={account.user.role === "admin" ? "/admin/dashboard" : "/app/dashboard"} replace />;
  }

  if (account.user.status === "ACTIVE" && account.user.onboardingStatus === "INCOMPLETE") {
    return <Navigate to="/onboarding/profile" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (code.length !== 6) {
      setError("Enter the 6-digit code.");
      return;
    }

    setIsVerifying(true);
    try {
      const verified = await verifyEmail(code);
      if (verified.user.onboardingStatus === "INCOMPLETE") {
        navigate("/onboarding/profile", { replace: true });
      } else {
        navigate("/app/dashboard", { replace: true });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification failed. Please try again.",
      );
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
          <MailCheck className="size-6 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Verify your email
        </h1>
        <p className="text-muted-foreground">
          We sent a 6-digit verification code to{" "}
          <span className="font-semibold text-foreground">{account.user.email}</span>.
        </p>
      </header>

      <Card className="border-dashed bg-muted/40 shadow-none">
        <CardContent className="py-3">
          <p className="text-center text-xs text-muted-foreground">
            Simulated email verification. No real email is sent. Your code
            appears below.
          </p>
        </CardContent>
      </Card>

      {displayCode ? (
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground">Your demo verification code</p>
          <p className="text-2xl font-bold tracking-[0.4em] text-primary">{displayCode}</p>
        </div>
      ) : null}

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col items-center gap-2">
          <InputOTP
            maxLength={6}
            value={code}
            onChange={setCode}
            onComplete={setCode}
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
        </div>

        {error ? (
          <p role="alert" className="text-center text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <Button type="submit" size="lg" disabled={isVerifying || code.length !== 6}>
          {isVerifying ? "Verifying..." : "Verify email"}
        </Button>
      </form>

      <div className="flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={cooldown > 0 || isResending}
          onClick={handleSendCode}
        >
          <RefreshCw className="size-3.5" aria-hidden="true" />
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
        </Button>
      </div>
    </div>
  );
}
