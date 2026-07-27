'use client'

import { useCallback, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

import { FullscreenButton } from './custom-video-player/fullscreen-button'
import { PlayPauseButton } from './custom-video-player/play-pause-button'
import { PlaybackSpeed } from './custom-video-player/playback-speed'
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
    isFullscreen,
    playbackRate,
    buffered,
    isLoading,
    isControlsVisible,
    showCenterPlay,
  } = state

  const {
    togglePlay,
    skip,
    setVolume,
    toggleMute,
    changeVolume,
    toggleFullscreen,
    cyclePlaybackRate,
    seek,
    showControls,
    hideControls,
  } = actions

  const handleContainerClick = useCallback(
    (e: React.MouseEvent) => {
      // Prevent triggering play when clicking controls
      if ((e.target as HTMLElement).closest('[data-slot="controls"]')) return
      togglePlay()
    },
    [togglePlay],
  )

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('[data-slot="controls"]')) return
      void toggleFullscreen()
    },
    [toggleFullscreen],
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const active = document.activeElement
      const isInside = containerRef.current?.contains(active) ?? false
      if (!isInside && !isHovered) return

      // Ignore if user is typing in an input
      if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) return

      switch (e.key) {
        case ' ':
        case 'k':
        case 'K':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowLeft':
          e.preventDefault()
          skip(-5)
          break
        case 'ArrowRight':
          e.preventDefault()
          skip(5)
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
        case 'f':
        case 'F':
          e.preventDefault()
          void toggleFullscreen()
          break
        case 'Escape':
          if (isFullscreen) {
            e.preventDefault()
            void toggleFullscreen()
          }
          break
      }
    },
    [togglePlay, skip, changeVolume, toggleMute, toggleFullscreen, isFullscreen, isHovered, containerRef],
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
      aria-label={title ? `Video player: ${title}` : 'Video player'}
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
      onDoubleClick={handleDoubleClick}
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

      {/* Bottom gradient + controls */}
      <div
        data-slot="controls"
        className={cn(
          'absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end transition-opacity duration-300',
          'bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-16 sm:px-5 sm:pb-4',
          isControlsVisible || !isPlaying ? 'opacity-100' : 'opacity-0',
          'pointer-events-auto',
        )}
      >
        <div className="mb-3">
          <ProgressBar
            currentTime={currentTime}
            duration={duration}
            buffered={buffered}
            onSeek={seek}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            <PlayPauseButton isPlaying={isPlaying} onToggle={togglePlay} />

            <div className="ml-2 flex items-center gap-1.5 text-xs font-medium tabular-nums text-foreground/90 sm:text-sm">
              <span>{formatTime(currentTime)}</span>
              <span className="text-foreground/40">/</span>
              <span className="text-foreground/60">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <VolumeControl
              volume={volume}
              isMuted={isMuted}
              onToggleMute={toggleMute}
              onVolumeChange={setVolume}
            />

            {!previewMode && (
              <PlaybackSpeed speed={playbackRate} onCycle={cyclePlaybackRate} />
            )}

            <FullscreenButton isFullscreen={isFullscreen} onToggle={toggleFullscreen} />
          </div>
        </div>
      </div>
    </div>
  )
}
