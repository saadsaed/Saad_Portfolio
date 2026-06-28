import { motion } from 'framer-motion'
import { Brain, Code2, Workflow, BarChart3, CheckCircle2 } from 'lucide-react'

const services = [
  {
    id: 'automation',
    icon: Brain,
    title: 'AI Automation',
    description: 'Autonomous LLM-driven workflows that handle data entry, research, and communication without human intervention.',
    features: ['n8n & Make.com', 'OpenAI / Claude', 'Custom AI Agents'],
    color: '#6EE7B7',
    bg: 'rgba(110, 231, 183, 0.05)',
    border: 'rgba(110, 231, 183, 0.15)',
  },
  {
    id: 'integration',
    icon: Workflow,
    title: 'Systems Integration',
    description: 'Connecting your favorite tools like Slack, Notion, HubSpot, and Salesforce into one cohesive automated ecosystem.',
    features: ['API Integrations', 'CRM Sync', 'Webhook Pipelines'],
    color: '#8B7FD1',
    bg: 'rgba(139, 127, 209, 0.05)',
    border: 'rgba(139, 127, 209, 0.15)',
  },
  {
    id: 'webdev',
    icon: Code2,
    title: 'Web Development',
    description: 'Blazing-fast Next.js & React applications optimized for performance, SEO, and conversion — built to impress.',
    features: ['Next.js 15', 'TypeScript', 'Supabase Backend'],
    color: '#6EE7B7',
    bg: 'rgba(110, 231, 183, 0.05)',
    border: 'rgba(110, 231, 183, 0.15)',
  },
  {
    id: 'consulting',
    icon: BarChart3,
    title: 'Business Systems',
    description: 'End-to-end digital transformation consulting. I audit your workflows and design an AI-first system architecture.',
    features: ['System Audit', 'ROI Analysis', 'Roadmap Planning'],
    color: '#8B7FD1',
    bg: 'rgba(139, 127, 209, 0.05)',
    border: 'rgba(139, 127, 209, 0.15)',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-zinc-950 border-t border-white/5">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="section-label mx-auto w-fit">Core Expertise</div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-white">
            Everything You Need to{' '}
            <span className="electric-gradient-text">Scale with AI</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto">
            Turning complex business problems into elegant automated solutions that work 24/7.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="glass-card rounded-2xl p-7 flex flex-col gap-5 group relative overflow-hidden border border-white/10 bg-zinc-900/40"
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                style={{ background: `radial-gradient(circle at top left, ${service.bg} 0%, transparent 60%)` }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ background: service.bg, border: `1px solid ${service.border}` }}
              >
                <service.icon size={26} style={{ color: service.color }} strokeWidth={1.8} />
              </div>

              {/* Content */}
              <div className="relative space-y-3 flex-1">
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">{service.description}</p>
              </div>

              {/* Features */}
              <div className="relative space-y-2 border-t border-white/10 pt-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color: service.color }} className="flex-shrink-0" />
                    <span className="font-mono text-xs font-semibold text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
