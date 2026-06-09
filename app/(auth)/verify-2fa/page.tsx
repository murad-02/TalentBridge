"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button, FieldHint } from "@/components/ui";
import { OtpInput } from "@/components/auth/otp-input";
import { cn } from "@/lib/utils";

export default function Verify2faPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [leaving, setLeaving] = React.useState(false);
  const [seconds, setSeconds] = React.useState(60);

  React.useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const handleComplete = (code: string) => {
    setError(null);
    setLoading(true);
    // Simulated verification. "000000" demonstrates the error state.
    setTimeout(() => {
      if (code === "000000") {
        setLoading(false);
        setError("That code didn't match. Check the code and try again.");
        return;
      }
      setLeaving(true);
      setTimeout(() => router.push("/dashboard"), 160);
    }, 900);
  };

  const handleResend = () => {
    setSeconds(60);
    setError(null);
  };

  return (
    <div
      className={cn(
        "transition-opacity duration-fast ease-ease",
        leaving ? "opacity-0" : "opacity-100",
      )}
    >
      <h1 className="text-2xl font-bold tracking-tight text-ink">
        Enter your code
      </h1>
      <p className="mt-2 text-sm text-muted leading-relaxed">
        We sent a 6-digit code to your authenticator app. Enter it below to
        continue.
      </p>

      <div className="mt-8">
        <OtpInput
          onComplete={handleComplete}
          disabled={loading || leaving}
          invalid={Boolean(error)}
        />
        {error && (
          <FieldHint error className="mt-3">
            {error}
          </FieldHint>
        )}
      </div>

      <div className="mt-6 h-5">
        {loading && (
          <p className="text-sm text-muted">Verifying code…</p>
        )}
      </div>

      <div className="mt-2 text-sm text-muted">
        Didn&apos;t get a code?{" "}
        {seconds > 0 ? (
          <span className="tabular-nums">Resend ({seconds}s)</span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="rounded-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Resend code
          </button>
        )}
      </div>
    </div>
  );
}
