import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { CATEGORIES, TRACKS, formatTime, type TrackCategory } from './data/tracks'
import { THOUGHTS } from './data/thoughts'
import { useRainAudio } from './hooks/useRainAudio'
import { useYouTubePlayer } from './hooks/useYouTubePlayer'
import './App.css'

function FloatingThought() {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<'visible' | 'fading-out'>('visible')

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase('fading-out')
      window.setTimeout(() => {
        setIndex((prev) => {
          let next = Math.floor(Math.random() * THOUGHTS.length)
          while (next === prev && THOUGHTS.length > 1) {
            next = Math.floor(Math.random() * THOUGHTS.length)
          }
          return next
        })
        setPhase('visible')
      }, 900)
    }, 22000)
    return () => window.clearInterval(id)
  }, [])

  const advance = () => {
    if (phase === 'fading-out') return
    setPhase('fading-out')
    window.setTimeout(() => {
      setIndex((i) => (i + 1) % THOUGHTS.length)
      setPhase('visible')
    }, 700)
  }

  return (
    <button type="button" className={`thought ${phase}`} onClick={advance} title="क्लिक करा नवीन विचारासाठी">
      {THOUGHTS[index]}
    </button>
  )
}

function IconPlay() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5L8 5.5z" fill="currentColor" />
    </svg>
  )
}

function IconPause() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h3.5v14H7V5zm6.5 0H17v14h-3.5V5z" fill="currentColor" />
    </svg>
  )
}

function IconSkip({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M5 6.5v11l8.5-5.5L5 6.5zm9.5 0H17v11h-2.5V6.5z" fill="currentColor" />
    </svg>
  )
}

export default function App() {
  const [filter, setFilter] = useState<'all' | TrackCategory>('all')
  const [playlistOpen, setPlaylistOpen] = useState(false)
  const { isRaining, toggleRain } = useRainAudio()

  const tracks = useMemo(
    () => (filter === 'all' ? TRACKS : TRACKS.filter((t) => t.category === filter)),
    [filter],
  )

  const player = useYouTubePlayer('yt-hidden-player', tracks)

  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0

  return (
    <main className="stage">
      <div className="sky" aria-hidden="true" />
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />
      <div className="street-haze" aria-hidden="true" />
      <div className={`rain ${isRaining ? 'active' : ''}`} aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      <header className="topbar">
        <p className="locale">पुणे • गणेशोत्सव रात्र</p>
        <button
          type="button"
          className={`rain-btn ${isRaining ? 'on' : ''}`}
          onClick={toggleRain}
          title={isRaining ? 'पावसाचा आवाज बंद करा' : 'पावसाचा आवाज सुरू करा'}
        >
          <span className="rain-dot" />
          {isRaining ? 'पाऊस चालू' : 'पाऊस'}
        </button>
      </header>

      <section className="hero">
        <h1 className="brand">मोरया</h1>
        <p className="tagline">मराठी गाणी, गणपतीचे सूर, आणि पुण्याची रात्र.</p>
        <FloatingThought />
      </section>

      <section className="now">
        <div className="now-meta">
          <span className="eyebrow">{player.isLoading ? 'लोड होत आहे…' : 'सध्या चालू आहे'}</span>
          <h2>{player.currentTrack?.title ?? 'गाणं निवडा'}</h2>
          <p>{player.currentTrack?.artist ?? '—'}</p>
        </div>

        <div className="seek">
          <input
            type="range"
            min={0}
            max={player.duration || 1}
            step={0.1}
            value={Math.min(player.currentTime, player.duration || 0)}
            onChange={(e) => player.seekTo(Number(e.target.value))}
            aria-label="Seek"
            style={{ '--progress': `${progress}%` } as CSSProperties}
          />
          <div className="times">
            <span>{formatTime(player.currentTime)}</span>
            <span>{formatTime(player.duration)}</span>
          </div>
        </div>

        <div className="controls">
          <button type="button" className="ghost" onClick={player.previous} title="मागील गाणं" aria-label="Previous">
            <IconSkip flip />
          </button>
          <button
            type="button"
            className="play"
            onClick={player.togglePlay}
            title={player.isPlaying ? 'थांबवा' : 'सुरू करा'}
            aria-label={player.isPlaying ? 'Pause' : 'Play'}
          >
            {player.isPlaying ? <IconPause /> : <IconPlay />}
          </button>
          <button type="button" className="ghost" onClick={player.next} title="पुढील गाणं" aria-label="Next">
            <IconSkip />
          </button>
        </div>

        <div className="actions">
          <button
            type="button"
            className={`chip ${player.isRemix ? 'active' : ''}`}
            onClick={player.toggleRemix}
            title="Random shuffle"
          >
            REMIX
          </button>
          <button type="button" className="chip" onClick={() => setPlaylistOpen(true)}>
            गाणी / Playlist
          </button>
        </div>
      </section>

      <div id="yt-hidden-player" className="yt-host" />

      {playlistOpen && (
        <div className="drawer-backdrop" onClick={() => setPlaylistOpen(false)} role="presentation">
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Playlist">
            <div className="drawer-head">
              <h3>गाणी</h3>
              <button type="button" className="close" onClick={() => setPlaylistOpen(false)} aria-label="Close">
                ✕
              </button>
            </div>

            <div className="filters" role="tablist">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === c.id}
                  className={filter === c.id ? 'active' : ''}
                  onClick={() => setFilter(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <ul className="track-list">
              {tracks.map((track, i) => {
                const active = i === player.currentTrackIndex
                return (
                  <li key={`${track.id}-${i}`}>
                    <button
                      type="button"
                      className={`track ${active ? 'active' : ''}`}
                      onClick={() => {
                        player.selectTrack(i)
                        setPlaylistOpen(false)
                      }}
                    >
                      <span className="t-title">{track.title}</span>
                      <span className="t-meta">
                        <span>{track.artist}</span>
                        <span>{formatTime(track.duration)}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </aside>
        </div>
      )}
    </main>
  )
}
