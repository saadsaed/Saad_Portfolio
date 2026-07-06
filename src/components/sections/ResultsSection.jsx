import { motion } from 'framer-motion'
import { Award, Database, BarChart2 } from 'lucide-react'

const certifications = [
  {
    id: 'sql',
    icon: Database,
    title: 'Intro to SQL',
    issuer: 'Sololearn',
    date: 'Verified Certificate',
    color: 'var(--accent)',
    bg: 'color-mix(in sRGB, var(--accent) 8%, transparent)',
    border: 'color-mix(in sRGB, var(--accent) 20%, transparent)',
  },
  {
    id: 'data-foundations',
    icon: Award,
    title: 'Data Foundations',
    issuer: 'Google / Coursera',
    date: 'Verified Certificate',
    color: 'var(--accent-muted)',
    bg: 'color-mix(in sRGB, var(--accent-muted) 8%, transparent)',
    border: 'color-mix(in sRGB, var(--accent-muted) 20%, transparent)',
  },
  {
    id: 'excel',
    icon: BarChart2,
    title: 'Excel Skills for Business',
    issuer: 'Coursera',
    date: 'Verified Certificate',
    color: 'var(--accent-orange)',
    bg: 'color-mix(in sRGB, var(--accent-orange) 8%, transparent)',
    border: 'color-mix(in sRGB, var(--accent-orange) 20%, transparent)',
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="section-padding bg-transparent relative overflow-hidden border-t border-zinc-200 dark:border-white/5">
      {/* Background Subtle Art */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--accent-muted) 0%, transparent 70%)' }} />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/5 backdrop-blur-sm">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-zinc-400">Proof of Work</span>
          </div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-brand-primary tracking-tight">
            Certifications &amp;{' '}
            <span className="electric-gradient-text">Credentials</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-xl mx-auto">
            Currently building in public — case studies above are live, deployed systems, not mockups.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card rounded-[20px] p-8 border border-zinc-200 dark:border-white/10 bg-transparent relative overflow-hidden group flex flex-col items-center text-center"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[20px]"
                style={{ background: `radial-gradient(circle at center, ${cert.bg} 0%, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-full flex items-center justify-center mb-5"
                style={{ background: cert.bg, border: `1px solid ${cert.border}` }}
              >
                <cert.icon size={24} style={{ color: cert.color }} />
              </div>

              {/* Certificate Details */}
              <h3 className="relative font-bold text-brand-primary text-lg mb-1 leading-snug">{cert.title}</h3>
              <p className="relative font-semibold text-zinc-400 text-sm mb-3">{cert.issuer}</p>
              <div className="relative font-mono text-[10px] uppercase tracking-wider text-zinc-500 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 px-2.5 py-1 rounded-full">
                {cert.date}
              </div>

              {/* Bottom accent bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

