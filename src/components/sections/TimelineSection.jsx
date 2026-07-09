import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Lightbulb, PenTool, Code2, Bot, TestTube2, Rocket, TrendingUp } from 'lucide-react'

const steps = [
  { id: '01', title: 'Discover', description: 'A short call to map what\'s actually eating your time, and whether automation is even the right fix.' },
  { id: '02', title: 'Design', description: 'I sketch the system architecture before writing a line of code, so you approve the logic — not just the look.' },
  { id: '03', title: 'Build', description: 'Iterative builds with checkpoints along the way, not a black box that reappears three weeks later.' },
  { id: '04', title: 'Launch & handoff', description: 'Documentation and a walkthrough, so your team isn\'t dependent on me to keep it running.' },
]

export function TimelineSection() {
  return (
    <section id="process" className="section-padding bg-transparent border-t border-[var(--hairline)]">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
            03 — Process
          </div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-display text-brand-primary leading-[1.2] font-normal max-w-xl mx-auto">
            How a project actually runs
          </h2>
        </motion.div>

        {/* Process list */}
        <div className="max-w-[760px] mx-auto">
          <ol className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
            {steps.map((step, i) => (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex flex-col sm:flex-row gap-6 sm:gap-14 py-8 items-start"
              >
                <span className="font-mono text-xs font-semibold text-[var(--accent-orange)] pt-1 min-w-[28px]">
                  {step.id}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-normal text-brand-primary">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed max-w-[480px]">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
