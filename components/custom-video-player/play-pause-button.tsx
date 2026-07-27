'use client'

import { Play, Pause } from 'lucide-react'
import { cn } from '@/lib/utils'

type PlayPauseButtonProps = {
  isPlaying: boolean
  onToggle: (e?: React.MouseEvent<HTMLButtonElement>) => void
  variant?: 'center' | 'control'
  className?: string
}

export function PlayPauseButton({
  isPlaying,
  onToggle,
  variant = 'control',
  className,
}: PlayPauseButtonProps) {
  const isCenter = variant === 'center'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause' : 'Play'}
      className={cn(
        'flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        isCenter
          ? 'h-16 w-16 bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-sm hover:scale-110 hover:bg-primary'
          : 'h-8 w-8 text-foreground hover:text-primary',
        className,
      )}
    >
      {isPlaying ? (
        <Pause className={cn('fill-current', isCenter ? 'h-7 w-7' : 'h-5 w-5')} />
      ) : (
        <Play className={cn('fill-current', isCenter ? 'h-7 w-7 pl-1' : 'h-5 w-5 pl-0.5')} />
      )}
    </button>
  )
}
