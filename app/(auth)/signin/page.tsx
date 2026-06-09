"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  Checkbox,
  FieldHint,
  Input,
  Label,
} from "@/components/ui";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { OrDivider } from "@/components/auth/or-divider";
import { PasswordInput } from "@/components/auth/password-input";
import { validateEmail, validatePassword } from "@/lib/validators";
import { cn } from "@/lib/utils";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    email?: string | null;
    password?: string | null;
  }>({});
  const [loading, setLoading] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);

  const runValidation = () => {
    const next = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(next);
    return !next.email && !next.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!runValidation()) return;
    setLoading(true);
    // Simulated auth round-trip, then fade out before navigating.
    setTimeout(() => {
      setLeaving(true);
      setTimeout(() => router.push("/dashboard"), 160);
    }, 1000);
  };

  return (
    <div
      className={cn(
        "transition-opacity duration-fast ease-ease",
        leaving ? "opacity-0" : "opacity-100",
      )}
    >
      <h1 className="text-2xl font-bold tracking-tight text-ink">
        Welcome back.
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        Sign in to pick up where you left off.
      </p>

      <div className="mt-8">
        <OAuthButtons />
      </div>

      <OrDivider />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            invalid={Boolean(errors.email)}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() =>
              setErrors((p) => ({ ...p, email: validateEmail(email) }))
            }
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <FieldHint id="email-error" error>
              {errors.email}
            </FieldHint>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link
              href="/forgot-password"
              className="rounded-sm text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            invalid={Boolean(errors.password)}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() =>
              setErrors((p) => ({ ...p, password: validatePassword(password) }))
            }
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && (
            <FieldHint id="password-error" error>
              {errors.password}
            </FieldHint>
          )}
        </div>

        <label className="flex items-center gap-2.5 text-sm text-ink-2">
          <Checkbox name="remember" /> Remember this device
        </label>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New to TalentBridge?{" "}
        <Link
          href="/signup"
          className="rounded-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
