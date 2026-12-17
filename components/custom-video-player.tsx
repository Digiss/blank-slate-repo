'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

import { PlayPauseButton } from './custom-video-player/play-pause-button'
import { useVideoPlayer } from './custom-video-player/use-video-player'
import { VolumeControl } from './custom-video-player/volume-control'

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

const MOCK_YOUTUBE_URL = 'https://www.youtube.com/embed/eKs5x77twE0?si=XGPseK-FfxlXWv97'

function YouTubeEmbed({ src, title }: { src: string; title?: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isReady, setIsReady] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const embedUrl = new URL(src)
  embedUrl.searchParams.set('enablejsapi', '1')

  const handlePlay = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
      embedUrl.origin,
    )
    setHasStarted(true)
  }

  return (
    <div className="absolute inset-0 grid place-items-center">
      <iframe
        ref={iframeRef}
        width={1280}
        height={720}
        src={embedUrl.toString()}
        title={title ? `YouTube: ${title}` : 'Vídeo do YouTube'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={() => setIsReady(true)}
        className="h-[190%] w-[190%] border-0 sm:h-full sm:w-full"
      />
      {isReady && !hasStarted && (
        <button
          type="button"
          aria-label="Assistir vídeo"
          title="Assistir vídeo"
          onClick={handlePlay}
          className="absolute left-1/2 top-1/2 z-10 flex h-16 w-24 -translate-x-1/2 -translate-y-1/2 scale-[1.4] items-center justify-center rounded-xl bg-[#f00] text-white transition-colors hover:bg-[#cc0000] active:bg-[#b30000] sm:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-current"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}
    </div>
  )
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
  const [hasEverPlayed, setHasEverPlayed] = useState(false)
  const isDirectYoutubeEmbed = src.startsWith('https://www.youtube.com/embed/')
  const shouldUseYoutubeEmbed =
    isDirectYoutubeEmbed || src.split('/').pop() === 'video2.mp4'
  const youtubeEmbedSrc = isDirectYoutubeEmbed ? src : MOCK_YOUTUBE_URL
  const { videoRef, containerRef, state, actions } = useVideoPlayer(
    muted,
    loop,
    autoPlay,
    previewMode,
  )

  const {
    isPlaying,
    volume,
    isMuted,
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
    if (isPlaying && !hasEverPlayed) setHasEverPlayed(true)
  }, [isPlaying, hasEverPlayed])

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
      {shouldUseYoutubeEmbed ? (
        <YouTubeEmbed src={youtubeEmbedSrc} title={title} />
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="metadata"
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Loading spinner */}
      {!shouldUseYoutubeEmbed && isLoading && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-background/30">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      )}

      {/* Center play button */}
      {!shouldUseYoutubeEmbed && (showCenterPlay || (!isPlaying && isHovered)) && (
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
      {!shouldUseYoutubeEmbed && <div
        data-slot="controls"
        className={cn(
          'absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-3 transition-opacity duration-300 sm:inset-x-4 sm:bottom-4',
          'rounded-xl border border-white/10 bg-black/30 px-4 py-3 shadow-lg backdrop-blur-md supports-[backdrop-filter]:bg-black/25',
          hasEverPlayed && (isControlsVisible || !isPlaying) ? 'opacity-100' : 'opacity-0',
          'pointer-events-auto',
        )}
      >
        <PlayPauseButton isPlaying={isPlaying} onToggle={togglePlay} />

        <VolumeControl
          volume={volume}
          isMuted={isMuted}
          onToggleMute={toggleMute}
          onVolumeChange={setVolume}
        />
      </div>}
    </div>
  )
}
