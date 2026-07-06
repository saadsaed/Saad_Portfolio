import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Calendar, Zap } from 'lucide-react'

const techCards = [
  { id: 'n8n', label: 'n8n Automation', letter: 'n8n', bg: 'from-[#ff6b35] to-[#f7931e]', delay: 0, top: '8%', left: '4%', depth: 8 },
  { id: 'openai', label: 'OpenAI', letter: 'AI', bg: 'from-[#10a37f] to-[#1a7f64]', delay: 1.2, top: '6%', right: '2%', depth: 16 },
  { id: 'claude', label: 'Claude AI', letter: 'CL', bg: 'from-[#d97706] to-[#b45309]', delay: 0.6, top: '38%', right: '0%', depth: 24 },
  { id: 'make', label: 'Make.com', letter: 'MK', bg: 'from-[#7c3aed] to-[#5b21b6]', delay: 1.8, top: '65%', left: '0%', depth: 8 },
  { id: 'react', label: 'React', letter: '⚛', bg: 'from-[#0ea5e9] to-[#0284c7]', delay: 2.4, bottom: '12%', right: '8%', depth: 16 },
  { id: 'nextjs', label: 'Next.js', letter: '▲', bg: 'from-[#1a1a1a] to-[#404040]', delay: 0.3, bottom: '5%', left: '15%', depth: 24 },
  { id: 'supabase', label: 'Supabase', letter: 'SB', bg: 'from-[#3ecf8e] to-[#10b981]', delay: 1.5, bottom: '30%', right: '2%', depth: 8 },
  { id: 'apis', label: 'REST APIs', letter: '{ }', bg: 'from-[#004ac6] to-[#2563eb]', delay: 0.9, top: '22%', left: '8%', depth: 16 },
]

function FloatingCard({ card, springX, springY }) {
  const translateX = useTransform(springX, [-0.5, 0.5], [-card.depth, card.depth])
  const translateY = useTransform(springY, [-0.5, 0.5], [-card.depth, card.depth])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 + card.delay * 0.15 }}
      style={{
        position: 'absolute',
        ...(card.top !== undefined ? { top: card.top } : {}),
        ...(card.bottom !== undefined ? { bottom: card.bottom } : {}),
        ...(card.left !== undefined ? { left: card.left } : {}),
        ...(card.right !== undefined ? { right: card.right } : {}),
        x: translateX,
        y: translateY,
      }}
    >
      <div
        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl backdrop-blur-xl border border-zinc-200 dark:border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)] cursor-default"
        style={{ background: 'color-mix(in sRGB, var(--secondary) 85%, transparent)' }}
      >
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.bg} flex items-center justify-center text-white font-bold text-xs shadow-sm flex-shrink-0`}>
          {card.letter}
        </div>
        <span className="text-[13px] font-semibold text-brand-primary whitespace-nowrap">{card.label}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
      </div>
    </motion.div>
  )
}

export function HeroSection() {
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 40, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 40, damping: 30 })

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width)
    mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height)
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24 pb-12"
      style={{ background: 'linear-gradient(160deg, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)' }}
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, var(--accent) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Content */}
        <div className="lg:col-span-7 space-y-7 relative z-10">
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[color-mix(in_sRGB,var(--secondary)_80%,transparent)] backdrop-blur-lg border border-zinc-200 dark:border-white/10 rounded-full shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[13px] font-semibold text-brand-primary tracking-wide uppercase">
              Available for Hire
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(36px,5.5vw,64px)] font-bold leading-[1.1] tracking-[-0.04em] text-brand-primary"
          >
            Building Real Automation,{' '}
            <span className="electric-gradient-text">One System</span>{' '}
            at a Time
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-zinc-400 leading-relaxed max-w-xl"
          >
            AI Automation Developer &amp; Full-Stack Engineer. I design and ship working AI-driven workflows — from auto-publishing pipelines to WhatsApp order bots — using Python, n8n, Make.com, and modern web stacks.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-8 py-2"
          >
            {[
              { num: '2', label: 'Production Automations Deployed' },
              { num: '100%', label: 'Manual Posting Eliminated' },
              { num: '24/7', label: 'Hands-Off Operation' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black electric-gradient-text">{stat.num}</div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#737686] mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#work"
              onClick={(e) => handleNavClick(e, '#work')}
              className="btn-primary group"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-glass group"
            >
              <Calendar size={18} />
              Book a Call
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-3 pt-2"
          >
            <div className="flex -space-x-2">
              {['#004ac6', '#712ae2', '#005e6e', '#f59e0b'].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-zinc-200 dark:border-white flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: color, zIndex: 4 - i }}
                >
                  {['T', 'A', 'M', 'J'][i]}
                </div>
              ))}
            </div>
            <p className="text-sm text-zinc-450">
              <span className="font-semibold text-brand-primary">25+ clients</span> trust me to automate their workflows
            </p>
          </motion.div>
        </div>

        {/* Right: Interactive Visual with Spline 3D Embed */}
        <div className="lg:col-span-5 relative h-[520px] hidden lg:block">
          {/* Glass panel wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute inset-8 rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, color-mix(in sRGB, var(--secondary) 60%, transparent) 0%, color-mix(in sRGB, var(--background) 40%, transparent) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid color-mix(in sRGB, var(--primary) 10%, transparent)',
              boxShadow: '0 20px 60px color-mix(in sRGB, var(--primary) 8%, transparent)',
            }}
          >
            {/* Spline 3D Interactive Scene */}
            <iframe
              src="https://my.spline.design/blocks-sP55hAius9ZxmTBm1yOG4i6S/"
              frameBorder="0"
              width="100%"
              height="100%"
            ></iframe>
          </motion.div>

          {/* Floating Tech Cards */}
          {techCards.map((card) => (
            <FloatingCard key={card.id} card={card} springX={springX} springY={springY} />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[11px] tracking-widest uppercase text-[#737686]">Scroll</span>
        <div className="w-5 h-8 border-2 border-[#c3c6d7] rounded-full flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1 h-1 bg-[#004ac6] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
