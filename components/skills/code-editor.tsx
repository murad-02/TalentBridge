"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui";

/**
 * Monaco loads only on the client and only for technical questions, so it is
 * dynamically imported (no SSR) to keep it out of the initial bundle per the
 * §3.5 performance budget.
 */
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <Skeleton className="h-[260px] w-full rounded-none" />,
});

/**
 * Code editor for technical questions (Module 11). A read-only language label
 * sits at the top of the editor; the language cannot be changed for a given
 * question. The Monaco theme tracks the app's light/dark mode.
 */
export function CodeEditor({
  language,
  value,
  onChange,
}: {
  language: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      {/* Read-only language selector */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-surface-2 px-3 py-2">
        <span className="text-xs font-medium uppercase tracking-widest text-muted">
          {language}
        </span>
        <span className="text-xs text-muted-2">Read-only language</span>
      </div>
      <MonacoEditor
        height="260px"
        language={language}
        value={value}
        onChange={(v) => onChange(v ?? "")}
        theme={isDark ? "vs-dark" : "light"}
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          padding: { top: 12, bottom: 12 },
          fontFamily:
            "var(--font-mono), 'JetBrains Mono', monospace",
          renderLineHighlight: "none",
          overviewRulerLanes: 0,
        }}
      />
    </div>
  );
}
