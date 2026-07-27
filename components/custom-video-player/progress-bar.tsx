'use client'

import { useCallback, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

import { formatTime } from './utils'

type ProgressBarProps = {
  currentTime: number
  duration: number
  buffered: number
  onSeek: (time: number) => void
  className?: string
}

export function ProgressBar({
  currentTime,
  duration,
  buffered,
  onSeek,
  className,
}: ProgressBarProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [hoverTime, setHoverTime] = useState<number | null>(null)
  const [hoverPosition, setHoverPosition] = useState(0)

  const safeDuration = duration > 0 ? duration : 0
  const progress = safeDuration > 0 ? currentTime / safeDuration : 0
  const bufferProgress = safeDuration > 0 ? buffered : 0

  const calculateTimeFromEvent = useCallback(
    (clientX: number) => {
      const track = trackRef.current
      if (!track) return 0
      const rect = track.getBoundingClientRect()
      const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      return percentage * safeDuration
    },
    [safeDuration],
  )

  const handleSeek = useCallback(
    (clientX: number) => {
      onSeek(calculateTimeFromEvent(clientX))
    },
    [calculateTimeFromEvent, onSeek],
  )

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
    handleSeek(e.clientX)
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true)
    handleSeek(e.touches[0].clientX)
  }

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const percentage = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
      setHoverTime(percentage * safeDuration)
      setHoverPosition(percentage * 100)

      if (isDragging) {
        handleSeek(e.clientX)
      }
    },
    [isDragging, handleSeek, safeDuration],
  )

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (isDragging) {
        handleSeek(e.touches[0].clientX)
      }
    },
    [isDragging, handleSeek],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHoverTime(null)
    setIsDragging(false)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    handleSeek(e.clientX)
  }

  return (
    <div
      className={cn(
        'group relative flex flex-col justify-center',
        isDragging && 'cursor-grabbing',
        className,
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      <div
        ref={trackRef}
        role="slider"
        aria-label="Video progress"
        aria-valuemin={0}
        aria-valuemax={Math.round(safeDuration)}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(safeDuration)}`}
        tabIndex={0}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
        className={cn(
          'relative h-1.5 w-full cursor-pointer rounded-full bg-foreground/15 transition-[height] duration-200 hover:h-2.5',
          isDragging && 'h-2.5',
        )}
      >
        {/* Buffer bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-foreground/10"
          style={{ width: `${bufferProgress * 100}%` }}
        />

        {/* Progress fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary"
          style={{ width: `${progress * 100}%` }}
        />

        {/* Knob */}
        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 rounded-full bg-primary-foreground shadow transition-transform duration-200',
            'h-3 w-3 opacity-0 group-hover:opacity-100 group-focus:opacity-100',
            isDragging && 'opacity-100 scale-110',
          )}
          style={{ left: `${progress * 100}%`, transform: 'translate(-50%, -50%)' }}
        />
      </div>

      {/* Hover time tooltip */}
      {hoverTime !== null && !isDragging && (
        <div
          className="pointer-events-none absolute -top-8 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground shadow backdrop-blur-sm"
          style={{ left: `${hoverPosition}%`, transform: 'translateX(-50%)' }}
        >
          {formatTime(hoverTime)}
        </div>
      )}
    </div>
  )
}
