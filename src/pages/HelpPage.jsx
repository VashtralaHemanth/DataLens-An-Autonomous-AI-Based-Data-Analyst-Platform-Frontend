import React, { useState } from 'react'
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, MessageCircle, ExternalLink, Zap, Database, BarChart3, Brain, Mail } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import toast from 'react-hot-toast'

const faqs = [
  { q: 'What file formats can I upload?',
    a: 'DataLens supports CSV, Excel (.xlsx, .xls), and JSON files up to 100MB each.' },
  { q: 'How long does AI analysis take?',
    a: 'Most datasets under 50MB are analyzed in under 30 seconds. Larger files may take 1-2 minutes depending on complexity.' },
  { q: 'What does the AI analysis include?',
    a: 'Analysis includes data profiling, distribution charts, correlation analysis, missing value detection, and AI-generated natural language insights.' },
  { q: 'Can I re-run analysis on a dataset?',
    a: 'Yes! On any dataset analysis page, click "Re-run Analysis" to generate fresh insights from the latest data.' },
  { q: 'Is my data secure?',
    a: 'All uploads are encrypted in transit. Your data is stored securely and never shared with third parties.' },
  { q: 'How do I delete a dataset?',
    a: 'Click the trash icon on any dataset card and confirm in the dialog. This permanently removes the dataset and all associated analysis.' },
]

const docLinks = [
  { icon: Database,  title: 'Data Upload Guide',     desc: 'Supported formats, size limits, and best practices',     href: '#' },
  { icon: BarChart3, title: 'Understanding Analysis', desc: 'How AI analysis works and what each metric means',       href: '#' },
  { icon: Brain,     title: 'AI Insights Explained',  desc: 'How AI-generated insights are created and used',         href: '#' },
  { icon: Zap,       title: 'API Documentation',      desc: 'Integrate DataLens with your own applications',         href: '#' },
]

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-surface-border rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/3 transition-colors">
        <span className="font-medium text-white text-sm pr-4">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-brand-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-slate-400 leading-relaxed border-t border-surface-border/50 pt-3 animate-slide-up">
          {a}
        </div>
      )}
    </div>
  )
}

const HelpPage = () => {
  const [contactMsg, setContactMsg] = useState('')

  const handleContact = (e) => {
    e.preventDefault()
    if (!contactMsg.trim()) { toast.error('Please enter a message.'); return }
    toast.success('Message sent! We\'ll respond within 24 hours.')
    setContactMsg('')
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-8 max-w-4xl animate-fade-in">
        <div>
          <h1 className="text-2xl font-display font-bold text-white flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-brand-400" /> Help & Documentation
          </h1>
          <p className="text-slate-400 text-sm mt-1">Everything you need to get the most out of DataLens.</p>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-brand-400" /> Frequently Asked Questions
          </h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => <FAQItem key={i} {...faq} />)}
          </div>
        </div>

        {/* Docs */}
        <div>
          <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-400" /> Documentation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {docLinks.map(({ icon: Icon, title, desc, href }) => (
              <a
                key={title}
                href={href}
                className="glass-card-hover p-5 flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-600/15 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:bg-brand-600/25 transition-colors">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-white text-sm">{title}</h3>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-brand-400 transition-colors" />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="glass-card p-6">
          <h2 className="font-display font-semibold text-white mb-1 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-brand-400" /> Contact Support
          </h2>
          <p className="text-slate-500 text-sm mb-5">Can't find what you're looking for? Our team typically responds within 24 hours.</p>
          <form onSubmit={handleContact} className="space-y-4">
            <textarea
              value={contactMsg}
              onChange={e => setContactMsg(e.target.value)}
              rows={4}
              placeholder="Describe your issue or question in detail..."
              className="input-field resize-none"
            />
            <div className="flex items-center gap-4">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <Mail className="w-4 h-4" /> Send Message
              </button>
              <p className="text-xs text-slate-600">Average response time: 4-8 hours</p>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default HelpPage