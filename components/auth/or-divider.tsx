/**
 * Module 3 — "or" divider. A 1px line with the word centered on the page
 * background in --muted.
 */
export function OrDivider() {
  return (
    <div className="relative my-5" role="separator" aria-orientation="horizontal">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center">
        <span className="bg-paper px-3 text-xs font-medium uppercase tracking-widest text-muted">
          or
        </span>
      </div>
    </div>
  );
}
