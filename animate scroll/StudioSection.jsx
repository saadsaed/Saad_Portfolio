import { useEffect, useRef, useState } from "react";
import AnimatedTerminal from "./AnimatedTerminal";

/**
 * StudioSection
 * Reference layout showing how AnimatedTerminal slots into the
 * existing "01 — STUDIO" section, with the left-side text also
 * fading/sliding in on scroll (staggered slightly after the card).
 *
 * This is a REFERENCE file — Antigravity should merge the reveal
 * classes into the existing section component rather than replacing
 * it wholesale, since your real copy/layout already exists.
 */

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function StudioSection() {
  const [textRef, textInView] = useInView(0.25);

  return (
    <section className="bg-black px-6 md:px-16 py-24 grid md:grid-cols-2 gap-16 items-center">
      {/* left: copy */}
      <div
        ref={textRef}
        className={[
          "transition-all duration-700 ease-out",
          textInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        ].join(" ")}
      >
        <p className="text-amber-400 text-sm tracking-widest mb-4">01 — STUDIO</p>
        <h2 className="text-4xl md:text-5xl font-serif text-neutral-100 leading-tight mb-6">
          Pegasus Valley builds the invisible infrastructure behind
          fast-moving businesses.
        </h2>
        <p className="text-neutral-400 leading-relaxed mb-4">
          Most companies lose hours every week to work that shouldn't need a
          human — copying data between tools, chasing follow-ups, replying to
          the same five questions on repeat. I build the systems that quietly
          take care of it: automations that connect your apps, AI agents that
          handle the repetitive judgment calls, and interfaces that make the
          whole thing usable by non-technical teams.
        </p>
        <p className="text-neutral-500 leading-relaxed">
          No-code where it's faster. Custom code where it matters. Always
          built to actually get used — not just demoed once and forgotten.
        </p>
      </div>

      {/* right: animated terminal, slightly delayed relative to text */}
      <div className="flex justify-center md:justify-end">
        <AnimatedTerminal replay={false} threshold={0.35} />
      </div>
    </section>
  );
}
