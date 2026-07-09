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
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card flex flex-col justify-between h-full bg-[var(--secondary)]"
    >
      <div className="space-y-6">
        <div>
          <span className="font-mono text-[10px] text-[var(--accent-orange)] uppercase tracking-wider block mb-2">
            {project.category} · {project.tools.join(' · ')}
          </span>
          <h3 className="font-display text-2xl font-normal text-brand-primary leading-tight">
            {project.title}
          </h3>
        </div>

        <div className="space-y-3.5 text-zinc-400 text-sm leading-relaxed">
          <p>{project.solution}</p>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-[var(--hairline)] flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--accent)] font-semibold uppercase tracking-wider">
          ✓ {project.outcome}
        </span>
      </div>
    </motion.article>
  )
}

export function ProjectsSection() {
  return (
    <section id="work" className="section-padding bg-transparent border-t border-[var(--hairline)]">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-orange)]">
              04 — Work
            </div>
            <h2 className="text-[clamp(28px,4vw,40px)] font-display text-brand-primary leading-[1.2] font-normal">
              Recent projects
            </h2>
            <p className="text-zinc-500 text-sm">Live, production systems — not mockups.</p>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7">
            <ProjectCard project={projects[0]} />
          </div>
          <div className="md:col-span-5">
            <ProjectCard project={projects[1]} />
          </div>
          <div className="md:col-span-12">
            <ProjectCard project={projects[2]} />
          </div>
        </div>
      </div>
    </section>
  )
}
