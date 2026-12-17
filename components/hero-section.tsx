'use client'

import { useEffect, useState } from 'react'
import { Reveal } from '@/components/reveal'

const heroOverlayOpacity = 0.55;

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[85vh] items-end overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-30 lg:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none">
        <video
          src="/videos/giros.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 z-10 bg-black"
          style={{ opacity: heroOverlayOpacity }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-20">
        <Reveal className="w-full">
          <div className="w-full items-center justify-items-center gap-8 text-center">
            <div
              className="transition-transform duration-100 ease-out lg:col-span-7 relative"
              style={{
                transform: `translateY(calc(${scrollY * 0.3}px - 50px))`,
              }}
            >
              <p className="mb-6 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Video editing for creators
              </p>

              <h1 className="font-cardo mb-16 text-[clamp(3.75rem,9vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.03em] text-foreground sm:mb-28 sm:text-[clamp(2.5rem,9vw,6.25rem)] lg:mb-40">
                <span className="block sm:inline">Videos</span>{' '}
                <span className="block sm:inline">that</span>{' '}
                <span className="hero-glow-word block text-red-500 drop-shadow-[0_0_10px_#840004] [text-shadow:0_0_5px_#ff4d4d] sm:inline">
                  hook
                </span>{' '}
                <span className="block sm:inline">the</span>{' '}
                <span className="block sm:inline">audience.</span>
              </h1>

              <div  
                aria-hidden="true"
                className="absolute left-1/2 top-full -translate-x-1/2 mt-[100px] h-208 w-[2000px] rounded-full blur-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(239,68,68,.35) 0%, rgba(239,68,68,.15) 45%, rgba(239,68,68,0) 100%)',
                }}
              />

              <div
                aria-hidden="true"
                className="absolute left-1/2 top-full -translate-x-1/2 mt-8 h-48 w-[700px] rounded-full bg-gradient-radial from-red-500/35 via-red-500/15 to-transparent blur-3xl pointer-events-none"
              />

              <div
                aria-hidden="true"
                className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-8 w-80 h-6 rounded-full bg-gradient-to-r from-red-500/0 via-red-400/20 to-transparent blur-lg pointer-events-none"
              />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}