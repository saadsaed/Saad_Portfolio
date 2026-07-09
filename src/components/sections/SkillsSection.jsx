import { motion } from 'framer-motion'

const categories = [
  {
    title: 'Automation',
    items: ['n8n', 'Make.com', 'APIs & Webhooks'],
  },
  {
    title: 'AI Engines',
    items: ['Gemini', 'Claude', 'OpenAI APIs'],
  },
  {
    title: 'Development',
    items: ['React / Next.js', 'Tailwind CSS', 'Supabase'],
  },
  {
    title: 'Languages',
    items: ['TypeScript', 'Python', 'SQL'],
  },
]

export function SkillsSection() {
  return (
    <section id="stack" className="section-padding bg-transparent border-t border-[var(--hairline)]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
              05 — Stack
            </div>
            <h2 className="text-[clamp(28px,3.5vw,40px)] font-display text-brand-primary leading-[1.2] font-normal">
              The tech stack
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              I build with tools that are fast to deploy, easy to maintain, and flexible enough to scale.
            </p>
          </motion.div>

          {/* Right: Category Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat, i) => (
              <motion.article
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass-card bg-[var(--secondary)]"
              >
                <h3 className="font-display italic text-lg text-[var(--accent-orange)] font-normal mb-4">
                  {cat.title}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="font-mono text-xs text-zinc-400">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
