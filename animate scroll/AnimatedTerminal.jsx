import { useEffect, useRef, useState } from "react";

/**
 * AnimatedTerminal
 * Scroll-triggered version: the whole card fades/slides in when it
 * enters the viewport, then the code types itself out. Uses a plain
 * IntersectionObserver — no framer-motion or extra deps required.
 *
 * Props:
 *   replay (boolean, default false)
 *     false -> plays once, first time it's scrolled into view
 *     true  -> resets and replays every time it re-enters the viewport
 *              (e.g. user scrolls up, then back down)
 *   threshold (number, default 0.35)
 *     how much of the card must be visible before it triggers
 */

const LINES = [
  <>
    <span className="text-purple-400">const</span> system{" "}
    <span className="text-neutral-200">=</span>{" "}
    <span className="text-purple-400">new</span>{" "}
    <span className="text-sky-400">PegasusValley</span>
    <span className="text-neutral-200">({"{"}</span>
  </>,
  <>
    &nbsp;&nbsp;automation<span className="text-neutral-200">:</span>{" "}
    <span className="text-amber-400">"n8n + Make.com"</span>
    <span className="text-neutral-200">,</span>
  </>,
  <>
    &nbsp;&nbsp;reasoning<span className="text-neutral-200">:</span>{" "}
    <span className="text-amber-400">"Gemini + Claude"</span>
    <span className="text-neutral-200">,</span>
  </>,
  <>
    &nbsp;&nbsp;interfaces<span className="text-neutral-200">:</span>{" "}
    <span className="text-amber-400">"React / Next.js"</span>
    <span className="text-neutral-200">,</span>
  </>,
  <span className="text-neutral-200">{"});"}</span>,
  <span>&nbsp;</span>,
  <>
    <span className="text-purple-400">await</span>{" "}
    <span className="text-neutral-200">system.</span>
    <span className="text-sky-400">runWhileYouSleep</span>
    <span className="text-neutral-200">();</span>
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
        "w-full max-w-xl rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950",
        "shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-700 ease-out",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        done ? "shadow-[0_0_40px_rgba(212,168,86,0.08)] ring-1 ring-amber-400/20" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-neutral-900 border-b border-neutral-800">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="ml-2 text-xs tracking-wide text-neutral-500">system.js</span>
      </div>

      <div className="px-6 py-7 font-mono text-sm leading-8 min-h-[220px]">
        {LINES.slice(0, visibleCount).map((line, i) => (
          <div key={i} className="whitespace-pre">
            {line}
          </div>
        ))}

        <div
          className={[
            "flex items-center gap-2 mt-4 transition-opacity duration-700",
            done ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <span className="relative w-2 h-2 rounded-full bg-emerald-400">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
          </span>
          <span className="text-xs font-mono text-emerald-400 tracking-wide">
            system running — 3 automations active
          </span>
        </div>
      </div>
    </div>
  );
}
