import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ArrowRight, Zap } from 'lucide-react'

const workflows = {
  'lead-gen': {
    title: 'Website Form to Reporting',
    description: 'Full lead qualification pipeline from form submission to CRM update and team notification.',
    nodes: [
      { id: 'form', icon: '📝', title: 'Website Form', desc: 'High-intent traffic captured from landing pages', tools: ['Next.js', 'Webhook'], benefit: 'Zero missed leads, 24/7 capture', color: 'var(--accent)' },
      { id: 'ai', icon: '🧠', title: 'AI Agent', desc: 'LLM-powered reasoning analyzes user intent and context', tools: ['Gemini', 'Claude'], benefit: 'Instant intelligent analysis', color: 'var(--accent-muted)' },
      { id: 'qualify', icon: '✅', title: 'Lead Scoring', desc: 'Scores and filters leads based on custom business criteria', tools: ['n8n', 'Custom Logic'], benefit: 'Focus only on hot leads', color: 'var(--accent-orange)' },
      { id: 'crm', icon: '🗄️', title: 'CRM Update', desc: 'Automatic syncing with HubSpot, Salesforce, or Pipedrive', tools: ['HubSpot API', 'Pipedrive'], benefit: 'Always up-to-date CRM', color: 'var(--accent)' },
      { id: 'email', icon: '📧', title: 'Email Follow-up', desc: 'Personalized sequences triggered by lead engagement', tools: ['Resend', 'Mailchimp'], benefit: '40% higher open rates', color: 'var(--accent-muted)' },
      { id: 'wa', icon: '💬', title: 'WhatsApp Alert', desc: 'Real-time alerts for your sales team to act fast', tools: ['Twilio', 'WhatsApp API'], benefit: 'Response time under 5 min', color: 'var(--accent-orange)' },
      { id: 'dash', icon: '📊', title: 'Dashboard', desc: 'Full transparency on ROI and conversion metrics', tools: ['Grafana', 'Custom DB'], benefit: 'Real-time ROI visibility', color: 'var(--accent)' },
    ],
  },
  support: {
    title: 'Omnichannel Customer Support',
    description: 'AI-powered support that resolves tickets instantly and escalates only when needed.',
    nodes: [
      { id: 'msg', icon: '💬', title: 'Incoming Message', desc: 'Capture from Slack, email, chat or WhatsApp', tools: ['Webhook', 'Slack API'], benefit: 'Never miss a ticket', color: 'var(--accent)' },
      { id: 'triage', icon: '🔍', title: 'AI Triage', desc: 'Categorize intent, urgency and sentiment instantly', tools: ['Gemini', 'n8n'], benefit: 'Instant categorization', color: 'var(--accent-muted)' },
      { id: 'kb', icon: '📚', title: 'Knowledge Base', desc: 'Vector search over your docs with RAG pipeline', tools: ['Pinecone', 'OpenAI'], benefit: 'Accurate contextual answers', color: 'var(--accent-orange)' },
      { id: 'resp', icon: '✍️', title: 'AI Response', desc: 'Personalized, on-brand reply generated in seconds', tools: ['Claude', 'Gemini'], benefit: '85% faster responses', color: 'var(--accent)' },
      { id: 'ticket', icon: '🎫', title: 'Ticket System', desc: 'Auto-logged and routed to the right team member', tools: ['Zendesk', 'Jira'], benefit: 'Full audit trail', color: 'var(--accent-muted)' },
      { id: 'feedback', icon: '⭐', title: 'CSAT Survey', desc: 'Automated satisfaction survey sent post-resolution', tools: ['Typeform', 'n8n'], benefit: 'Continuous improvement', color: 'var(--accent-orange)' },
      { id: 'analytics', icon: '📈', title: 'Analytics', desc: 'Track resolution times, CSAT, and agent performance', tools: ['Metabase', 'SQL'], benefit: 'Data-driven support ops', color: 'var(--accent)' },
    ],
  },
  booking: {
    title: 'AI-Led Appointment Booking',
    description: 'Zero-touch appointment scheduling from request to confirmation.',
    nodes: [
      { id: 'req', icon: '📅', title: 'Booking Request', desc: 'Customer initiates booking via chat or web form', tools: ['Website', 'Chat'], benefit: 'Frictionless booking UX', color: 'var(--accent)' },
      { id: 'ai-check', icon: '🧠', title: 'AI Availability', desc: 'Checks real-time calendar and suggests best slots', tools: ['Google Cal API', 'AI'], benefit: 'Instant slot suggestion', color: 'var(--accent-muted)' },
      { id: 'cal', icon: '📆', title: 'Calendar Block', desc: 'Automatically blocks the confirmed time slot', tools: ['Calendly', 'Google Cal'], benefit: 'No double bookings', color: 'var(--accent-orange)' },
      { id: 'confirm', icon: '✅', title: 'Confirmation', desc: 'Instant confirmation sent via email and SMS', tools: ['Twilio', 'Resend'], benefit: '99% show-up rate', color: 'var(--accent)' },
      { id: 'remind', icon: '⏰', title: 'Reminders', desc: 'Automated 24h and 1h reminders to reduce no-shows', tools: ['n8n', 'Twilio'], benefit: '60% fewer no-shows', color: 'var(--accent-muted)' },
      { id: 'followup', icon: '📝', title: 'Post-Meeting', desc: 'Auto follow-up email with notes and next steps', tools: ['Gemini', 'Gmail'], benefit: 'Professional impression', color: 'var(--accent-orange)' },
      { id: 'report', icon: '📊', title: 'Booking Analytics', desc: 'Revenue attribution and conversion tracking', tools: ['Analytics DB', 'Dashboard'], benefit: 'Full pipeline visibility', color: 'var(--accent)' },
    ],
  },
  restaurant: {
    title: 'Autonomous Restaurant Ordering',
    description: 'Voice-enabled AI ordering system integrated with your POS.',
    nodes: [
      { id: 'order', icon: '🍽️', title: 'Order Received', desc: 'Customer orders via tablet, QR, or voice AI', tools: ['Tablet App', 'Voice AI'], benefit: 'Zero wait for ordering', color: 'var(--accent)' },
      { id: 'parse', icon: '🧠', title: 'AI Order Parse', desc: 'Understand special requests, allergies, modifications', tools: ['Whisper', 'Gemini'], benefit: '100% order accuracy', color: 'var(--accent-muted)' },
      { id: 'kitchen', icon: '👨‍🍳', title: 'Kitchen Display', desc: 'Instantly appears on kitchen display with priority queue', tools: ['KDS System', 'WebSocket'], benefit: 'Faster kitchen throughput', color: 'var(--accent-orange)' },
      { id: 'inventory', icon: '📦', title: 'Inventory Update', desc: 'Real-time deduction from inventory management system', tools: ['Inventory API', 'n8n'], benefit: 'Never run out of stock', color: 'var(--accent)' },
      { id: 'payment', icon: '💳', title: 'Payment Process', desc: 'Seamless payment via Stripe, Apple Pay, or tab', tools: ['Stripe', 'Apple Pay'], benefit: 'Frictionless checkout', color: 'var(--accent-muted)' },
      { id: 'loyalty', icon: '⭐', title: 'Loyalty Points', desc: 'Auto-update loyalty program and send rewards', tools: ['Loyalty API', 'n8n'], benefit: '30% repeat customers', color: 'var(--accent-orange)' },
      { id: 'analyticsR', icon: '📊', title: 'Sales Analytics', desc: 'Real-time revenue, popular items, peak hours', tools: ['Analytics', 'Dashboard'], benefit: 'Data-driven menu decisions', color: 'var(--accent)' },
    ],
  },
  content: {
    title: 'Multi-Platform Content Engine',
    description: 'AI-powered content creation and distribution pipeline.',
    nodes: [
      { id: 'brief', icon: '💡', title: 'Content Brief', desc: 'Marketing team submits topic, tone, and target audience', tools: ['Notion', 'Form'], benefit: 'Structured content input', color: 'var(--accent)' },
      { id: 'brief-brief', icon: '🔍', title: 'AI Research', desc: 'Agent scrapes web, analyzes trends and competitors', tools: ['Perplexity API', 'AI'], benefit: 'Always data-backed content', color: 'var(--accent-muted)' },
      { id: 'generate', icon: '✍️', title: 'AI Drafting', desc: 'Gemini drafts article, social posts, and email', tools: ['Gemini', 'Claude'], benefit: '10x content velocity', color: 'var(--accent-orange)' },
      { id: 'review', icon: '👁️', title: 'Human Review', desc: 'Draft sent to team for light editing and approval', tools: ['Notion', 'Slack'], benefit: 'Quality + speed balance', color: 'var(--accent)' },
      { id: 'publish', icon: '🚀', title: 'Auto-Publish', desc: 'Approved content published across all platforms', tools: ['Make.com', 'WordPress'], benefit: 'Consistent publishing schedule', color: 'var(--accent-muted)' },
      { id: 'distribute', icon: '📡', title: 'Distribution', desc: 'Email newsletter, social media, RSS all triggered', tools: ['Resend', 'IFTTT'], benefit: 'Maximum content reach', color: 'var(--accent-orange)' },
      { id: 'perf', icon: '📈', title: 'Performance', desc: 'Track engagement, clicks, and content ROI', tools: ['GA4', 'Custom DB'], benefit: 'Optimize what works', color: 'var(--accent)' },
    ],
  },
}

export function WorkflowSection() {
  const [activeWorkflow, setActiveWorkflow] = useState('lead-gen')
  const [expandedNode, setExpandedNode] = useState(null)

  const wf = workflows[activeWorkflow]

  return (
    <section id="how-it-works" className="section-padding bg-transparent border-t border-zinc-200 dark:border-white/5">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <div className="section-label mx-auto w-fit">Live Demo</div>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold tracking-tight text-brand-primary">
            How AI Automation <span className="electric-gradient-text">Works</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto">
            Visualize the intelligence behind your business growth. Click a workflow to see how we orchestrate complex tasks into seamless autonomous journeys.
          </p>
        </motion.div>

        {/* Workflow Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {Object.keys(workflows).map((key) => (
            <button
              key={key}
              id={`workflow-tab-${key}`}
              onClick={() => { setActiveWorkflow(key); setExpandedNode(null) }}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 border ${
                activeWorkflow === key
                  ? 'electric-gradient text-white border-transparent shadow-[0_4px_16px_rgba(110,231,183,0.35)] font-bold'
                  : 'glass-effect text-zinc-400 border-zinc-200 dark:border-white/10 hover:border-zinc-500 hover:text-brand-primary bg-transparent'
              }`}
            >
              {workflows[key].title.split(' ').slice(0, 2).join(' ')}
            </button>
          ))}
        </div>

        {/* Active workflow label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWorkflow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <div className="glass-effect rounded-2xl p-5 border-l-4 border-[var(--accent)] flex items-start gap-4 border border-zinc-200 dark:border-white/10 bg-transparent">
              <div className="w-10 h-10 electric-gradient rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap size={18} className="text-black fill-black" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] mb-1">Active Flow</div>
                <div className="font-bold text-brand-primary text-lg">{wf.title}</div>
                <div className="text-zinc-300 text-sm mt-1">{wf.description}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Workflow Nodes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWorkflow + '-nodes'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4"
          >
            {wf.nodes.map((node, i) => (
              <div key={node.id} className="relative">
                {/* Connector arrow (desktop) */}
                {i < wf.nodes.length - 1 && (
                  <div className="hidden xl:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-4">
                    <ArrowRight size={14} className="text-zinc-750" />
                  </div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  {/* Node Card */}
                  <button
                    id={`workflow-node-${node.id}`}
                    onClick={() => setExpandedNode(expandedNode === node.id ? null : node.id)}
                    className={`w-full text-left glass-effect rounded-xl p-4 space-y-2 transition-all duration-200 group border border-zinc-200 dark:border-white/10 bg-transparent ${
                      expandedNode === node.id
                        ? 'border-[var(--accent)] shadow-[0_0_0_2px_rgba(5,150,105,0.1),0_8px_24px_rgba(5,150,105,0.08)] dark:shadow-[0_0_0_2px_rgba(110,231,183,0.2),0_8px_24px_rgba(110,231,183,0.12)] -translate-y-1'
                        : 'hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-white/20'
                    }`}
                    aria-expanded={expandedNode === node.id}
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-base transition-transform duration-200 group-hover:scale-110"
                        style={{ background: `${node.color}15`, border: `1px solid ${node.color}30` }}
                      >
                        {node.icon}
                      </div>
                      <ChevronDown
                        size={14}
                        className={`text-zinc-500 transition-transform duration-200 ${expandedNode === node.id ? 'rotate-180' : ''}`}
                      />
                    </div>
                    <h4 className="font-bold text-brand-primary text-sm">{node.title}</h4>
                    <p className="text-xs text-zinc-300 leading-relaxed">{node.desc}</p>
                  </button>

                  {/* Expanded detail panel */}
                  <AnimatePresence>
                    {expandedNode === node.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden mt-2"
                      >
                        <div
                          className="rounded-xl p-4 space-y-3 border border-zinc-200 dark:border-white/10"
                          style={{ background: `${node.color}08`, borderColor: `${node.color}25` }}
                        >
                          <div>
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: node.color }}>
                              Tools Used
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {node.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-zinc-950 font-bold"
                                  style={{ background: node.color }}
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: node.color }}>
                              Business Benefit
                            </div>
                            <div className="text-xs font-semibold text-brand-primary">✓ {node.benefit}</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary inline-flex items-center gap-2"
          >
            Get This Custom Workflow Built <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
