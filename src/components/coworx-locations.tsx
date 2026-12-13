'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COWORX_LOCATIONS } from '@/lib/locations'

interface CoworxLocationsProps {
  variant?: 'overview' | 'detailed'
}

export function CoworxLocations({ variant = 'overview' }: CoworxLocationsProps) {
  if (variant === 'detailed') {
    return (
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {COWORX_LOCATIONS.map((location, i) => (
          <motion.article
            key={location.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="rounded-3xl overflow-hidden border border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-[#1e3a5f]/50 shadow-lg"
          >
            {location.mapEmbedUrl && (
              <div className="h-56 md:h-64">
                <iframe
                  src={location.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`coWORX ${location.title} map`}
                />
              </div>
            )}
            <div className="p-6 md:p-8 space-y-4">
              <h3 className="text-2xl font-extrabold text-[#1e3a5f] dark:text-white">
                {location.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {location.description}
              </p>
              <div className="space-y-3 pt-2">
                {location.address ? (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#f5a623] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600 dark:text-slate-400">{location.address}</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#f5a623] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {location.city}, {location.country}
                    </p>
                  </div>
                )}
                {location.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#f5a623] flex-shrink-0" />
                    <p className="text-sm text-slate-600 dark:text-slate-400">{location.phone}</p>
                  </div>
                )}
                {location.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#f5a623] flex-shrink-0" />
                    <p className="text-sm text-slate-600 dark:text-slate-400">{location.email}</p>
                  </div>
                )}
                {location.hours?.map((hour) => (
                  <div key={hour} className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[#f5a623] flex-shrink-0" />
                    <p className="text-sm text-slate-600 dark:text-slate-400">{hour}</p>
                  </div>
                ))}
              </div>
              <Button
                asChild
                className="w-full sm:w-auto bg-[#f5a623] hover:bg-[#d4a012] text-white rounded-full mt-2"
              >
                <a href={location.joinUrl} target="_blank" rel="noopener noreferrer">
                  {location.joinLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.article>
        ))}
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {COWORX_LOCATIONS.map((location, i) => (
        <motion.article
          key={location.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group relative rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-[#0d2137] transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:border-[#f5a623]/40"
        >
          {location.id === 'virar' && (
            <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          )}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#f5a623] to-[#d4a012] flex items-center justify-center flex-shrink-0 shadow-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl md:text-2xl font-extrabold text-[#1e3a5f] dark:text-white leading-tight">
                  {location.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {location.description}
                </p>
                {location.address && (
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">{location.address}</p>
                )}
              </div>
            </div>
            <Button
              asChild
              className="w-full bg-[#f5a623] hover:bg-[#d4a012] text-white rounded-full"
            >
              <a href={location.joinUrl} target="_blank" rel="noopener noreferrer">
                {location.joinLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export function LocationPills() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
      {COWORX_LOCATIONS.map((location) => (
        <Link
          key={location.id}
          href={location.joinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/20 hover:border-[#f5a623]/50 transition-all"
        >
          <MapPin className="h-3.5 w-3.5 text-[#f5a623]" />
          {location.title}
          {location.id === 'virar' && (
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          )}
        </Link>
      ))}
    </div>
  )
}
