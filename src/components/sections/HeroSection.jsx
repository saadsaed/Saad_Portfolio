import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'

export function HeroSection() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-28 pb-12 bg-transparent"
    >
      <div className="max-w-[1120px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Content */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5 relative z-10 order-2 lg:order-1">
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--accent)]"></span>
            </span>
            <span className="font-mono text-[11px] font-semibold text-zinc-400 tracking-wider uppercase">
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[clamp(44px,6vw,72px)] font-display text-brand-primary leading-[1.05] font-normal"
          >
            Pegasus Valley
            <span className="block font-display italic text-[var(--accent-orange)] text-[clamp(19px,2vw,25px)] font-normal leading-[1.35] mt-3.5">
              Automation systems that run your business while you sleep.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-[480px] text-zinc-400 text-sm leading-relaxed"
          >
            I design and build AI-powered workflows — from lead capture to client delivery — so founders spend less time on repetitive ops and more time growing. Built with n8n, Gemini, Claude, and clean custom code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start w-full pt-2"
          >
            <a
              href="#work"
              onClick={(e) => handleNavClick(e, '#work')}
              className="font-mono text-xs uppercase tracking-wider bg-[var(--accent)] text-[var(--background)] px-5 py-3 rounded-[var(--radius)] hover:translate-y-[-2px] transition-transform duration-250 flex items-center gap-2"
            >
              See the work
              <ArrowRight size={14} />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="font-mono text-xs uppercase tracking-wider border border-[var(--hairline-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] px-5 py-3 rounded-[var(--radius)] transition-colors duration-250 flex items-center gap-2"
            >
              Book a call
            </a>
          </motion.div>
        </div>

        {/* Right: 3D Spline Embed */}
        <div className="lg:col-span-5 relative h-[320px] sm:h-[420px] lg:h-[480px] order-1 lg:order-2 w-full">
          {/* Clean hairline panel container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute inset-4 lg:inset-0 border border-[var(--hairline)] overflow-hidden"
            style={{
              background: 'var(--secondary)',
              borderRadius: 'var(--radius)',
            }}
          >
            {/* Spline 3D Interactive Scene */}
            <iframe
              src="https://my.spline.design/blocks-sP55hAius9ZxmTBm1yOG4i6S/"
              frameBorder="0"
              style={{
                width: 'calc(100% + 140px)',
                height: 'calc(100% + 40px)',
                transform: 'translate(-70px, -20px)',
              }}
            ></iframe>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70"
      >
        <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-zinc-500">Scroll</span>
        <div className="w-[1px] h-7 bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </motion.div>
    </section>
  )
}
