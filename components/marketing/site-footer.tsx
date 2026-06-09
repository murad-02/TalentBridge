import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: ["Matching", "Career Coach", "For Employers", "Pricing"],
  },
  {
    title: "Resources",
    links: ["Career Guide", "Salary Data", "Help Center", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Contact"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Security", "Cookies"],
  },
];

const socials = [
  { label: "X", icon: Twitter, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "GitHub", icon: Github, href: "#" },
];

/**
 * Module 2 — Footer. Five-column layout on --surface-2, 1px top border,
 * 64px vertical padding, centered copyright in --muted text-xs.
 */
export function SiteFooter() {
  return (
    <footer
      id="about"
      className="border-t border-border bg-surface-2"
    >
      <div className="mx-auto max-w-container px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <p className="text-base font-semibold text-ink">TalentBridge</p>
            <p className="mt-3 max-w-xs text-sm text-muted leading-relaxed">
              A career platform built for the people doing the job search.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ label, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-fast hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2"
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-xs font-medium uppercase tracking-widest text-muted">
                {column.title}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="rounded-sm text-sm text-ink-2 transition-colors duration-fast hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-2"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <p className="text-center text-xs text-muted">
            © {new Date().getFullYear()} TalentBridge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
