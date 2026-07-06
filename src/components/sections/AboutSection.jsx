import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { Cpu, Database, Globe, MessageSquare } from 'lucide-react'

const highlights = [
  { icon: Cpu, text: 'AI Automation — n8n & Make.com workflows, Gemini AI integration, prompt engineering' },
  { icon: Database, text: 'Web Scraping & Data Pipelines — Python, BeautifulSoup/Requests, JSON/CSV' },
  { icon: MessageSquare, text: 'API & Messaging Integration — REST APIs, Webhooks, WhatsApp Business API' },
  { icon: Globe, text: 'Web Development — React, Next.js, HTML/CSS, WordPress' },
]

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-transparent">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-7"
          >
            <div className="section-label w-fit">About Me</div>
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-brand-primary leading-[1.2]">
              Building Real{' '}
              <span className="electric-gradient-text">Automation</span>
              <br />not just talking AI
            </h2>
            <p className="text-lg text-zinc-300 leading-relaxed">
              I'm a Computer Science student (BSCS, The Superior University, Lahore) building real automation systems — not just talking about AI. I've shipped a Make.com pipeline that auto-publishes AI-captioned content across Facebook, Instagram, and LinkedIn with zero manual posting, and an n8n + Gemini AI agent that captures WhatsApp orders and leads, extracts structured data, and logs it automatically — 24/7, no human in the loop.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              I work across the stack: Python and web scraping on the data side, n8n/Make.com for orchestration, Gemini AI for reasoning, and React/Next.js for the front end. I'm currently looking for internship, junior frontend, or freelance automation work where I can keep building things that actually save people time.
            </p>

            {/* Highlights */}
            <div className="space-y-4 pt-2">
              {highlights.map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(110,231,183,0.08)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon size={16} className="text-[var(--accent)]" />
                  </div>
                  <span className="text-zinc-200 font-medium text-sm leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-200 dark:border-white/10">
              {[
                { target: 2, suffix: '', label: 'Projects Deployed' },
                { target: 2, suffix: '', label: 'No-Code Platforms (n8n, Make)' },
                { target: 1, suffix: '', label: 'AI Model Integrated' },
                { target: 100, suffix: '%', label: 'Manual Posting Eliminated' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-[clamp(28px,4vw,40px)] font-bold leading-none text-brand-primary">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      className="electric-gradient-text"
                    />
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500 mt-1.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="relative group"
          >
            {/* Glow behind */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-[var(--accent)] to-[var(--accent-muted)] opacity-10 blur-2xl rounded-3xl group-hover:opacity-15 transition-opacity duration-700" />

            {/* Main card */}
            <div className="relative glass-card rounded-[20px] !p-0 overflow-hidden aspect-square flex items-center justify-center">
              {/* Dark room tech image using CSS art */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(160deg, #0a0e1a 0%, #131b2e 40%, #1a2340 100%)' }}
              >
                {/* Screen glow effects */}
                <div className="absolute inset-0">
                  <div className="absolute top-1/4 left-1/4 w-48 h-32 rounded-xl opacity-30"
                    style={{ background: 'linear-gradient(135deg, color-mix(in sRGB, var(--accent) 40%, transparent), rgba(139,127,209,0.2))', filter: 'blur(20px)' }} />
                  <div className="absolute bottom-1/4 right-1/4 w-40 h-28 rounded-xl opacity-20"
                    style={{ background: 'linear-gradient(135deg, color-mix(in sRGB, var(--accent) 30%, transparent), rgba(139,127,209,0.2))', filter: 'blur(16px)' }} />
                </div>
                {/* Code editor mockup */}
                <div className="absolute inset-8 rounded-2xl border border-white/10 overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2">
                    {['#ff5f57','#ffbd2e','#28c940'].map((c,i) => (
                      <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
                    ))}
                    <div className="ml-4 h-4 w-32 rounded bg-white/10" />
                  </div>
                  <div className="p-4 space-y-2 font-mono text-[11px]">
                    {[
                      { color: 'var(--accent)', text: 'const aiAgent = new Gemini({' },
                      { color: '#8B7FD1', text: '  model: "gemini-1.5-pro",' },
                      { color: '#8B7FD1', text: '  temperature: 0.2,' },
                      { color: 'var(--accent)', text: '});' },
                      { color: '#737686', text: '' },
                      { color: '#E4E4E7', text: 'const data = await n8n' },
                      { color: '#E4E4E7', text: '  .trigger("WhatsApp")' },
                      { color: '#E4E4E7', text: '  .extract(aiAgent);' },
                    ].map((line, i) => (
                      <div key={i} style={{ color: line.color, opacity: 0.9 }}>{line.text}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 glass-effect rounded-2xl px-4 py-3 shadow-lg border border-zinc-200 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 electric-gradient rounded-xl flex items-center justify-center">
                  <Cpu size={18} className="text-black" />
                </div>
                <div>
                  <div className="font-bold text-brand-primary text-sm">AI Engineer</div>
                  <div className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">Full Stack + Automation</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
