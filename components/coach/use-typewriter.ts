"use client";

import * as React from "react";

/**
 * useTypewriter — streams `text` in at a steady 32 characters per second
 * (Module 10): smooth, no random jitter. Pass `enabled={false}` to show the
 * full text immediately (e.g. for messages that already existed). Honours
 * prefers-reduced-motion by skipping the animation.
 */
export function useTypewriter(
  text: string,
  enabled = true,
  charsPerSecond = 32,
) {
  const [shown, setShown] = React.useState(() => (enabled ? "" : text));
  const [done, setDone] = React.useState(() => !enabled);

  React.useEffect(() => {
    if (!enabled) {
      setShown(text);
      setDone(true);
      return;
    }

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(text);
      setDone(true);
      return;
    }

    setShown("");
    setDone(false);
    let i = 0;
    const intervalMs = 1000 / charsPerSecond;
    const id = window.setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        setDone(true);
      }
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [text, enabled, charsPerSecond]);

  return { shown, done };
}
