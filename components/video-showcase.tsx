'use client'

import { useState } from 'react'
import { listOneVideos, listTwoVideos, categories, type Category } from '@/lib/videos'
import { CustomVideoPlayer } from '@/components/custom-video-player'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

type Filter = 'All' | Category

const filters: Filter[] = ['All', ...categories]

const INITIAL_VISIBLE = 4

function VideoGrid({ videos, isSecond }: { videos: typeof listOneVideos; isSecond?: boolean }) {
  const gridClass = isSecond
    ? 'grid grid-cols-1 items-start gap-x-6 gap-y-6 md:grid-cols-4 md:grid-rows-1'
    : 'grid grid-cols-1 items-start gap-x-6 gap-y-12 md:grid-cols-2'

  return (
    <div className={gridClass}>
      {videos.map((video) => (
        <div key={video.id} className="group block w-full text-left">
          <div className={cn('relative mb-4 overflow-hidden rounded-2xl bg-card [filter:drop-shadow(0_0_18px_rgba(220,38,38,0.55))]', video.portrait ? 'aspect-[9/16]' : 'aspect-video')}>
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
                'font-medium text-foreground',
                isSecond ? 'text-lg md:text-xl' : 'text-2xl md:text-3xl',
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
  const [active, setActive] = useState<Filter>('All')
  const [showAll, setShowAll] = useState(false)

  const filtered =
    active === 'All'
      ? listTwoVideos
      : listTwoVideos.filter((video) => video.category === active)

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const hasMore = filtered.length > INITIAL_VISIBLE

  return (
    <section
      id="portfolio"
      className="border-t border-white/10 py-24 md:py-32"
    >
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
        <div className="mb-14">
          <p className="mb-4 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Portfolio
          </p>
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-foreground md:text-5xl lg:text-6xl">
            Recent work.
          </h2>
        </div>

        <div className="mb-6">
          <VideoGrid videos={listOneVideos} />
        </div>

        <div className="mb-6 mt-42">
          <h1 className="mb-6 font-display text-7xl font-normal tracking-[-0.02em] text-foreground md:text-7xl lg:text-7xl">
            Other niches
          </h1>

        <div className="mb-6 mt-12">
          <div className="mb-6 flex flex-wrap gap-3">
            {filters.map((filter) => {
              const isActive = active === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActive(filter)
                    setShowAll(false)
                  }}
                  className={cn(
                    'rounded-full border px-5 py-2 font-display text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-white/20 bg-transparent text-muted-foreground hover:border-foreground hover:text-foreground',
                  )}
                >
                  {filter}
                </button>
              )
            })}
          </div>
          <VideoGrid videos={visible} isSecond />
        </div>

        {hasMore && !showAll && (
          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="rounded-full border border-white/30 bg-transparent px-8 py-3 font-display text-xs font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground hover:bg-white/10"
            >
              Show more
            </button>
          </div>
          
        )}
        
        </div>
      </Reveal>
    </section>
  )
}
