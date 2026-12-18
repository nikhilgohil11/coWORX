'use client'

import { Children, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

interface HorizontalScrollProps {
  /** Section id used for navbar anchors */
  id?: string
  /** Classes for the outer <section> (background, borders) */
  className?: string
  /** Decorative background layer rendered behind the content */
  decor?: ReactNode
  /** Heading block, stays pinned above the moving cards */
  header: ReactNode
  /** Classes for each card wrapper (set a width here) */
  cardClassName?: string
  /** Optional content rendered under the cards when not pinned */
  footer?: ReactNode
  children: ReactNode
}

// Matches the sticky navbar height (h-16 on mobile, h-20 from md)
const NAVBAR_OFFSET = '5rem'

/**
 * Horizontal scroll carousel.
 * - Desktop (md+): the section pins while vertical scrolling slides the cards sideways.
 * - Mobile / reduced motion: a native swipe carousel with scroll snapping.
 */
export function HorizontalScroll(props: HorizontalScrollProps) {
  const reduceMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  if (isDesktop && !reduceMotion) return <PinnedCarousel {...props} />
  return <SwipeCarousel {...props} />
}

function SwipeCarousel({ id, className = '', decor, header, cardClassName = '', footer, children }: HorizontalScrollProps) {
  return (
    <section id={id} className={`relative py-16 md:py-24 overflow-hidden ${className}`}>
      {decor}
      <div className="relative z-10">
        <div className="container mx-auto px-4">{header}</div>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pt-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {Children.map(children, (child) => (
            <div className={`shrink-0 snap-center ${cardClassName}`}>{child}</div>
          ))}
        </div>
        {footer && <div className="container mx-auto px-4">{footer}</div>}
      </div>
    </section>
  )
}

function PinnedCarousel({ id, className = '', decor, header, cardClassName = '', footer, children }: HorizontalScrollProps) {
  const outerRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  // Horizontal distance the track has to travel; drives the section's scroll height.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const last = track.lastElementChild as HTMLElement | null
      if (!last) return
      // Travel until the last card's centre sits at the viewport centre
      // (rect difference is independent of the track's current translateX)
      const lastRect = last.getBoundingClientRect()
      const lastCenter = lastRect.left - track.getBoundingClientRect().left + lastRect.width / 2
      setDistance(Math.max(0, lastCenter - window.innerWidth / 2))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  // Reach the last card by 92% progress, then hold it centred briefly before unpinning
  const x = useTransform(smooth, [0, 0.92, 1], [0, -distance, -distance])
  const progress = useTransform(smooth, (v) => `${Math.min(1, Math.max(0, v / 0.92)) * 100}%`)

  return (
    <section
      id={id}
      ref={outerRef}
      className={`relative overflow-x-clip ${className}`}
      style={{ height: `calc(100vh - ${NAVBAR_OFFSET} + ${distance}px)` }}
    >
      <div
        className="sticky flex flex-col justify-center overflow-hidden"
        style={{ top: NAVBAR_OFFSET, height: `calc(100vh - ${NAVBAR_OFFSET})` }}
      >
        {decor}
        <div className="relative z-10">
          <div className="container mx-auto px-4">{header}</div>
          <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pt-6 pb-6 pl-[max(1rem,calc((100vw-72rem)/2))] will-change-transform">
            {Children.map(children, (child) => (
              <div className={`shrink-0 ${cardClassName}`}>{child}</div>
            ))}
          </motion.div>
          {footer && <div className="container mx-auto px-4">{footer}</div>}
          <div className="container mx-auto px-4 mt-4">
            <div className="h-1 w-full max-w-xs mx-auto rounded-full bg-slate-300/50 dark:bg-white/10 overflow-hidden">
              <motion.div className="h-full rounded-full bg-[#f5a623]" style={{ width: progress }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
