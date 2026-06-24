import {
  LayoutDashboard,
  Briefcase,
  ClipboardList,
  User,
  Sparkles,
  MessageSquare,
  Settings,
  type LucideIcon,
} from "lucide-react";

/**
 * Job-seeker navigation — Module 5. Shared by the desktop sidebar and the
 * mobile slide-in drawer. The active item is derived from the pathname so the
 * top bar title and the sidebar highlight stay in sync.
 */
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Applications", href: "/applications", icon: ClipboardList },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Coach", href: "/coach", icon: Sparkles },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  { label: "Settings", href: "/settings", icon: Settings },
];

/**
 * Routes shown in the top bar that don't have their own sidebar entry (the nav
 * itself is fixed per Module 5).
 */
const extraTitles: { prefix: string; label: string }[] = [
  { prefix: "/skills", label: "Skill assessments" },
];

/** Title shown in the top bar for the current route. */
export function titleForPath(pathname: string): string {
  const match = navItems.find(
    (item) => pathname === item.href || pathname.startsWith(item.href + "/"),
  );
  if (match) return match.label;

  const extra = extraTitles.find(
    (e) => pathname === e.prefix || pathname.startsWith(e.prefix + "/"),
  );
  return extra?.label ?? "Dashboard";
}
