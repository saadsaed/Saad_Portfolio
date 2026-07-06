import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, ArrowRight } from 'lucide-react'

const GithubIcon = ({ size = 14 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const projects = [
  {
    id: 'social-media-automation',
    size: 'large',
    category: 'Content Automation',
    tools: ['Make.com', 'Python', 'AI Caption Engine'],
    title: 'AI-Powered Social Media Automation Pipeline',
    problem: 'Social media posting requires manual tailoring, scheduling, and publication on Facebook, Instagram, and LinkedIn.',
    solution: 'Built an end-to-end pipeline that schedules and publishes posts across Facebook, Instagram, and LinkedIn simultaneously. An AI captioning module reads image/file metadata and generates platform-tailored captions within each network\'s tone and character limits.',
    outcome: '100% manual posting eliminated · fully hands-off after setup',
    gradient: 'from-[#ff6b35] to-[#f7931e]',
    accent: 'var(--accent-orange)',
    demo: '',
    github: '',
  },
  {
    id: 'whatsapp-crm',
    size: 'small',
    category: 'Conversational CRM',
    tools: ['n8n', 'Gemini AI', 'WhatsApp API'],
    title: 'AI-Driven WhatsApp Order & Lead Capture Agent',
    problem: 'Handling incoming customer inquiries on WhatsApp takes hours of manual transcription and logs.',
    solution: 'A conversational workflow that intercepts incoming WhatsApp messages, uses Gemini AI to extract names, contact details, and order specifics from unstructured chat, then logs structured JSON into a CSV database — running 24/7 with zero manual entry.',
    outcome: '24/7 autonomous intake · zero manual data entry',
    gradient: 'from-[#10a37f] to-[#1a7f64]',
    accent: 'var(--accent)',
    demo: '',
    github: '',
  },
  {
    id: 'respectify-ai',
    size: 'small',
    category: 'AI Tooling',
    tools: ['React.js', 'Tailwind CSS', 'Claude API'],
    title: 'Respectify AI',
    problem: 'Workplace chat messages can sometimes lack clarity or tone, creating miscommunication.',
    solution: 'A live multilingual AI workplace communication helper built with React, Tailwind, and Claude API that translates and refines message tone for safe workplace interactions.',
    outcome: 'Real-time tone correction · multilingual support',
    gradient: 'from-[#7c3aed] to-[#5b21b6]',
    accent: 'var(--accent-muted)',
    demo: '',
    github: '',
  }
]

function ProjectCard({ project }) {
  const ref = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 25 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const hasButtons = (project.demo && project.demo !== '') || (project.github && project.github !== '')

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card !p-0 rounded-[20px] overflow-hidden flex flex-col group h-full border border-zinc-200 dark:border-white/10 bg-transparent"
    >
      {/* Visual header */}
      <div className={`relative overflow-hidden ${project.size === 'large' ? 'h-56' : 'h-44'}`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}>
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="absolute inset-4 rounded-xl border border-white/20 overflow-hidden">
            <div className="h-6 border-b border-white/20 flex items-center px-3 gap-2">
              {[1,2,3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-white/40" />)}
            </div>
            <div className="p-3 space-y-2">
              {[80,55,70,45,90].map((w, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <div className="w-2 h-2 rounded-full bg-white/60 flex-shrink-0" />
                  <div className="h-2 rounded-full bg-white/30" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--secondary)] to-transparent" />
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1 gap-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold text-zinc-950"
            style={{ background: project.accent }}
          >
            {project.category}
          </span>
          {project.tools.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs font-semibold text-zinc-300 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10">
              {t}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-brand-primary leading-tight">{project.title}</h3>

        {project.size === 'large' && (
          <div className="space-y-2 flex-1">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Problem: </span>
              <span className="text-sm text-zinc-300">{project.problem}</span>
            </div>
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Solution: </span>
              <span className="text-sm text-zinc-300">{project.solution}</span>
            </div>
          </div>
        )}

        {project.size === 'small' && (
          <p className="text-sm text-zinc-300 leading-relaxed flex-1">{project.solution}</p>
        )}

        {/* Outcome */}
        <div
          className="px-3 py-2 rounded-lg text-xs font-semibold"
          style={{ background: `${project.accent}12`, color: project.accent }}
        >
          📈 {project.outcome}
        </div>

        {/* Buttons */}
        {hasButtons && (
          <div className="flex items-center gap-3 pt-1">
            {project.demo && (
              <a
                href={project.demo}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-sm text-zinc-950 transition-all hover:shadow-lg"
                style={{ background: project.accent }}
              >
                <ExternalLink size={14} /> Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-sm text-brand-primary bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 border border-zinc-200 dark:border-white/10 transition-all"
              >
                <GithubIcon size={14} /> GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  return (
    <section id="work" className="section-padding bg-transparent border-t border-zinc-200 dark:border-white/5">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="section-label w-fit">Case Studies</div>
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-brand-primary">
              Selected Projects
            </h2>
            <p className="text-zinc-300">Live, deployed systems — not mockups.</p>
          </motion.div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="btn-glass flex items-center gap-2 text-sm py-2.5 px-5 w-fit border border-zinc-200 dark:border-white/10 text-brand-primary rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors"
          >
            Work in Public <ArrowRight size={16} />
          </motion.a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 md:row-span-2">
            <ProjectCard project={projects[0]} />
          </div>
          <div className="md:col-span-5">
            <ProjectCard project={projects[1]} />
          </div>
          <div className="md:col-span-5">
            <ProjectCard project={projects[2]} />
          </div>
        </div>
      </div>
    </section>
  )
}
