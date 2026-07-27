'use client'

import { useCallback, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

import { PlayPauseButton } from './custom-video-player/play-pause-button'
import { ProgressBar } from './custom-video-player/progress-bar'
import { useVideoPlayer } from './custom-video-player/use-video-player'
import { VolumeControl } from './custom-video-player/volume-control'
import { formatTime } from './custom-video-player/utils'

type CustomVideoPlayerProps = {
  src: string
  title?: string
  poster?: string
  className?: string
  autoPlay?: boolean
  loop?: boolean
  muted?: boolean
  previewMode?: boolean
}

export function CustomVideoPlayer({
  src,
  title,
  poster,
  className,
  autoPlay = false,
  loop = false,
  muted = false,
  previewMode = false,
}: CustomVideoPlayerProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { videoRef, containerRef, state, actions } = useVideoPlayer(
    muted,
    loop,
    autoPlay,
    previewMode,
  )

  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    buffered,
    isLoading,
    isControlsVisible,
    showCenterPlay,
  } = state

  const {
    togglePlay,
    setVolume,
    toggleMute,
    changeVolume,
    showControls,
    hideControls,
  } = actions

  const handleContainerClick = useCallback(
    (e: React.MouseEvent) => {
      // Evita alternar play ao clicar nos controles
      if ((e.target as HTMLElement).closest('[data-slot="controls"]')) return
      togglePlay()
    },
    [togglePlay],
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const active = document.activeElement
      const isInside = containerRef.current?.contains(active) ?? false
      if (!isInside && !isHovered) return

      // Ignora se o usuário estiver digitando em um campo
      if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) return

      switch (e.key) {
        case ' ':
        case 'k':
        case 'K':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowUp':
          e.preventDefault()
          changeVolume(0.1)
          break
        case 'ArrowDown':
          e.preventDefault()
          changeVolume(-0.1)
          break
        case 'm':
        case 'M':
          e.preventDefault()
          toggleMute()
          break
      }
    },
    [togglePlay, changeVolume, toggleMute, isHovered, containerRef],
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="application"
      aria-label={title ? `Player de vídeo: ${title}` : 'Player de vídeo'}
      onMouseEnter={() => {
        setIsHovered(true)
        showControls()
      }}
      onMouseMove={() => {
        showControls()
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        hideControls()
      }}
      onClick={handleContainerClick}
      className={cn(
        'group relative isolate w-full overflow-hidden rounded-2xl bg-background outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        className,
      )}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Loading spinner */}
      {isLoading && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-background/30">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      )}

      {/* Center play button */}
      {(showCenterPlay || (!isPlaying && isHovered)) && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <PlayPauseButton
            isPlaying={isPlaying}
            onToggle={(e?: React.MouseEvent<HTMLButtonElement>) => {
              e?.stopPropagation()
              togglePlay()
            }}
            variant="center"
          />
        </div>
      )}

      {/* Controles glassmorphism */}
      <div
        data-slot="controls"
        className={cn(
          'absolute inset-x-3 bottom-3 z-30 flex flex-col gap-3 transition-opacity duration-300 sm:inset-x-4 sm:bottom-4',
          'rounded-xl border border-white/10 bg-black/30 px-4 py-3 shadow-lg backdrop-blur-md supports-[backdrop-filter]:bg-black/25',
          isControlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0',
          'pointer-events-auto',
        )}
      >
        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          buffered={buffered}
        />

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <PlayPauseButton isPlaying={isPlaying} onToggle={togglePlay} />

            <div className="flex items-center gap-1.5 text-xs font-medium tabular-nums text-foreground/90 sm:text-sm">
              <span>{formatTime(currentTime)}</span>
              <span className="text-foreground/40">/</span>
              <span className="text-foreground/60">{formatTime(duration)}</span>
            </div>
          </div>

          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onToggleMute={toggleMute}
            onVolumeChange={setVolume}
          />
        </div>
      </div>
    </div>
  )
}
