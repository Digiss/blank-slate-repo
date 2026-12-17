'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { listOneVideos } from '@/lib/videos'
import { CustomVideoPlayer } from '@/components/custom-video-player'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

type ShowcaseVideo = (typeof listOneVideos)[number]
type TrackPhase = 'idle' | 'sliding' | 'reset'

function ThumbnailButton({
  video,
  active,
  onClick,
  disabled,
  animateScale,
  className,
}: {
  video: ShowcaseVideo
  active: boolean
  onClick: () => void
  disabled: boolean
  animateScale: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={`Selecionar vídeo: ${video.title}`}
      aria-pressed={active}
      onClick={onClick}
      disabled={disabled}
      style={{
        transition: animateScale
          ? 'transform 500ms ease-in-out, scale 500ms ease-in-out, opacity 300ms ease-in-out, border-color 500ms ease-in-out, box-shadow 500ms ease-in-out'
          : 'none',
      }}
      className={cn(
        'flex w-full flex-col overflow-hidden rounded-xl border bg-black text-left',
        active
          ? 'z-10 scale-100 border-white opacity-100'
          : 'scale-[0.68] border-white/15 opacity-30',
        disabled && 'pointer-events-none',
        className,
      )}
    >
      {video.thumbnail ? (
        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-zinc-900">
          <img
            src={video.thumbnail}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="relative flex aspect-video w-full shrink-0 flex-col items-center justify-center gap-2 bg-gradient-to-br from-red-950 via-zinc-900 to-black p-3 text-center">
          <span className="font-display text-[9px] uppercase tracking-[0.18em] text-red-300 sm:text-xs">
            {video.category}
          </span>
        </div>
      )}
      <span className="flex min-h-10 w-full items-center bg-black px-2 py-2 text-[10px] font-medium leading-tight text-white sm:px-3 sm:text-xs">
        <span className="line-clamp-2">
          {video.title}
        </span>
      </span>
    </button>
  )
}

function VideoGrid({ videos }: { videos: typeof listOneVideos }) {
  return (
    <div className="grid grid-cols-1 items-start gap-x-6 gap-y-12 md:grid-cols-2">
      {videos.map((video) => (
        <div key={video.id} className="group block w-full text-left">
          <div className={cn('relative mb-4 overflow-hidden rounded-2xl bg-card', video.portrait ? 'aspect-[9/16]' : 'aspect-video')}>
            <CustomVideoPlayer
              src={video.videoSrc}
              poster={video.thumbnail}
              title={video.title}
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <div className="space-y-1">
            <h3
              className={cn(
                'font-medium text-foreground text-[clamp(1.25rem,3vw,1.875rem)]',
              )}
            >
              {video.title}
            </h3>
            <p className="line-clamp-2 font-sans text-sm text-muted-foreground">
              {video.creator}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="font-display text-xs uppercase tracking-widest text-primary">
                {video.category}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function VideoShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [trackIndex, setTrackIndex] = useState(0)
  const [trackPhase, setTrackPhase] = useState<TrackPhase>('idle')
  const [transitionDirection, setTransitionDirection] = useState(1)
  const selectedVideo = listOneVideos[selectedIndex]
  const thumbnailSlots = Array.from({ length: 9 }, (_, index) => index - 4).map(
    (offset) => ({
      offset,
      video:
        listOneVideos[
          (trackIndex + offset + listOneVideos.length) % listOneVideos.length
        ],
    }),
  )

  const selectRelativeVideo = (offset: number) => {
    if (trackPhase !== 'idle' || offset === 0) return
    setTransitionDirection(offset)
    setSelectedIndex(
      (index) => (index + offset + listOneVideos.length) % listOneVideos.length,
    )
    setTrackPhase('sliding')
  }

  useEffect(() => {
    if (trackPhase !== 'reset') return

    const frame = window.requestAnimationFrame(() => setTrackPhase('idle'))
    return () => window.cancelAnimationFrame(frame)
  }, [trackPhase])

  const handleTrackTransitionEnd = (
    event: React.TransitionEvent<HTMLDivElement>,
  ) => {
    if (
      trackPhase !== 'sliding' ||
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform'
    ) {
      return
    }

    setTrackIndex(
      (index) =>
        (index + transitionDirection + listOneVideos.length) %
        listOneVideos.length,
    )
    setTrackPhase('reset')
  }

  const isTransitioning = trackPhase !== 'idle'
  const activeThumbnailOffset =
    trackPhase === 'sliding'
      ? transitionDirection
      : 0
  const trackTranslateX =
    trackPhase === 'sliding'
      ? `${-((2 + transitionDirection) * 100) / 9}%`
      : '-22.222222%'

  return (
    <section
      id="portfolio"
      className="py-16 md:py-24 lg:py-32"
    >
      <Reveal className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-20">
        <div className="relative left-1/2 mx-auto min-w-0 w-[calc(100vw-1rem)] max-w-5xl -translate-x-1/2 sm:left-auto sm:w-full sm:translate-x-0">
          <h2 className="mb-6 text-center font-display text-[clamp(2rem,7vw,4.5rem)] font-normal tracking-[0.02em] text-foreground">
            Main work
          </h2>

          <div
            className={cn(
              'relative overflow-hidden rounded-2xl bg-card',
              trackPhase === 'idle'
                ? 'opacity-100 transition-opacity duration-300 ease-in-out'
                : 'pointer-events-none opacity-0 transition-none',
            )}
          >
            <div className="relative aspect-video min-h-[200px] w-full min-w-0">
              <CustomVideoPlayer
                key={selectedVideo.id}
                src={selectedVideo.videoSrc}
                poster={selectedVideo.thumbnail}
                title={selectedVideo.title}
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>

          <div className="relative mt-6 px-6 sm:mt-8 sm:px-8">
            <button
              type="button"
              aria-label="Vídeo anterior"
              onClick={() => selectRelativeVideo(-1)}
              disabled={isTransitioning}
              className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-50 sm:h-10 sm:w-10"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <div className="overflow-hidden">
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                style={{ transform: `translateX(${trackTranslateX})` }}
                className={cn(
                  'flex w-[300%] items-center md:w-[180%]',
                  trackPhase === 'reset'
                    ? 'transition-none'
                    : 'transition-transform duration-500 ease-in-out',
                )}
              >
                {thumbnailSlots.map(({ offset, video }) => (
                  <div key={offset} className="w-[11.111111%] shrink-0 px-1 sm:px-2">
                    <ThumbnailButton
                      video={video}
                      active={offset === activeThumbnailOffset}
                      onClick={() => selectRelativeVideo(offset)}
                      disabled={isTransitioning || offset < -2 || offset > 2}
                      animateScale={trackPhase !== 'reset'}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              aria-label="Próximo vídeo"
              onClick={() => selectRelativeVideo(1)}
              disabled={isTransitioning}
              className="absolute right-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-50 sm:h-10 sm:w-10"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
