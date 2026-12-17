'use client'

import { useEffect, useState } from 'react'
import { Reveal } from '@/components/reveal'
import type { YouTubeClient } from '@/lib/videos'

type ClientsResponse = {
  clients?: YouTubeClient[]
  error?: string
}

function ClientCard({
  client,
  decorative = false,
}: {
  client: YouTubeClient
  decorative?: boolean
}) {
  const subscriberLabel =
    client.subscriberCount === null
      ? 'Subscriber count unavailable'
      : `${new Intl.NumberFormat('en-US', {
          notation: 'compact',
          maximumFractionDigits: 1,
        })
          .format(Number(client.subscriberCount))
          .toLowerCase()} subscribers`

  return (
    <article
      aria-hidden={decorative}
      role="listitem"
      className="-mr-4 flex min-h-[320px] w-[68vw] max-w-[320px] shrink-0 flex-col items-center rounded-2xl px-4 py-6 text-center sm:min-h-[480px] sm:w-[450px] sm:max-w-none sm:px-[30px] sm:py-12 md:w-[480px]"
    >
      <img
        src={client.avatarUrl}
        alt={`${client.name} channel profile`}
        className="mb-4 h-24 w-24 rounded-full object-cover outline outline-1 outline-white outline-offset-[3px] sm:mb-[30px] sm:h-[168px] sm:w-[168px]"
      />
      <h3 className="font-display text-[clamp(1rem,5vw,1.875rem)] font-semibold text-foreground">
        {client.name}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground sm:mt-3 sm:text-[21px]">
        {subscriberLabel}
      </p>
      {client.description && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:mt-[30px] sm:text-[21px]">
          {client.description}
        </p>
      )}
    </article>
  )
}

export function ClientsSection() {
  const [clients, setClients] = useState<YouTubeClient[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadClients() {
      try {
        const response = await fetch('/api/youtube-clients', {
          signal: controller.signal,
        })
        const result = (await response.json()) as ClientsResponse
        if (!response.ok) {
          throw new Error(result.error ?? 'Could not load client channels.')
        }
        if (!result.clients) {
          throw new Error('The YouTube API returned no client list.')
        }
        setClients(result.clients)
      } catch (loadError) {
        if (controller.signal.aborted) return
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Could not load client channels.',
        )
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadClients()
    return () => controller.abort()
  }, [])

  return (
    <section
      id="clients"
      className="clients-section py-16 md:py-24 lg:py-32"
    >
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-6 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Clients
          </p>
          <h2 className="mx-auto max-w-5xl font-display text-[clamp(1.875rem,5vw,3.75rem)] font-normal leading-[1.1] tracking-[-0.02em] text-foreground">
            Channels I&apos;ve worked with
          </h2>
        </div>

        {isLoading && (
          <p role="status" className="text-center text-muted-foreground">
            Loading client channels…
          </p>
        )}

        {error && (
          <p role="alert" className="text-center text-sm text-muted-foreground">
            {error}
          </p>
        )}

        {!isLoading && !error && clients.length === 0 && (
          <p className="text-center text-muted-foreground">
            No client channels have been added yet.
          </p>
        )}

        {!isLoading && !error && clients.length > 0 && (
          <div
            aria-label="Client channels"
            className="clients-marquee"
            role="region"
          >
            <div className="clients-marquee-track">
              {[false, true].map((decorative) => (
                <div
                  key={decorative ? 'duplicate' : 'clients'}
                  aria-hidden={decorative}
                  className="clients-marquee-group"
                  role="list"
                >
                  {clients.map((client) => (
                    <ClientCard
                      key={client.channelUrl}
                      client={client}
                      decorative={decorative}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  )
}
