import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Lightbulb, PenTool, Code2, Bot, TestTube2, Rocket, TrendingUp } from 'lucide-react'

const steps = [
  { id: 1, icon: Search, title: 'Discovery', description: 'Deep dive into your current systems, processes, and pain points.', duration: '1-2 days', output: 'Audit Report', color: 'var(--accent)' },
  { id: 2, icon: Lightbulb, title: 'Analysis', description: 'Map automation opportunities and calculate ROI potential.', duration: '1 day', output: 'Opportunity Map', color: 'color-mix(in sRGB, var(--accent) 80%, var(--accent-muted))' },
  { id: 3, icon: PenTool, title: 'Solution Design', description: 'Design the AI architecture and workflow logic.', duration: '2-3 days', output: 'Technical Spec', color: 'color-mix(in sRGB, var(--accent) 55%, var(--accent-muted))' },
  { id: 4, icon: Code2, title: 'Development', description: 'Build the web apps, API integrations, and data pipelines.', duration: '1-3 weeks', output: 'Working Code', color: 'var(--accent-muted)' },
  { id: 5, icon: Bot, title: 'Automation Setup', description: 'Configure n8n/Make workflows and connect AI agents.', duration: '3-5 days', output: 'Live Workflows', color: 'color-mix(in sRGB, var(--accent-muted) 70%, var(--accent-orange))' },
  { id: 6, icon: TestTube2, title: 'Testing', description: 'UAT, edge cases, stress testing, and performance validation.', duration: '2-3 days', output: 'Test Report', color: 'color-mix(in sRGB, var(--accent-muted) 40%, var(--accent-orange))' },
  { id: 7, icon: Rocket, title: 'Launch', description: 'Production deployment with monitoring and documentation.', duration: '1 day', output: 'Go Live! 🚀', color: 'var(--accent-orange)' },
  { id: 8, icon: TrendingUp, title: 'Optimization', description: 'Monitor KPIs, iterate, and scale what works.', duration: 'Ongoing', output: 'Growth Report', color: 'color-mix(in sRGB, var(--accent-orange) 80%, var(--accent))' },
]

export function TimelineSection() {
  const [activeStep, setActiveStep] = useState(null)

  return (
    <section id="process" className="section-padding bg-transparent overflow-hidden border-t border-zinc-200 dark:border-white/5">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="section-label mx-auto w-fit">How I Work</div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-brand-primary">
            My <span className="electric-gradient-text">Proven Process</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto">
            Every project follows a rigorous, transparent process that ensures quality delivery and zero surprises.
          </p>
        </motion.div>

        {/* Desktop Timeline (horizontal) */}
        <div className="hidden lg:block relative">
          {/* Connector line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-zinc-200 dark:bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
              className="h-full electric-gradient rounded-full origin-left"
            />
          </div>

          <div className="grid grid-cols-8 gap-2">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                className="flex flex-col items-center text-center gap-3 cursor-pointer group"
              >
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="relative w-16 h-16 rounded-full flex items-center justify-center z-10 text-zinc-950 shadow-lg group-hover:shadow-xl transition-shadow duration-200"
                  style={{
                    background: activeStep === step.id ? step.color : `linear-gradient(135deg, ${step.color}, ${step.color}bb)`,
                    boxShadow: activeStep === step.id ? `0 0 0 4px ${step.color}30, 0 8px 24px ${step.color}40` : undefined,
                  }}
                >
                  <step.icon size={22} strokeWidth={1.8} />
                  <div
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--secondary)] border-2 flex items-center justify-center font-mono text-[9px] font-bold"
                    style={{ borderColor: step.color, color: step.color }}
                  >
                    {step.id}
                  </div>
                </motion.div>

                {/* Label */}
                <div>
                  <h4 className="font-bold text-brand-primary group-hover:text-[var(--accent)] transition-colors text-sm">{step.title}</h4>
                  <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider mt-0.5">{step.duration}</div>
                </div>

                {/* Expanded detail */}
                {activeStep === step.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-effect rounded-xl p-3 text-left w-full border border-zinc-200 dark:border-white/10 bg-transparent"
                    style={{ borderColor: `${step.color}30` }}
                  >
                    <p className="text-[11px] text-zinc-300 leading-relaxed mb-2">{step.description}</p>
                    <div className="font-mono text-[9px] font-semibold uppercase tracking-wider" style={{ color: step.color }}>
                      Output: {step.output}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline (vertical) */}
        <div className="lg:hidden relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-white/10">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              className="w-full electric-gradient rounded-full origin-top"
            />
          </div>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="flex items-start gap-5 pl-2"
              >
                <div
                  className="relative w-12 h-12 rounded-full flex items-center justify-center text-zinc-950 flex-shrink-0 z-10 shadow-md font-bold"
                  style={{ background: step.color }}
                >
                  <step.icon size={18} strokeWidth={1.8} />
                </div>

                <div
                  className="glass-effect rounded-2xl p-4 flex-1 cursor-pointer border border-zinc-200 dark:border-white/10 bg-transparent"
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-brand-primary text-sm">{step.title}</h4>
                    <span className="font-mono text-[10px] text-zinc-500 uppercase">{step.duration}</span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{step.description}</p>
                  {activeStep === step.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-3 pt-3 border-t border-zinc-200 dark:border-white/10"
                    >
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: step.color }}>
                        ✓ Output: {step.output}
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tip */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-mono text-xs text-zinc-500 mt-8 uppercase tracking-wider"
        >
          Click any step to see details
        </motion.p>
      </div>
    </section>
  )
}
