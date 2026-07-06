import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, Mail, MessageCircle, Loader2, MapPin, Clock } from 'lucide-react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

const projectTypes = [
  'AI Automation Workflow',
  'AI Agent Development',
  'n8n / Make.com Setup',
  'Next.js Web App',
  'Full-Stack Development',
  'Systems Integration',
  'Business Consulting',
  'Other',
]

const socials = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com', color: '#0a66c2', bg: 'rgba(10,102,194,0.1)' },
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com', color: '#131b2e', bg: 'rgba(19,27,46,0.1)' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/1234567890', color: '#25d366', bg: 'rgba(37,211,102,0.1)' },
  { icon: Mail, label: 'Email', href: 'mailto:m.saadsaeed7223@gmail.com', color: '#004ac6', bg: 'rgba(0,74,198,0.1)' },
]

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'bad30876-8e8a-489e-9e88-616dca80e633'
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          company: data.company,
          projectType: data.projectType,
          message: data.message,
        }),
      })
      const result = await res.json()
      if (result.success) {
        setIsSubmitted(true)
        reset()
      } else {
        console.error('Web3Forms submission failed:', result.message)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-transparent">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(160deg, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)' }} />
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }} />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <div className="section-label mx-auto w-fit">Get In Touch</div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-brand-primary">
            Let's <span className="electric-gradient-text">Automate</span> Your Business
          </h2>
          <p className="text-zinc-300 text-lg max-w-xl mx-auto">
            Ready to buy back your time? Fill out the form and I'll be in touch within 24 hours with a custom plan.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Quick info */}
            <div className="glass-effect rounded-2xl p-6 space-y-4 border border-zinc-200 dark:border-white/10 bg-transparent">
              <h3 className="font-bold text-brand-primary">Quick Info</h3>
              {[
                { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
                { icon: MapPin, label: 'Available', value: 'Worldwide (Remote)' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(110,231,183,0.08)] flex items-center justify-center flex-shrink-0">
                    <item.icon size={16} className="text-[var(--accent)]" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{item.label}</div>
                    <div className="font-semibold text-brand-primary text-sm mt-0.5">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="glass-effect rounded-2xl p-6 space-y-4 border border-zinc-200 dark:border-white/10 bg-transparent">
              <h3 className="font-bold text-brand-primary">Connect With Me</h3>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group p-2 -m-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10"
                  >
                    <social.icon size={18} style={{ color: 'var(--accent)' }} />
                  </div>
                  <span className="font-semibold text-zinc-450 group-hover:text-brand-primary transition-colors">{social.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass-card rounded-[20px] p-8 relative overflow-hidden border border-zinc-200 dark:border-white/10 bg-transparent">
              {/* Gradient border top */}
              <div className="absolute top-0 left-0 right-0 h-0.5 electric-gradient" />

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-950/30 border-2 border-emerald-500/30 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={40} className="text-[var(--accent)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-brand-primary">Message Sent! 🎉</h3>
                    <p className="text-zinc-300">
                      Thanks for reaching out. I'll review your project and get back to you within 24 hours with a custom plan.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-glass py-2.5 px-6 text-sm border border-zinc-200 dark:border-white/10 text-brand-primary rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          {...register('name')}
                          className={`form-input ${errors.name ? 'border-red-400 focus:border-red-400 focus:shadow-[0_0_0_4px_rgba(239,68,68,0.1)]' : ''}`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          {...register('email')}
                          className={`form-input ${errors.email ? 'border-red-400' : ''}`}
                          placeholder="john@company.com"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-company" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                        Company <span className="text-zinc-500">(optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        {...register('company')}
                        className="form-input"
                        placeholder="Acme Corp"
                      />
                    </div>

                    {/* Project Type */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-project-type" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                        Project Type *
                      </label>
                      <select
                        id="contact-project-type"
                        {...register('projectType')}
                        className={`form-input ${errors.projectType ? 'border-red-400' : ''}`}
                      >
                        <option value="">Select a project type...</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="text-red-500 text-xs mt-1">{errors.projectType.message}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-message" className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400 block">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        {...register('message')}
                        rows={5}
                        className={`form-input resize-none ${errors.message ? 'border-red-400' : ''}`}
                        placeholder="Tell me about your project, current challenges, and what you'd like to automate..."
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Send size={18} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-zinc-500">
                      No spam, ever. I'll reply with a detailed custom plan within 24 hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
