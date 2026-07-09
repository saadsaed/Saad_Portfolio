import { motion } from 'framer-motion'
import { Brain, Code2, Workflow, BarChart3, CheckCircle2 } from 'lucide-react'

const services = [
  {
    id: 'automation',
    index: 'I',
    title: 'Workflow Automation',
    description: 'Connect your tools — CRM, WhatsApp, email, spreadsheets — into one system that runs itself. Built on n8n and Make, tailored to how your team actually works, not a generic template pulled off a marketplace.',
    tags: ['n8n', 'Make.com', 'API integrations'],
    isLarge: true,
  },
  {
    id: 'agents',
    index: 'II',
    title: 'AI Agents & Assistants',
    description: 'Custom Gemini/Claude-powered agents that handle support replies, lead qualification, or order capture — trained on your data, not generic prompts.',
    tags: [],
    isLarge: false,
  },
  {
    id: 'webdev',
    index: 'III',
    title: 'Web & Product Development',
    description: 'Fast, clean, production-ready interfaces in React — dashboards, client portals, and landing pages that don\'t feel like a template.',
    tags: [],
    isLarge: false,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-transparent border-t border-[var(--hairline)]">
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
            02 — Services
          </div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-display text-brand-primary leading-[1.2] font-normal max-w-xl mx-auto">
            Three ways I can help
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6">
          {services.map((service) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`glass-card flex flex-col justify-between ${
                service.isLarge ? 'lg:row-span-2 lg:p-10 bg-[var(--secondary)]' : ''
              }`}
            >
              <div>
                <span className="font-display italic text-[var(--accent-orange)] text-sm font-normal">
                  {service.index}
                </span>
                <h3 className="font-display text-2xl font-normal text-brand-primary mt-3.5 mb-3">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {service.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2.5 mt-8">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-[10px] text-[var(--accent-orange)] border border-[var(--hairline-strong)] px-2.5 py-1 rounded-[var(--radius)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
