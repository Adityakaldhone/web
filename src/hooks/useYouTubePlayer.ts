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
            onError?: (e: { data: number }) => void
          }
        },
      ) => YTPlayer
      PlayerState: { ENDED: number; PLAYING: number; PAUSED: number; BUFFERING: number; CUED: number }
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
  getVideoData?: () => { video_id?: string }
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
  const playingIdRef = useRef<string | null>(null)
  const skipTokenRef = useRef(0)

  // Stable callbacks for the YT player (avoid remounting)
  const nextRef = useRef<() => void>(() => {})
  const onPlayingRef = useRef<() => void>(() => {})

  const [isReady, setIsReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(tracks[0] ?? null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(tracks[0]?.duration ?? 0)
  const [isRemix, setIsRemix] = useState(false)

  // Keep queue in sync for next/prev — do NOT rewrite what's playing
  // just because the filter changed.
  useEffect(() => {
    tracksRef.current = tracks
    if (!tracks.length) {
      indexRef.current = 0
      setCurrentTrackIndex(0)
      return
    }

    const id = playingIdRef.current
    if (!id) {
      return
    }

    const found = tracks.findIndex((t) => t.id === id)
    if (found >= 0) {
      indexRef.current = found
      setCurrentTrackIndex(found)
      setCurrentTrack(tracks[found])
      return
    }

    // Current song isn't in this filter — keep audio, clear list highlight
    setCurrentTrackIndex(-1)
  }, [tracks])

  const applyTrackState = useCallback((track: Track, index: number) => {
    playingIdRef.current = track.id
    indexRef.current = index
    setCurrentTrackIndex(index)
    setCurrentTrack(track)
    setDuration(track.duration || 0)
    setCurrentTime(0)
  }, [])

  const playTrack = useCallback(
    (track: Track, index: number) => {
      applyTrackState(track, index)
      setIsLoading(true)
      skipTokenRef.current += 1
      const token = skipTokenRef.current

      const player = playerRef.current
      if (!player?.loadVideoById) {
        setIsPlaying(true)
        return
      }

      try {
        player.unMute()
        player.setVolume(100)
        player.loadVideoById(track.id)
        // Small delay helps YouTube apply the new id before play
        window.setTimeout(() => {
          if (token !== skipTokenRef.current) return
          try {
            player.playVideo()
            setIsPlaying(true)
          } catch {
            setIsLoading(false)
          }
        }, 50)
      } catch {
        setIsLoading(false)
      }
    },
    [applyTrackState],
  )

  const playIndex = useCallback(
    (index: number) => {
      const list = tracksRef.current
      if (!list.length) return
      const next = ((index % list.length) + list.length) % list.length
      const track = list[next]
      if (!track) return
      playTrack(track, next)
    },
    [playTrack],
  )

  const selectTrack = useCallback(
    (index: number) => {
      const list = tracksRef.current
      const track = list[index]
      if (!track) return
      playTrack(track, index)
    },
    [playTrack],
  )

  const selectTrackById = useCallback(
    (id: string) => {
      const list = tracksRef.current
      const index = list.findIndex((t) => t.id === id)
      if (index < 0) return
      playTrack(list[index], index)
    },
    [playTrack],
  )

  const next = useCallback(() => {
    const list = tracksRef.current
    if (!list.length) return

    if (remixRef.current && list.length > 1) {
      let n = Math.floor(Math.random() * list.length)
      const currentId = playingIdRef.current
      let guard = 0
      while (list[n]?.id === currentId && guard < 8) {
        n = Math.floor(Math.random() * list.length)
        guard += 1
      }
      playIndex(n)
      return
    }

    // Advance from the currently playing id inside this queue
    const currentId = playingIdRef.current
    const at = currentId ? list.findIndex((t) => t.id === currentId) : indexRef.current
    const from = at >= 0 ? at : 0
    playIndex(from + 1)
  }, [playIndex])

  const previous = useCallback(() => {
    if (currentTime > 4) {
      playerRef.current?.seekTo(0, true)
      setCurrentTime(0)
      return
    }
    const list = tracksRef.current
    const currentId = playingIdRef.current
    const at = currentId ? list.findIndex((t) => t.id === currentId) : indexRef.current
    const from = at >= 0 ? at : 0
    playIndex(from - 1)
  }, [currentTime, playIndex])

  nextRef.current = next
  onPlayingRef.current = () => {
    setIsPlaying(true)
    setIsLoading(false)
    // Confirm YT is on the track we asked for
    try {
      const data = playerRef.current?.getVideoData?.()
      const videoId = data?.video_id
      if (videoId && playingIdRef.current && videoId !== playingIdRef.current) {
        playerRef.current?.loadVideoById(playingIdRef.current)
        playerRef.current?.playVideo()
      }
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    let cancelled = false

    loadYouTubeApi().then(() => {
      if (cancelled || !window.YT || playerRef.current) return
      const first = tracksRef.current[0]
      if (first) playingIdRef.current = first.id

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
            if (first) e.target.cueVideoById(first.id)
            e.target.setVolume(100)
          },
          onStateChange: (e) => {
            const YT = window.YT
            if (!YT) return
            if (e.data === YT.PlayerState.PLAYING) {
              onPlayingRef.current()
            } else if (e.data === YT.PlayerState.PAUSED) {
              setIsPlaying(false)
            } else if (e.data === YT.PlayerState.BUFFERING) {
              setIsLoading(true)
            } else if (e.data === YT.PlayerState.ENDED) {
              nextRef.current()
            }
          },
          onError: () => {
            setIsLoading(false)
            // Skip broken embeds once — advance queue
            window.setTimeout(() => nextRef.current(), 200)
          },
        },
      })
    })

    return () => {
      cancelled = true
      try {
        playerRef.current?.destroy()
      } catch {
        /* ignore */
      }
      playerRef.current = null
    }
  }, [elementId])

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
    const track = currentTrack ?? tracksRef.current[indexRef.current]
    if (!track) return

    // Always ensure the loaded video matches the selected track
    if (playingIdRef.current !== track.id || !player) {
      const index = tracksRef.current.findIndex((t) => t.id === track.id)
      playTrack(track, index >= 0 ? index : 0)
      return
    }

    try {
      player.unMute()
      player.setVolume(100)
      const state = player.getPlayerState?.() ?? -1
      const videoId = player.getVideoData?.()?.video_id
      if (videoId !== track.id || state === -1 || state === 5) {
        player.loadVideoById(track.id)
      }
      player.playVideo()
      setIsPlaying(true)
    } catch {
      /* ignore */
    }
  }, [currentTrack, playTrack])

  const pause = useCallback(() => {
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
    selectTrackById,
    toggleRemix,
  }
}
