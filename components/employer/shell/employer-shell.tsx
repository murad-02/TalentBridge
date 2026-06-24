"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  EmployerSidebar,
  EmployerMobileSidebarBody,
} from "./employer-sidebar";
import { EmployerTopbar } from "./employer-topbar";
import { employerTitleForPath } from "./nav";

/**
 * EmployerShell — the persistent employer chrome (Module 12): fixed left sidebar
 * (collapsible to icon-only), a sticky top bar with the company name + Karma
 * badge, and the --paper content area. On mobile the sidebar becomes a slide-in
 * drawer. Wraps every route under app/employer/(shell)/.
 */
export function EmployerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = employerTitleForPath(pathname);

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper">
      <a href="#employer-main" className="skip-link">
        Skip to content
      </a>

      <EmployerSidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((v) => !v)}
      />

      <Drawer open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <DrawerContent side="left" className="w-72" hideClose>
          <DrawerTitle className="sr-only">Navigation</DrawerTitle>
          <EmployerMobileSidebarBody
            onNavigate={() => setMobileNavOpen(false)}
          />
        </DrawerContent>
      </Drawer>

      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-200 ease-ease",
          collapsed ? "md:pl-16" : "md:pl-60",
        )}
      >
        <EmployerTopbar
          title={title}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />
        <main
          id="employer-main"
          className="mx-auto w-full max-w-container flex-1 px-4 py-6 md:px-8 md:py-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
