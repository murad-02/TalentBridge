"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge, Button, FieldHint, Input, Label } from "@/components/ui";
import { validateEmail } from "@/lib/validators";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEmail(email);
    setError(validation);
    if (validation) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
  };

  if (sent) {
    return (
      <div>
        <Badge variant="success">Check your inbox</Badge>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink">
          Reset link sent.
        </h1>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          If an account exists for{" "}
          <span className="font-medium text-ink">{email}</span>, we sent a link
          to set a new password. It expires in 30 minutes.
        </p>
        <Link
          href="/signin"
          className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} />
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-ink">
        Reset your password.
      </h1>
      <p className="mt-2 text-sm text-muted leading-relaxed">
        Enter your account email. We&apos;ll send you a link to set a new
        password.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            invalid={Boolean(error)}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setError(validateEmail(email))}
            aria-describedby={error ? "email-error" : undefined}
          />
          {error && (
            <FieldHint id="email-error" error>
              {error}
            </FieldHint>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Send reset link
        </Button>
      </form>

      <Link
        href="/signin"
        className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
      >
        <ArrowLeft className="size-4" strokeWidth={1.75} />
        Back to sign in
      </Link>
    </div>
  );
}
