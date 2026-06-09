"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { Button, useToast } from "@/components/ui";

function VerifyEmailContent() {
  const params = useSearchParams();
  const email = params.get("email") ?? "your email address";
  const { toast } = useToast();
  const [resending, setResending] = React.useState(false);

  const handleResend = () => {
    setResending(true);
    setTimeout(() => {
      setResending(false);
      toast({
        title: "Verification email sent",
        description: `We sent another link to ${email}.`,
        variant: "success",
      });
    }, 1000);
  };

  return (
    <div className="text-center">
      <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-surface-2 text-ink">
        <MailCheck className="size-6" strokeWidth={1.75} />
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink">
        Verify your email
      </h1>
      <p className="mt-2 text-base font-semibold text-ink">{email}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted leading-relaxed">
        We sent a verification link to this address. Click the link to continue.
      </p>

      <div className="mt-8 flex flex-col gap-2">
        <Button variant="ghost" onClick={handleResend} loading={resending}>
          Resend email
        </Button>
        <Button asChild variant="ghost">
          <Link href="/signup">Use a different email</Link>
        </Button>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <React.Suspense fallback={null}>
      <VerifyEmailContent />
    </React.Suspense>
  );
}
