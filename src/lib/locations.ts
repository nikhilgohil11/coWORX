import { MEMBER_PORTAL_URL } from '@/lib/urls'

export interface CoworxLocation {
  id: string
  title: string
  city: string
  country: string
  address?: string
  description: string
  joinUrl: string
  joinLabel: string
  mapEmbedUrl?: string
  phone?: string
  email?: string
  hours?: string[]
}

export const COWORX_LOCATIONS: CoworxLocation[] = [
  {
    id: 'kl',
    title: 'Kuala Lumpur, Malaysia',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    description: 'Work from coWORX in Malaysia. Sign up and access your member portal online.',
    joinUrl: MEMBER_PORTAL_URL,
    joinLabel: 'Join in Malaysia',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Kuala%20Lumpur,%20Malaysia&t=&z=12&ie=UTF8&iwloc=&output=embed',
    email: 'hello@coworx.app',
  },
  {
    id: 'virar',
    title: 'Virar, India',
    city: 'Virar West',
    country: 'India',
    description: 'Visit our coworking space in Global City, Virar, India. Book a desk, pick a plan, and start working.',
    joinUrl: MEMBER_PORTAL_URL,
    joinLabel: 'Join in Virar',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Global%20City,%20Virar,%20India&t=&z=16&ie=UTF8&iwloc=&output=embed',
    phone: '+91 92727 07827',
    email: 'gohil@coworx.app',
    hours: ['Mon–Sat: 10:00 AM – 10:00 PM', 'Sunday: By appointment'],
  },
]
