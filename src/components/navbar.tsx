'use client'

import Link from 'next/link'
import Image from 'next/image'
import { DarkModeToggle } from '@/components/dark-mode-toggle'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MEMBER_LOGIN_URL, MEMBER_PORTAL_URL, SPACE_PORTAL_URL } from '@/lib/urls'

const navLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'Locations', href: '#locations' },
  { label: 'Our Space', href: '#our-space' },
  { label: 'Seats', href: '#seats' },
  { label: 'Plans', href: '#plans' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/80 dark:bg-[#0d2137]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-[#0d2137]/60 transition-all duration-300">
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group shrink-0">
          <Image
            src="/images/coworx.logo.png"
            alt="coWORX Logo"
            width={600}
            height={160}
            className="h-14 sm:h-16 md:h-26 w-auto object-contain transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] dark:hover:text-[#f5a623] transition-colors rounded-lg hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 md:gap-4">
          <Button
            asChild
            variant="outline"
            className="text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] border-[#f5a623]/40 hover:text-[#f5a623] dark:hover:text-[#f5a623] hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10"
          >
            <a href={SPACE_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              <span className="hidden sm:inline">List Your Space</span>
              <span className="sm:hidden">List Space</span>
            </a>
          </Button>

          <Button
            asChild
            variant="ghost"
            className="text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] dark:hover:text-[#f5a623] hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10"
          >
            <a href={MEMBER_PORTAL_URL} target="_blank" rel="noopener noreferrer">
              Enquiry
            </a>
          </Button>

          <Button
            asChild
            variant="ghost"
            className="hidden sm:inline-flex text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] dark:hover:text-[#f5a623] hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10"
          >
            <a href={MEMBER_LOGIN_URL} target="_blank" rel="noopener noreferrer">
              Login
            </a>
          </Button>

          <DarkModeToggle />

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#edf2f7] dark:hover:bg-[#1e3a5f] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#0d2137] border-t border-[#edf2f7] dark:border-[#1e3a5f] py-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] rounded-lg hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={MEMBER_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] rounded-lg hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10 transition-colors"
          >
            Membership Enquiry
          </a>
          <a
            href={SPACE_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] rounded-lg hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10 transition-colors"
          >
            List Your Space
          </a>
          <a
            href={MEMBER_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 text-sm font-semibold text-[#2d3748] dark:text-[#edf2f7] hover:text-[#f5a623] rounded-lg hover:bg-[#f5a623]/10 dark:hover:bg-[#f5a623]/10 transition-colors"
          >
            Login
          </a>
        </div>
      )}
    </header>
  )
}
