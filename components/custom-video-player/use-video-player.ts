'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const CONTROLS_HIDE_DELAY = 2500

export type VideoPlayerState = {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  buffered: number
  isLoading: boolean
  isControlsVisible: boolean
  showCenterPlay: boolean
}

export type VideoPlayerActions = {
  togglePlay: () => void
  play: () => void
  pause: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  changeVolume: (delta: number) => void
  showControls: () => void
  hideControls: () => void
}

export function useVideoPlayer(
  initialMuted: boolean,
  initialLoop: boolean,
  initialAutoPlay: boolean,
  previewMode: boolean,
) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(1)
  const [isMuted, setIsMuted] = useState(initialMuted)
  const [buffered, setBuffered] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isControlsVisible, setIsControlsVisible] = useState(true)
  const [showCenterPlay, setShowCenterPlay] = useState(true)

  const showControls = useCallback(() => {
    setIsControlsVisible(true)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }
    if (isPlaying && !previewMode) {
      controlsTimeoutRef.current = setTimeout(() => {
        setIsControlsVisible(false)
      }, CONTROLS_HIDE_DELAY)
    }
  }, [isPlaying, previewMode])

  const hideControls = useCallback(() => {
    if (isPlaying && !previewMode) {
      setIsControlsVisible(false)
    }
  }, [isPlaying, previewMode])

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    if (video.paused || video.ended) {
      void video.play()
    } else {
      video.pause()
    }
  }, [])

  const play = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    void video.play()
  }, [])

  const pause = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.pause()
  }, [])

  const setVolume = useCallback((nextVolume: number) => {
    const video = videoRef.current
    if (!video) return
    const clamped = Math.max(0, Math.min(1, nextVolume))
    video.volume = clamped
    setVolumeState(clamped)
    if (clamped > 0 && isMuted) {
      video.muted = false
      setIsMuted(false)
    }
  }, [isMuted])

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }, [])

  const changeVolume = useCallback((delta: number) => {
    const video = videoRef.current
    if (!video) return
    setVolume(video.volume + delta)
  }, [setVolume])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = initialMuted
    video.loop = initialLoop
    video.autoplay = initialAutoPlay
  }, [initialMuted, initialLoop, initialAutoPlay])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onTimeUpdate = () => setCurrentTime(video.currentTime)
    const onLoadedMetadata = () => {
      setDuration(video.duration)
      setVolumeState(video.volume)
      setIsMuted(video.muted)
    }
    const onProgress = () => {
      if (video.buffered.length > 0 && duration > 0) {
        const end = video.buffered.end(video.buffered.length - 1)
        setBuffered(end / duration)
      }
    }
    const onWaiting = () => setIsLoading(true)
    const onPlaying = () => setIsLoading(false)
    const onPlay = () => {
      setIsPlaying(true)
      setShowCenterPlay(false)
      showControls()
    }
    const onPause = () => {
      setIsPlaying(false)
      setShowCenterPlay(true)
      setIsControlsVisible(true)
    }
    const onVolumeChange = () => {
      setVolumeState(video.volume)
      setIsMuted(video.muted)
    }
    const onEnded = () => {
      if (!video.loop) {
        setIsPlaying(false)
        setShowCenterPlay(true)
      }
    }

    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('progress', onProgress)
    video.addEventListener('waiting', onWaiting)
    video.addEventListener('playing', onPlaying)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('volumechange', onVolumeChange)
    video.addEventListener('ended', onEnded)

    if (video.readyState >= 1) {
      onLoadedMetadata()
    }

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('progress', onProgress)
      video.removeEventListener('waiting', onWaiting)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('volumechange', onVolumeChange)
      video.removeEventListener('ended', onEnded)
    }
  }, [duration, showControls])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !initialAutoPlay) return
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // autoplay bloqueado, mostra o play central
      })
    }
  }, [initialAutoPlay])

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
    }
  }, [])

  return {
    videoRef,
    containerRef,
    state: {
      isPlaying,
      currentTime,
      duration,
      volume,
      isMuted,
      buffered,
      isLoading,
      isControlsVisible,
      showCenterPlay,
    },
    actions: {
      togglePlay,
      play,
      pause,
      setVolume,
      toggleMute,
      changeVolume,
      showControls,
      hideControls,
    },
  }
}
