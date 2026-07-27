'use client'

import { Maximize, Minimize } from 'lucide-react'
import { cn } from '@/lib/utils'

type FullscreenButtonProps = {
  isFullscreen: boolean
  onToggle: () => void
  className?: string
}

export function FullscreenButton({ isFullscreen, onToggle, className }: FullscreenButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      className={cn(
        'flex h-8 w-8 items-center justify-center text-foreground transition-colors hover:text-primary',
        className,
      )}
    >
      {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
    </button>
  )
}
