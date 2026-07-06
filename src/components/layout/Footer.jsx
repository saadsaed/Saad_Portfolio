import { Zap, Mail, MessageCircle } from 'lucide-react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const TwitterXIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const footerLinks = [
  {
    title: 'Services',
    links: [
      { label: 'AI Automation', href: '#services' },
      { label: 'System Integration', href: '#services' },
      { label: 'Web Development', href: '#services' },
      { label: 'Business Systems', href: '#services' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Projects', href: '#work' },
      { label: 'Workflow Demo', href: '#how-it-works' },
      { label: 'Results', href: '#results' },
      { label: 'Process', href: '#process' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact Me', href: '#contact' },
      { label: 'Book a Call', href: '#contact' },
      { label: 'GitHub', href: 'https://github.com', external: true },
      { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
    ],
  },
]

const socialLinks = [
  { Icon: GithubIcon, href: 'https://github.com', label: 'GitHub' },
  { Icon: LinkedinIcon, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: TwitterXIcon, href: 'https://twitter.com', label: 'Twitter' },
  { Icon: Mail, href: 'mailto:m.saadsaeed7223@gmail.com', label: 'Email' },
  { Icon: MessageCircle, href: 'https://wa.me/1234567890', label: 'WhatsApp' },
]

export function Footer() {
  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[var(--secondary)] text-brand-primary border-t border-zinc-200 dark:border-white/5 transition-colors">
      {/* Top section */}
      <div className="max-w-[1280px] mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="AI.ENGINEER Logo"
                className="h-10 w-auto object-contain filter dark:brightness-100 brightness-0 dark:invert-0 invert"
              />
            </div>
            <p className="text-[#c3c6d7] text-sm leading-relaxed max-w-xs">
              Building the intelligent systems that power tomorrow's businesses. Expert AI automation, web development, and workflow engineering.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 flex items-center justify-center text-zinc-450 hover:text-brand-primary border border-zinc-200 dark:border-white/10 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <social.Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-4">
              <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-[#737686]">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm text-[#c3c6d7] hover:text-brand-primary transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-200 dark:border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#737686]">
            © {new Date().getFullYear()} AI.ENGINEER. Built with precision &amp; passion.
          </p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="font-mono text-xs text-[#737686] hover:text-brand-primary transition-colors">Privacy</a>
            <a href="/terms" className="font-mono text-xs text-[#737686] hover:text-brand-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
