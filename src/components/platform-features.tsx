'use client'

import { motion } from 'framer-motion'
import {
  LayoutGrid,
  CreditCard,
  Users,
  Briefcase,
  BarChart3,
  Globe,
  Sparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface PlatformFeature {
  icon: LucideIcon
  title: string
  highlights: string[]
  color: string
}

const platformFeatures: PlatformFeature[] = [
  {
    icon: LayoutGrid,
    title: 'Interactive Floor Plans & Integrations',
    highlights: [
      'Live seat maps and zone management',
      'Real-time occupancy visibility',
      'Third-party tool integrations',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: CreditCard,
    title: 'Automated Billing, Your Gateway',
    highlights: [
      'Recurring invoices and subscriptions',
      'Fully owned payment gateway',
      'Automated payment collection',
    ],
    color: 'from-[#d4a012] to-[#f5a623]',
  },
  {
    icon: Users,
    title: 'Community Hub',
    highlights: [
      'Member profiles and directory',
      'Feed, chats, and messaging',
      'Perks and member discounts',
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Briefcase,
    title: 'Coworking CRM',
    highlights: [
      'Day passes and custom plans',
      'Full member lifecycle tracking',
      'Lead and inquiry management',
    ],
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    highlights: [
      'Revenue and occupancy insights',
      'Booking pattern analysis',
      'On-site visibility dashboards',
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: 'White-Label Portals',
    highlights: [
      'Custom domains for member portals',
      'Branded member experience',
      'White-label mobile app add-on',
    ],
    color: 'from-teal-500 to-cyan-500',
  },
]

export function PlatformFeatures() {
  return (
    <section id="platform" className="relative py-20 md:py-32 bg-slate-50 dark:bg-[#1e3a5f]/30 border-y border-slate-200/60 dark:border-slate-800/60 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-5">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#f5a623]/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#d4a012]/20 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5a623]/15 dark:bg-[#f5a623]/15 text-[#d4a012] dark:text-[#f5a623] text-xs font-bold uppercase tracking-wider mb-5">
            <Sparkles className="h-3 w-3" />
            The coWORX Platform
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#1e3a5f] dark:text-white mb-4">
            Everything Operators Need to Run a{' '}
            <span className="text-[#f5a623]">Modern Coworking Space</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Operational at Virar,India space
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {platformFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="group p-6 md:p-8 rounded-3xl bg-white/80 dark:bg-[#0d2137]/80 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 hover:bg-white dark:hover:bg-[#0d2137] transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="flex justify-start mb-5">
                <div
                  className={`h-12 w-12 md:h-14 md:w-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                >
                  <feature.icon className="h-6 w-6 md:h-7 md:w-7 text-white" />
                </div>
              </div>
              <h3 className="font-extrabold text-lg md:text-xl text-[#1e3a5f] dark:text-white leading-tight mb-3">
                {feature.title}
              </h3>
              <ul className="space-y-2">
                {feature.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#f5a623] flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
