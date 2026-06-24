import {
  LayoutDashboard,
  Briefcase,
  Users,
  Workflow,
  MessageSquare,
  BarChart3,
  Building2,
  UsersRound,
  CreditCard,
  Settings,
  type LucideIcon,
} from "lucide-react";

/**
 * Employer navigation (Module 12). Same sidebar pattern as the job-seeker shell
 * (Module 5) but with employer-specific destinations. Only Dashboard is built
 * so far; the rest are placeholders for later modules.
 */
export interface EmployerNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const employerNavItems: EmployerNavItem[] = [
  { label: "Dashboard", href: "/employer/dashboard", icon: LayoutDashboard },
  { label: "Jobs", href: "/employer/jobs", icon: Briefcase },
  { label: "Candidates", href: "/employer/candidates", icon: Users },
  { label: "Pipeline", href: "/employer/pipeline", icon: Workflow },
  { label: "Messages", href: "/employer/messages", icon: MessageSquare },
  { label: "Analytics", href: "/employer/analytics", icon: BarChart3 },
  { label: "Company", href: "/employer/company", icon: Building2 },
  { label: "Team", href: "/employer/team", icon: UsersRound },
  { label: "Billing", href: "/employer/billing", icon: CreditCard },
  { label: "Settings", href: "/employer/settings", icon: Settings },
];

/** Title shown in the top bar for the current employer route. */
export function employerTitleForPath(pathname: string): string {
  const match = employerNavItems.find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/"),
  );
  return match?.label ?? "Dashboard";
}
