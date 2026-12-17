'use client'

import { useCallback, useEffect, useState } from 'react'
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

function YouTubeEmbed({
  src,
  title,
  poster,
}: {
  src: string
  title?: string
  poster?: string
}) {
  const embedUrl = new URL(src)
  const videoId = embedUrl.pathname.split('/').filter(Boolean).pop()
  const youtubeUrl = new URL('https://www.youtube.com/watch')
  if (videoId) youtubeUrl.searchParams.set('v', videoId)
  const thumbnail =
    poster ??
    (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : undefined)

  return (
    <div className="absolute inset-0">
      <iframe
        width={1280}
        height={720}
        src={src}
        title={title ? `YouTube: ${title}` : 'Vídeo do YouTube'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 hidden h-full w-full border-0 sm:block"
      />
      <a
        href={youtubeUrl.toString()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Assistir ${title ?? 'vídeo'} no YouTube em nova aba`}
        className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden bg-black sm:hidden"
      >
        {thumbnail && (
          <img
            src={thumbnail}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span
          aria-hidden="true"
          className="relative flex h-16 w-24 items-center justify-center rounded-xl bg-[#f00] text-white transition-colors hover:bg-[#cc0000] active:bg-[#b30000]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-8 w-8 fill-current"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </a>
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
        <YouTubeEmbed src={youtubeEmbedSrc} title={title} poster={poster} />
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
