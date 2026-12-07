import { useEffect, useRef, useState } from 'react'
import { useMechanic } from '../mechanic/MechanicContext'
import './music.css'

interface Track {
  src: string
  title: string
  author?: string
  license?: string
  source?: string
}

const BASE_VOLUME = 0.15 // ~15 % (§10)
const DUCK_FACTOR = 0.3 // ztlumení během řeči mechanika

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [tracks, setTracks] = useState<Track[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const [vol, setVol] = useState(BASE_VOLUME)
  const { visible: speaking } = useMechanic()

  // načti playlist
  useEffect(() => {
    let alive = true
    fetch('/audio/playlist.json')
      .then((r) => (r.ok ? r.json() : { tracks: [] }))
      .then((d) => alive && setTracks(Array.isArray(d.tracks) ? d.tracks : []))
      .catch(() => alive && setTracks([]))
    return () => {
      alive = false
    }
  }, [])

  // hlasitost + ducking
  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.volume = speaking ? vol * DUCK_FACTOR : vol
  }, [vol, speaking, playing, idx])

  function toggle() {
    const a = audioRef.current
    if (!a || !tracks || tracks.length === 0) return
    if (playing) {
      a.pause()
      setPlaying(false)
    } else {
      a.volume = vol
      void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  function next() {
    if (!tracks || tracks.length === 0) return
    setIdx((i) => (i + 1) % tracks.length)
  }

  const hasMusic = tracks && tracks.length > 0
  const current = hasMusic ? tracks![idx] : null

  return (
    <div className={`music ${open ? 'open' : ''}`}>
      <button
        className="music-btn"
        onClick={() => {
          setOpen((o) => !o)
        }}
        title="Hudba"
        aria-label="Hudba"
      >
        {playing ? '♪' : '♫'}
      </button>

      {open && (
        <div className="music-panel">
          {hasMusic ? (
            <>
              <button className="music-play" onClick={toggle}>
                {playing ? '⏸ Pauza' : '▶ Přehrát'}
              </button>
              <input
                type="range"
                min={0}
                max={0.6}
                step={0.01}
                value={vol}
                onChange={(e) => setVol(parseFloat(e.target.value))}
                aria-label="Hlasitost"
                className="music-vol"
              />
              <button className="music-next" onClick={next} title="Další skladba">⏭</button>
              <div className="music-now" title={current?.license}>
                {current?.title}
                {current?.author ? ` — ${current.author}` : ''}
              </div>
            </>
          ) : (
            <div className="music-empty">
              Zatím žádná hudba. Skladby s ověřenou licencí přibydou do <code>public/audio/</code>.
            </div>
          )}
        </div>
      )}

      {current && (
        <audio
          ref={audioRef}
          src={current.src}
          onEnded={next}
          loop={tracks!.length === 1}
          preload="none"
        />
      )}
    </div>
  )
}
