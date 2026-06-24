import { EmployerShell } from "@/components/employer/shell/employer-shell";

/**
 * Employer layout (Module 12) — wraps every route under app/employer/(shell)/
 * with the persistent employer sidebar + top bar. The onboarding wizard sits
 * outside this group so it can render full-screen.
 */
export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EmployerShell>{children}</EmployerShell>;
}
