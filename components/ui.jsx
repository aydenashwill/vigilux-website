// components/ui.jsx
// Shared page styling so every page uses the same heading, label and body treatment.

// Section heading (every h2 on the site).
export const H2 = "mt-4 text-2xl md:text-3xl font-heading uppercase tracking-[0.14em]";
// Page heading (every h1 on the site).
export const H1 = "mt-4 max-w-5xl text-4xl font-semibold tracking-tight sm:text-5xl [text-wrap:balance]";
// Small uppercase label above a block of body text.
export const LABEL = "text-sm uppercase tracking-[0.18em] text-white/90";
// Body text under a label.
export const BODY = "mt-2 text-white/70 leading-relaxed";
// A block of text set off by a thin rule on top, used in place of a boxed card.
export const RULED = "border-t border-white/15 pt-5";

// Orange tag with a short rule, placed above a section heading.
export function Kicker({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-brand" aria-hidden="true" />
      <p className="text-sm tracking-[0.2em] uppercase text-brand">{children}</p>
    </div>
  );
}

// Small white tag above a page heading.
export function PageKicker({ children }) {
  return <p className="text-sm tracking-[0.2em] uppercase text-white/80">{children}</p>;
}
