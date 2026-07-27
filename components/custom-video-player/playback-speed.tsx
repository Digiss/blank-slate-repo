'use client'

import { cn } from '@/lib/utils'

import type { PlaybackSpeed } from './utils'

type PlaybackSpeedProps = {
  speed: PlaybackSpeed
  onCycle: () => void
  className?: string
}

export function PlaybackSpeed({ speed, onCycle, className }: PlaybackSpeedProps) {
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Playback speed: ${speed}x`}
      className={cn(
        'flex h-8 min-w-[3rem] items-center justify-center rounded-md px-1.5 font-display text-xs font-medium uppercase tracking-wider text-foreground transition-colors hover:bg-foreground/10 hover:text-primary',
        className,
      )}
    >
      {speed}x
    </button>
  )
}
