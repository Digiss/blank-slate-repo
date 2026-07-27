"use client"

import { useEffect, useState } from 'react'
import { Montserrat } from 'next/font/google'
import styles from './site-header.module.css'
import { cn } from '@/lib/utils'

type Section = 'home' | 'portfolio' | 'servicos' | 'contato'

const sections: { id: Section; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'servicos', label: 'Services' },
  { id: 'contato', label: 'Contact' },
]

export const SECTION_SCROLL_POSITIONS: Record<Section, number> = {
  home: 0,
  portfolio: 0,
  servicos: 0,
  contato: 0,
}

const socialLinks = [
  { label: 'YouTube', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
})

export function SiteHeader() {
  const [active, setActive] = useState<Section>('home')
  const positionsRef = useState(() => ({ ...SECTION_SCROLL_POSITIONS }))[0]

  const scrollTo = (id: Section) => {
    const el = document.getElementById(id)
    if (!el) return

    const configured = positionsRef[id] ?? 0
    const top = Math.max(el.offsetTop + configured, 0)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  useEffect(() => {
    const ids: Section[] = ['home', 'portfolio', 'servicos', 'contato']

    const onScroll = () => {
      const threshold = window.innerHeight / 3
      let current: Section = 'home'
      let minDistance = Number.POSITIVE_INFINITY

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue

        const rect = el.getBoundingClientRect()
        const distance = Math.abs(rect.top - threshold)

        if (distance < minDistance) {
          minDistance = distance
          current = id
        }
      }

      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className={cn(
      `fixed inset-x-0 top-0 z-50 px-6 py-5 lg:px-20 lg:py-8 ${montserrat.variable}`,
      styles.header,
    )}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="text-left font-display text-xs font-medium uppercase tracking-[0.12em] text-foreground transition-opacity hover:opacity-60"
          aria-current={active === 'home' ? 'page' : undefined}
        >
          Digis
          <span className="block text-muted-foreground lg:ml-2 lg:inline">
            Video editing
          </span>
        </button>

        <nav className="fixed right-6 top-5 z-60 pointer-events-auto flex items-center rounded-full border border-white/10 bg-card px-1 shadow-md backdrop-blur-md md:right-auto md:left-1/2 md:top-8 md:-translate-x-1/2">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              aria-current={active === s.id ? 'page' : undefined}
              className={cn(
                'h-10 rounded-full px-4 font-display text-xs font-medium uppercase tracking-[0.12em] transition-colors',
                active === s.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {socialLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-display text-xs font-medium uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label.slice(0, 3)}
              <span className="text-[10px]">↗</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
