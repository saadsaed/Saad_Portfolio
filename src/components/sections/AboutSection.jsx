import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-transparent border-t border-[var(--hairline)]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-6"
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
              01 — Studio
            </div>
            <h2 className="text-[clamp(26px,3.5vw,36px)] font-display text-brand-primary leading-[1.3] font-normal">
              Pegasus Valley builds the invisible infrastructure behind fast-moving businesses.
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Most companies lose hours every week to work that shouldn't need a human — copying data between tools, chasing follow-ups, replying to the same five questions on repeat. I build the systems that quietly take care of it: automations that connect your apps, AI agents that handle the repetitive judgment calls, and interfaces that make the whole thing usable by non-technical teams.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              No-code where it's faster. Custom code where it matters. Always built to actually get used — not just demoed once and forgotten.
            </p>
          </motion.div>

          {/* Right: Code card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="relative group"
          >
            {/* Main card */}
            <div className="relative border border-[var(--hairline)] bg-[var(--secondary)] rounded-[var(--radius)] overflow-hidden aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-transparent">
                {/* Code editor mockup */}
                <div className="absolute inset-8 rounded-[var(--radius)] border border-[var(--hairline)] bg-[var(--background)] overflow-hidden">
                  <div className="h-8 border-b border-[var(--hairline)] flex items-center px-4 gap-1.5">
                    {['#ff5f57','#ffbd2e','#28c940'].map((c,i) => (
                      <div key={i} className="w-2.5 h-2.5 rounded-full opacity-60" style={{ background: c }} />
                    ))}
                    <div className="ml-4 h-3.5 w-32 rounded-[var(--radius)] bg-[var(--secondary)]" />
                  </div>
                  <div className="p-4 space-y-2 font-mono text-[10.5px]">
                    {[
                      { color: 'var(--accent)', text: 'const system = new PegasusValley({' },
                      { color: 'var(--accent-muted)', text: '  automation: "n8n + Make.com",' },
                      { color: 'var(--accent-muted)', text: '  reasoning: "Gemini + Claude",' },
                      { color: 'var(--accent-muted)', text: '  interfaces: "React / Next.js",' },
                      { color: 'var(--accent)', text: '});' },
                      { color: 'var(--accent-orange)', text: '' },
                      { color: 'var(--text)', text: 'await system.runWhileYouSleep();' },
                    ].map((line, i) => (
                      <div key={i} style={{ color: line.color, opacity: 0.95 }}>{line.text}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-[var(--secondary)] rounded-[var(--radius)] px-4 py-3 border border-[var(--hairline-strong)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[var(--background)] rounded-[var(--radius)] flex items-center justify-center">
                  <Cpu size={16} className="text-[var(--accent)]" />
                </div>
                <div>
                  <div className="font-display italic text-brand-primary text-sm font-normal">Pegasus Valley</div>
                  <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider">No-Code + Custom Code</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
