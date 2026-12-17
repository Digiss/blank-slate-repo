"use client"

import { useEffect, useState } from 'react'
import styles from './site-header.module.css'
import { cn } from '@/lib/utils'

type Section = 'home' | 'portfolio' | 'clients' | 'contato'

const sections: { id: Section; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'clients', label: 'Clients' },
  { id: 'contato', label: 'Contact' },
]

export const SECTION_SCROLL_POSITIONS: Record<Section, number> = {
  home: 0,
  portfolio: 0,
  clients: 0,
  contato: 0,
}

const socialLinks = [
  { label: 'YouTube', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function SiteHeader() {
  const [active, setActive] = useState<Section>('home')
  const positionsRef = useState(() => ({ ...SECTION_SCROLL_POSITIONS }))[0]

  const scrollTo = (id: Section) => {
    const el = document.getElementById(id)
    if (!el) return

    const configured = positionsRef[id] ?? 0
    const mobileOffset =
      (id === 'clients' || id === 'portfolio') && window.innerWidth < 640
        ? -40
        : 0
    const top = Math.max(el.offsetTop + configured + mobileOffset, 0)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  useEffect(() => {
    const ids: Section[] = ['home', 'portfolio', 'clients', 'contato']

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
      'fixed inset-x-0 top-0 z-50 bg-background/5 px-4 py-4 backdrop-blur-xl sm:px-6 sm:py-5 lg:px-20 lg:py-8',
      styles.header,
    )}>
      <div className="relative z-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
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

        <nav className="relative z-60 flex w-full items-center justify-between rounded-full pointer-events-auto sm:absolute sm:left-1/2 sm:top-1/2 sm:w-auto sm:-translate-x-1/2 sm:-translate-y-1/2 sm:justify-center sm:px-1">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollTo(s.id)}
              aria-current={active === s.id ? 'page' : undefined}
              className={cn(
                'h-9 rounded-full px-2 font-display text-[10px] font-medium uppercase tracking-[0.1em] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_3px_0_rgba(255,255,255,0.75)] sm:h-10 sm:px-4 sm:text-xs sm:tracking-[0.12em]',
                active === s.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
