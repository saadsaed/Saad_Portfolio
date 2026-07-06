import { motion } from 'framer-motion'

const skills = [
  { id: 'python', label: 'Python', letter: 'PY', bg: 'from-[#3572A5] to-[#2c5f8a]', category: 'backend', level: 90 },
  { id: 'n8n', label: 'n8n', letter: 'n8n', bg: 'from-[#ff6b35] to-[#f7931e]', category: 'automation', level: 95 },
  { id: 'make', label: 'Make.com', letter: 'MK', bg: 'from-[#7c3aed] to-[#5b21b6]', category: 'automation', level: 90 },
  { id: 'gemini', label: 'Gemini AI', letter: '♊', bg: 'from-[#10a37f] to-[#1a7f64]', category: 'ai', level: 92 },
  { id: 'react', label: 'React.js', letter: '⚛', bg: 'from-[#0ea5e9] to-[#0284c7]', category: 'frontend', level: 93 },
  { id: 'nextjs', label: 'Next.js', letter: '▲', bg: 'from-[#1a1a1a] to-[#404040]', category: 'frontend', level: 88 },
  { id: 'htmlcss', label: 'HTML & CSS', letter: 'HTML', bg: 'from-[#e34c26] to-[#f06529]', category: 'frontend', level: 95 },
  { id: 'apis', label: 'REST APIs & Webhooks', letter: '{}', bg: 'from-[#004ac6] to-[#2563eb]', category: 'backend', level: 92 },
  { id: 'whatsapp', label: 'WhatsApp API', letter: 'WA', bg: 'from-[#25D366] to-[#128C7E]', category: 'automation', level: 85 },
  { id: 'git', label: 'Git & GitHub', letter: 'Git', bg: 'from-[#F1502F] to-[#d83a1c]', category: 'tools', level: 88 },
  { id: 'postman', label: 'Postman', letter: 'PM', bg: 'from-[#FF6C37] to-[#e05621]', category: 'tools', level: 90 },
  { id: 'sql', label: 'SQL Databases', letter: 'SQL', bg: 'from-[#00758F] to-[#005a6e]', category: 'backend', level: 85 },
]

export function SkillsSection() {
  return (
    <section id="stack" className="section-padding bg-transparent">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="section-label w-fit">Tech Stack</div>
            <h2 className="text-[clamp(28px,3.5vw,40px)] font-bold tracking-tight text-brand-primary">
              Tools I Master
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              I focus on the core automation engines, backend tools, and frontend frameworks needed to ship fully functional systems.
            </p>

            {/* Category legend */}
            <div className="space-y-3 pt-4">
              {[
                { dot: 'var(--accent)', label: 'AI & Automation' },
                { dot: 'var(--accent-muted)', label: 'Frontend Development' },
                { dot: '#F97316', label: 'Data & Backend API' },
                { dot: 'var(--primary)', label: 'Tools & Version Control' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.dot }} />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Large stat */}
            <div className="glass-effect rounded-2xl p-6 mt-4">
              <div className="text-5xl font-black electric-gradient-text">12</div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 mt-1">Grounded Toolkit Items</div>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Focused on platforms that generate immediate value and hours saved.
              </p>
            </div>
          </motion.div>

          {/* Right: Skill Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-effect rounded-2xl p-4 flex items-center gap-3 group"
              >
                {/* Logo */}
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${skill.bg} flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-200`}
                >
                  {skill.letter}
                </div>
                {/* Label + bar */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-brand-primary text-sm truncate">{skill.label}</div>
                  <div className="mt-1.5 h-1 bg-zinc-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.05 + 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-muted))' }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
