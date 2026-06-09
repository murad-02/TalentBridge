"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { Sidebar, MobileSidebarBody } from "./sidebar";
import { Topbar } from "./topbar";
import { titleForPath } from "./nav";

/**
 * AppShell — the persistent job-seeker chrome (Module 5): fixed left sidebar
 * (collapsible to icon-only), a sticky top bar, and the `--paper` content area.
 * On mobile the sidebar collapses into a slide-in drawer. Shared by every
 * authenticated job-seeker route via app/(app)/layout.tsx.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = titleForPath(pathname);

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [stealth, setStealth] = React.useState(false);

  // Close the mobile drawer whenever the route changes.
  React.useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper">
      <a href="#app-main" className="skip-link">
        Skip to content
      </a>

      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        stealth={stealth}
        onStealthChange={setStealth}
      />

      {/* Mobile navigation drawer */}
      <Drawer open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <DrawerContent side="left" className="w-72" hideClose>
          <DrawerTitle className="sr-only">Navigation</DrawerTitle>
          <MobileSidebarBody
            stealth={stealth}
            onStealthChange={setStealth}
            onNavigate={() => setMobileNavOpen(false)}
          />
        </DrawerContent>
      </Drawer>

      {/* Content column, offset by the fixed sidebar on desktop */}
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-200 ease-ease",
          collapsed ? "md:pl-16" : "md:pl-60",
        )}
      >
        <Topbar title={title} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <main
          id="app-main"
          className="mx-auto w-full max-w-container flex-1 px-4 py-6 md:px-8 md:py-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
