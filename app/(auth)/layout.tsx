import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { QuoteSidebar } from "@/components/auth/quote-sidebar";

/**
 * Module 3 shared auth layout. Two-column split: left (60%) is the form column
 * with a 56px top bar; right (40%) is the editorial quote sidebar on
 * --surface-2. On mobile the sidebar collapses and only the form shows.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <a href="#auth-main" className="skip-link">
        Skip to content
      </a>
      <div className="grid min-h-screen lg:grid-cols-[3fr_2fr]">
        {/* Form column */}
        <div className="flex min-h-screen flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between px-6">
            <Link
              href="/"
              className="rounded-sm text-base font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              TalentBridge
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted transition-colors duration-fast hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <ArrowLeft className="size-4" strokeWidth={1.75} />
              Back to home
            </Link>
          </header>

          <main
            id="auth-main"
            className="flex flex-1 items-center justify-center px-6 py-12"
          >
            <div className="w-full max-w-[400px]">{children}</div>
          </main>
        </div>

        {/* Editorial sidebar */}
        <QuoteSidebar />
      </div>
    </div>
  );
}
