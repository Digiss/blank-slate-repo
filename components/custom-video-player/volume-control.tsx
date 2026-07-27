'use client'

import { Volume2, Volume1, VolumeX } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type VolumeControlProps = {
  volume: number
  isMuted: boolean
  onToggleMute: () => void
  onVolumeChange: (volume: number) => void
  className?: string
}

export function VolumeControl({
  volume,
  isMuted,
  onToggleMute,
  onVolumeChange,
  className,
}: VolumeControlProps) {
  const [isHovering, setIsHovering] = useState(false)
  const effectiveVolume = isMuted ? 0 : volume

  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2

  return (
    <div
      className={cn(
        'group/volume relative flex items-center gap-2',
        className,
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
        className="flex h-8 w-8 items-center justify-center text-foreground transition-colors hover:text-primary"
      >
        <VolumeIcon className="h-5 w-5" />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          'w-0 opacity-0',
          isHovering && 'w-20 opacity-100',
          'max-[480px]:w-20 max-[480px]:opacity-100',
        )}
      >
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={effectiveVolume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Volume"
          className={cn(
            'h-1 w-full cursor-pointer appearance-none rounded-full bg-foreground/15',
            '[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-foreground/15',
            '[&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-foreground',
            '[&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-foreground/15',
            '[&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary-foreground',
          )}
        />
      </div>
    </div>
  )
}
