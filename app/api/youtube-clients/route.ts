import { NextResponse } from 'next/server'
import { listThreeClients, type YouTubeClient } from '@/lib/videos'

export const revalidate = 3600

type ChannelFilter = { key: 'id' | 'forHandle'; value: string }

type YouTubeApiResponse = {
  items?: Array<{
    snippet?: {
      title?: string
      thumbnails?: {
        default?: { url?: string }
        medium?: { url?: string }
        high?: { url?: string }
      }
    }
    statistics?: {
      subscriberCount?: string
      hiddenSubscriberCount?: boolean
    }
  }>
  error?: { message?: string }
}

function getChannelFilter(channelUrl: string): ChannelFilter {
  const url = new URL(channelUrl)
  if (
    url.protocol !== 'https:' ||
    !['youtube.com', 'www.youtube.com'].includes(url.hostname)
  ) {
    throw new Error(`Unsupported YouTube channel URL: ${channelUrl}`)
  }

  const handle = url.pathname.match(/^\/@([^/]+)\/?$/)
  if (handle) {
    return { key: 'forHandle', value: decodeURIComponent(handle[1]) }
  }

  const channelId = url.pathname.match(/^\/channel\/([^/]+)\/?$/)
  if (channelId) {
    return { key: 'id', value: decodeURIComponent(channelId[1]) }
  }

  throw new Error(`Use a YouTube @handle or /channel/ID URL: ${channelUrl}`)
}

async function fetchClient(
  client: (typeof listThreeClients)[number],
  apiKey: string,
): Promise<YouTubeClient> {
  const filter = getChannelFilter(client.channelUrl)
  const url = new URL('https://youtube.googleapis.com/youtube/v3/channels')
  url.searchParams.set('part', 'snippet,statistics')
  url.searchParams.set(filter.key, filter.value)
  url.searchParams.set('key', apiKey)

  const response = await fetch(url, { next: { revalidate } })
  const payload = (await response.json()) as YouTubeApiResponse
  if (!response.ok) {
    throw new Error(
      payload.error?.message ??
        `YouTube Data API request failed with status ${response.status}.`,
    )
  }

  const channel = payload.items?.[0]
  if (!channel) {
    throw new Error(`No public channel found for ${client.channelUrl}.`)
  }

  const name = channel.snippet?.title
  const avatarUrl =
    channel.snippet?.thumbnails?.high?.url ??
    channel.snippet?.thumbnails?.medium?.url ??
    channel.snippet?.thumbnails?.default?.url
  if (!name || !avatarUrl) {
    throw new Error(`Public channel details are unavailable for ${client.channelUrl}.`)
  }

  return {
    ...client,
    name,
    avatarUrl,
    subscriberCount: channel.statistics?.hiddenSubscriberCount
      ? null
      : channel.statistics?.subscriberCount ?? null,
  }
}

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim()
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Set YOUTUBE_API_KEY in the server environment to load clients.' },
      { status: 503 },
    )
  }

  try {
    const clients = await Promise.all(
      listThreeClients.map((client) => fetchClient(client, apiKey)),
    )
    return NextResponse.json({ clients })
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Could not load client channels from YouTube.',
      },
      { status: 502 },
    )
  }
}
