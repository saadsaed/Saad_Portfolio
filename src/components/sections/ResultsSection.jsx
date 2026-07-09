import { motion } from 'framer-motion'
import { Award, Database, BarChart2 } from 'lucide-react'

const items = [
  {
    title: 'No vendor lock-in',
    description: 'Everything is built under your own accounts. If you want to change something later, you own all the keys.',
  },
  {
    title: 'Clean handoff',
    description: 'You get clear Loom walkthroughs and simple docs. Your team won\'t need me to do basic updates.',
  },
  {
    title: 'Zero fluff',
    description: 'I won\'t pitch you on custom AI models or complex tech stacks if a simple automation is all you need.',
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="section-padding bg-transparent border-t border-[var(--hairline)]">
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
            06 — What you get
          </div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-display text-brand-primary leading-[1.2] font-normal max-w-xl mx-auto">
            Systems that make sense
          </h2>
        </motion.div>

        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass-card bg-[var(--secondary)]"
            >
              <h3 className="font-display italic text-lg text-[var(--accent-orange)] font-normal mb-3">
                {item.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

