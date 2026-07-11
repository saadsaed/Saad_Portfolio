import { useEffect, useRef, useState } from "react";

/**
 * AnimatedTerminal
 * Scroll-triggered typing terminal mockup.
 * Uses IntersectionObserver to start typing once the section is in view.
 * 
 * Props:
 *   replay (boolean, default false)
 *     false -> plays once, first time it's scrolled into view
 *     true  -> resets and replays every time it re-enters the viewport
 *   threshold (number, default 0.35)
 *     how much of the card must be visible before it triggers typing
 */

const LINES = [
  <>
    <span style={{ color: 'var(--accent)' }}>const</span> <span style={{ color: 'var(--text)' }}>system =</span> <span style={{ color: 'var(--accent)' }}>new</span> <span style={{ color: 'var(--text)' }}>PegasusValley(&#123;</span>
  </>,
  <>
    &nbsp;&nbsp;<span style={{ color: 'var(--text)', opacity: 0.8 }}>automation:</span> <span style={{ color: 'var(--accent-muted)' }}>"n8n + Make.com"</span><span style={{ color: 'var(--text)', opacity: 0.8 }}>,</span>
  </>,
  <>
    &nbsp;&nbsp;<span style={{ color: 'var(--text)', opacity: 0.8 }}>reasoning:</span> <span style={{ color: 'var(--accent-muted)' }}>"Gemini + Claude"</span><span style={{ color: 'var(--text)', opacity: 0.8 }}>,</span>
  </>,
  <>
    &nbsp;&nbsp;<span style={{ color: 'var(--text)', opacity: 0.8 }}>interfaces:</span> <span style={{ color: 'var(--accent-muted)' }}>"React / Next.js"</span><span style={{ color: 'var(--text)', opacity: 0.8 }}>,</span>
  </>,
  <span style={{ color: 'var(--text)', opacity: 0.8 }}>{"});"}</span>,
  <span>&nbsp;</span>,
  <>
    <span style={{ color: 'var(--accent)' }}>await</span> <span style={{ color: 'var(--text)' }}>system.runWhileYouSleep();</span>
  </>,
];

export default function AnimatedTerminal({ replay = false, threshold = 0.35 }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else if (replay) {
          setInView(false);
          setVisibleCount(0);
          setDone(false);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [replay, threshold]);

  useEffect(() => {
    if (!inView) return;

    if (prefersReducedMotion) {
      setVisibleCount(LINES.length);
      setDone(true);
      return;
    }

    if (visibleCount >= LINES.length) {
      const t = setTimeout(() => setDone(true), 200);
      return () => clearTimeout(t);
    }
    const delay = visibleCount === 0 ? 400 : 260;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, visibleCount]);

  return (
    <div
      ref={containerRef}
      className={[
        "absolute inset-8 rounded-[var(--radius)] border border-[var(--hairline)] bg-[var(--background)] overflow-hidden transition-all duration-700 ease-out",
        done ? "shadow-[0_0_40px_rgba(201,163,94,0.08)] ring-1 ring-[var(--accent-orange)]/20" : "",
      ].join(" ")}
    >
      {/* Code editor header */}
      <div className="h-8 border-b border-[var(--hairline)] flex items-center px-4 gap-1.5 bg-[var(--background)]">
        {['#ff5f57','#ffbd2e','#28c940'].map((c,i) => (
          <div key={i} className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: c }} />
        ))}
        <div className="ml-4 h-3.5 w-32 rounded-[var(--radius)] bg-[var(--secondary)]" />
      </div>

      {/* Code contents typing area */}
      <div className="p-4 space-y-2 font-mono text-[10.5px] leading-relaxed">
        {LINES.slice(0, visibleCount).map((line, i) => (
          <div key={i} className="whitespace-pre">
            {line}
          </div>
        ))}

        {/* Status running indicator */}
        <div
          className={[
            "flex items-center gap-2 mt-4 transition-opacity duration-700",
            done ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500">
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
          </span>
          <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 tracking-wide">
            system running — 3 automations active
          </span>
        </div>
      </div>
    </div>
  );
}
