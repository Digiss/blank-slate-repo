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
                'font-medium text-foreground text-2xl md:text-3xl',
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
      className="border-t border-white/0 py-24 md:py-32"
    >
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-8">
          <div className="mb-4 xl:mb-0">
            <h2 className="font-display text-6xl font-normal tracking-[0.02em] text-foreground md:text-7xl xl:text-6xl">
              Main work
            </h2>
            <section className="mt-30" aria-live="polite">
              <h3 className="mb-4 font-display text-xl rgb(61, 61, 61) font-semibold  text-muted-foreground">
                Details
              </h3>
              <ul
                key={selectedVideo.id}
                className="list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-primary"
              >
                {selectedVideo.details?.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mb-16 min-w-0 xl:mb-0">
            <div className="relative mx-auto max-w-5xl px-8">
              <button
                type="button"
                aria-label="Vídeo anterior"
                onClick={() => selectRelativeVideo(-1)}
                disabled={isTransitioning}
                className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-50"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>

              <div className="overflow-hidden">
                <div
                  onTransitionEnd={handleTrackTransitionEnd}
                  style={{ transform: `translateX(${trackTranslateX})` }}
                  className={cn(
                    'flex w-[180%] items-center',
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
                className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground transition-colors hover:bg-white/15 disabled:pointer-events-none disabled:opacity-50"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div
              className={cn(
                'mx-auto mt-8 max-w-5xl',
                trackPhase === 'idle'
                  ? 'opacity-100 transition-opacity duration-300 ease-in-out'
                  : 'pointer-events-none opacity-0 transition-none',
              )}
            >
              <div
                className="relative aspect-video overflow-hidden rounded-2xl bg-card"
              >
                <CustomVideoPlayer
                  key={selectedVideo.id}
                  src={selectedVideo.videoSrc}
                  poster={selectedVideo.thumbnail}
                  title={selectedVideo.title}
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>

      </Reveal>
    </section>
  )
}
