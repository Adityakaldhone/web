import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { CATEGORIES, TRACKS, formatTime, formatWatch, type TrackCategory } from './data/tracks'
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
    }, 18000)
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

function usePuneClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now)
}

function useListenTimer(isPlaying: boolean) {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [isPlaying])
  return seconds
}

function NightScene({ raining, playing }: { raining: boolean; playing: boolean }) {
  return (
    <div className={`night-scene ${raining ? 'is-rain' : ''} ${playing ? 'is-playing' : ''}`} aria-hidden="true">
      <div className="sky-wash" />
      <div className="moon" />
      <div className="cloud cloud-a" />
      <div className="cloud cloud-b" />
      <div className="mist" />

      <div className="lanterns">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="lantern" style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      <svg className="skyline" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="currentColor"
          d="M0 320V210l48-18 36 28 54-42 42 20 60-55 48 30 72-48 54 22 66-60 40 18 58-36 50 28 70-50 44 16 62-40 38 24 56-32 48 20 64-46V320H0z"
          opacity="0.35"
        />
        <path
          fill="currentColor"
          d="M0 320V248l70-12 55 18 80-28 60 14 90-34 70 20 100-40 65 16 85-30 55 12 95-36 50 18 80-24V320H0z"
          opacity="0.55"
        />
        <path
          fill="currentColor"
          d="M0 320V278h90v-36h28v36h70v-22h34v22h110v-48h40v48h80v-18h26v18h95v-40h36v40h120v-28h30v28h100v-52h44v52h88v-20h24v20h140v-34h38v34H1440V320H0z"
        />
      </svg>

      <div className="wet-road">
        <div className="road-shine" />
        <div className="puddle puddle-a" />
        <div className="puddle puddle-b" />
      </div>

      <div className={`rain-layer ${raining ? 'active' : 'soft'}`}>
        {Array.from({ length: 56 }, (_, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      <div className="pulse-ring" />
      <div className="pulse-ring delay" />
    </div>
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

function WaveBars({ active }: { active: boolean }) {
  return (
    <div className={`waves ${active ? 'on' : ''}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState<'all' | TrackCategory>('all')
  const [playlistOpen, setPlaylistOpen] = useState(false)
  const { isRaining, toggleRain } = useRainAudio()
  const clock = usePuneClock()

  const tracks = useMemo(
    () => (filter === 'all' ? TRACKS : TRACKS.filter((t) => t.category === filter)),
    [filter],
  )

  const player = useYouTubePlayer('yt-hidden-player', tracks)
  const listened = useListenTimer(player.isPlaying)
  const progress = player.duration > 0 ? (player.currentTime / player.duration) * 100 : 0
  const classicCount = TRACKS.filter((t) => t.category === 'classic').length

  return (
    <main className={`stage ${player.isPlaying ? 'playing' : ''}`}>
      <NightScene raining={isRaining} playing={player.isPlaying} />

      <header className="topbar">
        <div className="locale-block">
          <p className="locale">पुणे • गणेशोत्सव रात्र</p>
          <p className="clock">{clock} IST</p>
        </div>
        <div className="top-actions">
          <div className="watch-chip" title="या सत्रात ऐकलेला वेळ">
            <span className="watch-label">ऐकत आहोत</span>
            <strong>{formatWatch(listened)}</strong>
          </div>
          <button
            type="button"
            className={`rain-btn ${isRaining ? 'on' : ''}`}
            onClick={toggleRain}
            title={isRaining ? 'पावसाचा आवाज बंद करा' : 'पावसाचा आवाज सुरू करा'}
          >
            <span className="rain-dot" />
            {isRaining ? 'पाऊस चालू' : 'पाऊस'}
          </button>
        </div>
      </header>

      <section className="hero">
        <p className="hero-kicker">जुन्या गल्ल्या • नवे सूर</p>
        <h1 className="brand">मोरया</h1>
        <p className="tagline">मराठी गाणी, गणपतीचे सूर, आणि पुण्याची ओली रात्र — एकाच पडद्यावर.</p>
        <FloatingThought />
      </section>

      <section className="now">
        <div className="now-card">
          <div className="now-head">
            <WaveBars active={player.isPlaying} />
            <div className="now-meta">
              <span className="eyebrow">
                {player.isLoading ? 'लोड होत आहे…' : player.isPlaying ? 'लाइव्ह ऐकत आहात' : 'सध्या थांबले आहे'}
              </span>
              <h2>{player.currentTrack?.title ?? 'गाणं निवडा'}</h2>
              <p>{player.currentTrack?.artist ?? '—'}</p>
            </div>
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
              गाणी · {TRACKS.length}
            </button>
            <button type="button" className="chip soft" onClick={() => { setFilter('classic'); setPlaylistOpen(true) }}>
              क्लासिक · {classicCount}
            </button>
          </div>
        </div>
      </section>

      <div id="yt-hidden-player" className="yt-host" />

      {playlistOpen && (
        <div className="drawer-backdrop" onClick={() => setPlaylistOpen(false)} role="presentation">
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Playlist">
            <div className="drawer-head">
              <div>
                <h3>गाणी</h3>
                <p className="drawer-sub">{tracks.length} गाणी · तुमची रात्र</p>
              </div>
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
                const active = track.id === player.currentTrack?.id
                return (
                  <li key={track.id}>
                    <button
                      type="button"
                      className={`track ${active ? 'active' : ''}`}
                      onClick={() => {
                        player.selectTrackById(track.id)
                        setPlaylistOpen(false)
                      }}
                    >
                      <span className="t-index">{String(i + 1).padStart(2, '0')}</span>
                      <span className="t-body">
                        <span className="t-title">{track.title}</span>
                        <span className="t-meta">
                          <span>{track.artist}</span>
                          <span>{formatTime(track.duration)}</span>
                        </span>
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
