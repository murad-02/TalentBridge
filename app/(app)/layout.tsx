import { AppShell } from "@/components/app-shell/app-shell";

/**
 * Authenticated job-seeker layout — wraps every route in the (app) group with
 * the persistent sidebar + top bar shell (Module 5).
 */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
