import { useCallback, useEffect, useRef, useState } from 'react'
import type { Track } from '../data/tracks'

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        config: {
          height: string | number
          width: string | number
          playerVars?: Record<string, number | string>
          events?: {
            onReady?: (e: { target: YTPlayer }) => void
            onStateChange?: (e: { data: number; target: YTPlayer }) => void
            onError?: () => void
          }
        },
      ) => YTPlayer
      PlayerState: { ENDED: number; PLAYING: number; PAUSED: number; BUFFERING: number }
    }
    onYouTubeIframeAPIReady?: () => void
  }
}

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  loadVideoById: (id: string) => void
  cueVideoById: (id: string) => void
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  getPlayerState: () => number
  unMute: () => void
  setVolume: (n: number) => void
  destroy: () => void
}

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve()
  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve()
    }
    if (!document.getElementById('youtube-iframe-api')) {
      const script = document.createElement('script')
      script.id = 'youtube-iframe-api'
      script.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(script)
    }
  })
}

export function useYouTubePlayer(elementId: string, tracks: Track[]) {
  const playerRef = useRef<YTPlayer | null>(null)
  const tracksRef = useRef(tracks)
  const indexRef = useRef(0)
  const remixRef = useRef(false)
  const wantPlayRef = useRef(false)
  const trackIdRef = useRef<string | null>(tracks[0]?.id ?? null)

  const [isReady, setIsReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(tracks[0] ?? null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0)
  const [isRemix, setIsRemix] = useState(false)

  useEffect(() => {
    trackIdRef.current = currentTrack?.id ?? null
  }, [currentTrack])

  useEffect(() => {
    tracksRef.current = tracks
    if (tracks.length === 0) {
      indexRef.current = 0
      setCurrentTrackIndex(0)
      setCurrentTrack(null)
      setDuration(0)
      return
    }

    const found = trackIdRef.current ? tracks.findIndex((t) => t.id === trackIdRef.current) : -1
    const nextIndex = found >= 0 ? found : 0
    indexRef.current = nextIndex
    setCurrentTrackIndex(nextIndex)
    setCurrentTrack(tracks[nextIndex])
    setDuration(tracks[nextIndex].duration)
  }, [tracks])

  const playIndex = useCallback((index: number) => {
    const list = tracksRef.current
    if (!list.length) return
    const next = ((index % list.length) + list.length) % list.length
    indexRef.current = next
    setCurrentTrackIndex(next)
    const track = list[next]
    setCurrentTrack(track)
    setDuration(track.duration || 0)
    setCurrentTime(0)
    setIsLoading(true)
    wantPlayRef.current = true
    const player = playerRef.current
    if (!player) {
      setIsPlaying(true)
      return
    }
    try {
      player.unMute()
      player.setVolume(100)
      player.loadVideoById(track.id)
      player.playVideo()
      setIsPlaying(true)
    } catch {
      setIsLoading(false)
    }
  }, [])

  const next = useCallback(() => {
    const list = tracksRef.current
    if (!list.length) return
    if (remixRef.current && list.length > 1) {
      let n = Math.floor(Math.random() * list.length)
      if (n === indexRef.current) n = (n + 1) % list.length
      playIndex(n)
      return
    }
    playIndex(indexRef.current + 1)
  }, [playIndex])

  const previous = useCallback(() => {
    if (currentTime > 4) {
      playerRef.current?.seekTo(0, true)
      setCurrentTime(0)
      return
    }
    playIndex(indexRef.current - 1)
  }, [currentTime, playIndex])

  useEffect(() => {
    let cancelled = false
    let poll: number | undefined

    loadYouTubeApi().then(() => {
      if (cancelled || !window.YT || playerRef.current) return
      const first = tracksRef.current[0]
      playerRef.current = new window.YT.Player(elementId, {
        height: '0',
        width: '0',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return
            setIsReady(true)
            if (first) {
              e.target.cueVideoById(first.id)
            }
            e.target.setVolume(100)
          },
          onStateChange: (e) => {
            const YT = window.YT
            if (!YT) return
            if (e.data === YT.PlayerState.PLAYING) {
              setIsPlaying(true)
              setIsLoading(false)
            } else if (e.data === YT.PlayerState.PAUSED) {
              setIsPlaying(false)
            } else if (e.data === YT.PlayerState.BUFFERING) {
              setIsLoading(true)
            } else if (e.data === YT.PlayerState.ENDED) {
              next()
            }
          },
          onError: () => {
            setIsLoading(false)
            next()
          },
        },
      })
    })

    return () => {
      cancelled = true
      if (poll) window.clearInterval(poll)
      try {
        playerRef.current?.destroy()
      } catch {
        /* ignore */
      }
      playerRef.current = null
    }
  }, [elementId, next])

  useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => {
      const player = playerRef.current
      if (!player?.getCurrentTime) return
      try {
        const t = player.getCurrentTime()
        if (typeof t === 'number') setCurrentTime(t)
        const d = player.getDuration?.() ?? 0
        if (d > 0) setDuration(d)
      } catch {
        /* ignore */
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [isPlaying])

  const play = useCallback(() => {
    const player = playerRef.current
    wantPlayRef.current = true
    if (!player) {
      setIsPlaying(true)
      return
    }
    try {
      player.unMute()
      player.setVolume(100)
      const state = player.getPlayerState?.() ?? -1
      if (state === -1 || state === 5) {
        const track = tracksRef.current[indexRef.current]
        if (track) player.loadVideoById(track.id)
      }
      player.playVideo()
      setIsPlaying(true)
    } catch {
      /* ignore */
    }
  }, [])

  const pause = useCallback(() => {
    wantPlayRef.current = false
    try {
      playerRef.current?.pauseVideo()
      setIsPlaying(false)
    } catch {
      /* ignore */
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, pause, play])

  const seekTo = useCallback((seconds: number) => {
    try {
      playerRef.current?.seekTo(seconds, true)
      setCurrentTime(seconds)
    } catch {
      /* ignore */
    }
  }, [])

  const selectTrack = useCallback(
    (index: number) => {
      playIndex(index)
    },
    [playIndex],
  )

  const toggleRemix = useCallback(() => {
    setIsRemix((v) => {
      remixRef.current = !v
      return !v
    })
  }, [])

  return {
    isReady,
    isPlaying,
    isLoading,
    currentTrack,
    currentTrackIndex,
    currentTime,
    duration,
    isRemix,
    togglePlay,
    play,
    pause,
    next,
    previous,
    seekTo,
    selectTrack,
    toggleRemix,
  }
}
