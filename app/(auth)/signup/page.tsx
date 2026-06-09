"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Button,
  FieldHint,
  Input,
  Label,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { OrDivider } from "@/components/auth/or-divider";
import { PasswordInput } from "@/components/auth/password-input";
import { validateEmail, validatePassword } from "@/lib/validators";

export default function SignUpPage() {
  const router = useRouter();
  const [role, setRole] = React.useState("seeker");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{
    email?: string | null;
    password?: string | null;
  }>({});
  const [loading, setLoading] = React.useState(false);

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
    setTimeout(() => {
      router.push(`/verify-email?email=${encodeURIComponent(email)}`);
    }, 1200);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-ink">
        Create your account
      </h1>
      <p className="mt-1.5 text-sm text-muted">Free for job seekers, always.</p>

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
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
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

        <div className="space-y-1.5">
          <Label htmlFor="role-seeker">I&apos;m joining as</Label>
          <Tabs value={role} onValueChange={setRole}>
            <TabsList
              id="role-seeker"
              className="grid w-full grid-cols-2 gap-6"
            >
              <TabsTrigger value="seeker" className="justify-center">
                Job Seeker
              </TabsTrigger>
              <TabsTrigger value="employer" className="justify-center">
                Employer
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="rounded-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          Sign in
        </Link>
      </p>

      <p className="mt-8 text-center text-xs text-muted leading-relaxed">
        By creating an account, you agree to our{" "}
        <Link href="#" className="underline underline-offset-2 hover:text-ink">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="#" className="underline underline-offset-2 hover:text-ink">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
