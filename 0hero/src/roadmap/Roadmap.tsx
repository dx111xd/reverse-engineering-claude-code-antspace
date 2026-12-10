import { useMemo } from 'react'
import type { Lesson } from '../content/types'
import { isLevelUnlocked, levels, unlockedLessons } from '../content'
import { isLessonComplete, useProgress } from '../state/progress'
import { layoutStops, smoothPath, type Pt } from './geometry'
import './roadmap.css'

const W = 1000
const COLS = 4

function cumulative(points: Pt[]): number[] {
  const out = [0]
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x
    const dy = points[i].y - points[i - 1].y
    out.push(out[i - 1] + Math.hypot(dx, dy))
  }
  return out
}

export default function Roadmap({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (id: string) => void
}) {
  const progress = useProgress()
  const lessons: Lesson[] = useMemo(() => unlockedLessons(progress), [progress])
  const rows = Math.max(1, Math.ceil(lessons.length / COLS))
  const H = Math.max(560, rows * 132 + 140)
  const stops = useMemo(() => layoutStops(lessons.length, W, H, COLS), [lessons.length, H])
  const fullPath = useMemo(() => smoothPath(stops), [stops])
  const cum = useMemo(() => cumulative(stops), [stops])
  const totalLen = cum[cum.length - 1] || 1

  const completedCount = lessons.filter((l) => isLessonComplete(progress, l)).length
  const carIdx = Math.min(completedCount, lessons.length - 1)
  const revealFrac = cum[carIdx] / totalLen

  const car = stops[carIdx]
  // natočení auta podle směru trasy
  const dirFrom = stops[Math.max(0, carIdx - 1)]
  const dirTo = stops[Math.min(lessons.length - 1, carIdx + 1)]
  const angle = (Math.atan2(dirTo.y - dirFrom.y, dirTo.x - dirFrom.x) * 180) / Math.PI

  // hvězdy (deterministicky)
  const stars = useMemo(() => {
    const s: { x: number; y: number; r: number }[] = []
    let seed = 7
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    for (let i = 0; i < 46; i++) s.push({ x: rnd() * W, y: rnd() * H * 0.55, r: rnd() * 1.1 + 0.3 })
    return s
  }, [])

  const carLevelId = lessons[carIdx]?.level
  const district = levels.find((l) => l.id === carLevelId)?.district ?? levels[0].district
  const lockedAhead = levels.filter((l) => !isLevelUnlocked(l.id, progress)).map((l) => l.name)
  const aheadText = lockedAhead.length ? `↑ ${lockedAhead.join(' · ')} — čeká na odemčení` : ''

  return (
    <div className="roadmap">
      <div className="roadmap-head">
        <h1 className="roadmap-title">Mapa města</h1>
        <p className="roadmap-sub">
          {district} · splněno {completedCount}/{lessons.length} zastávek
        </p>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="roadmap-svg" role="img" aria-label="Noční mapa města se zastávkami lekcí">
        <defs>
          <radialGradient id="sky" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#201713" />
            <stop offset="55%" stopColor="#14100e" />
            <stop offset="100%" stopColor="#0e0c0b" />
          </radialGradient>
          <linearGradient id="river" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1b2730" />
            <stop offset="100%" stopColor="#14202a" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* obloha */}
        <rect x="0" y="0" width={W} height={H} fill="url(#sky)" />
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e8dfd0" opacity={0.5} />
        ))}
        {/* měsíc (ve volné obloze vlevo nahoře) */}
        <circle cx="232" cy="58" r="24" fill="#efe6d2" opacity="0.9" />
        <circle cx="242" cy="52" r="24" fill="#14100e" opacity="0.92" />

        {/* silueta města dole */}
        <g opacity="0.55">
          {Array.from({ length: 22 }).map((_, i) => {
            const bw = 46
            const bx = i * bw
            const bh = 60 + ((i * 53) % 110)
            return (
              <g key={i}>
                <rect x={bx} y={H - bh} width={bw - 6} height={bh} fill="#171210" stroke="#241b16" strokeWidth="1" />
                {/* pár osvětlených oken */}
                {(i * 7) % 3 === 0 && <rect x={bx + 8} y={H - bh + 14} width="6" height="8" fill="#d9a752" opacity="0.5" />}
                {(i * 5) % 4 === 0 && <rect x={bx + 22} y={H - bh + 30} width="6" height="8" fill="#d9a752" opacity="0.4" />}
              </g>
            )
          })}
        </g>

        {/* řeka (art deco vlnovka) */}
        <path d={`M 0 ${H * 0.72} Q ${W * 0.25} ${H * 0.66}, ${W * 0.5} ${H * 0.73} T ${W} ${H * 0.70} L ${W} ${H} L 0 ${H} Z`} fill="url(#river)" opacity="0.5" />

        {/* celá trasa — slabý obrys (zamčené části) */}
        <path d={fullPath} fill="none" stroke="#4a3d33" strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" opacity="0.7" />

        {/* splněná trasa — mosazná, postupně vykreslená (stroke-dashoffset) */}
        <path
          className="route-done"
          d={fullPath}
          fill="none"
          stroke="#c8a15a"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: 1 - revealFrac }}
          filter="url(#glow)"
        />

        {/* zastávky */}
        {stops.map((p, i) => {
          const lesson = lessons[i]
          const done = isLessonComplete(progress, lesson)
          const reached = i <= carIdx
          const isActive = lesson.id === activeId
          return (
            <g
              key={lesson.id}
              className="stop"
              transform={`translate(${p.x} ${p.y})`}
              onClick={() => onSelect(lesson.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelect(lesson.id)
              }}
              aria-label={`${lesson.title}${done ? ' (hotovo)' : ''}`}
            >
              <circle r="15" className={`stop-hit`} fill="transparent" />
              <circle
                r="9"
                className="stop-dot"
                fill={done ? '#c8a15a' : reached ? '#1a1614' : '#14100e'}
                stroke={isActive ? '#f2c879' : done ? '#c8a15a' : reached ? '#9d7d43' : '#4a3d33'}
                strokeWidth={isActive ? 3 : 2}
              />
              {done && <path d="M -3.5 0 L -1 2.5 L 4 -3" fill="none" stroke="#120f0d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
              <text className="stop-num" y="-20" textAnchor="middle">{i + 1}</text>
              <text className="stop-label" y="30" textAnchor="middle">{shortTitle(lesson.title)}</text>
            </g>
          )
        })}

        {/* auto na špici trasy */}
        <g className="car" transform={`translate(${car.x} ${car.y}) rotate(${angle})`}>
          <Car />
        </g>

        {/* náznak zamčených čtvrtí před námi */}
        {aheadText && (
          <g className="locked-districts" opacity="0.4">
            <text x={W / 2} y={28} textAnchor="middle" className="district-ahead">
              {aheadText}
            </text>
          </g>
        )}
      </svg>

      <div className="roadmap-legend">
        <span><i className="lg done" /> hotovo</span>
        <span><i className="lg cur" /> tady jsi</span>
        <span><i className="lg lock" /> zamčeno</span>
        <span className="legend-hint">Klikni na zastávku a otevře se lekce.</span>
      </div>
    </div>
  )
}

function shortTitle(t: string): string {
  const clean = t.replace(/^[^:]*:\s*/, '')
  return clean.length > 16 ? clean.slice(0, 15) + '…' : clean
}

/** Malé dobové auto (vlastní SVG, z boku). */
function Car() {
  return (
    <g transform="translate(-16 -10) scale(0.9)">
      <ellipse cx="17" cy="20" rx="17" ry="3.5" fill="#000" opacity="0.35" />
      <path d="M2 15 Q3 8 9 8 L14 8 Q16 3 22 3 L27 3 Q31 3 32 8 L33 8 Q35 9 35 13 L35 15 Z" fill="#8e3b32" stroke="#c8a15a" strokeWidth="1" />
      <rect x="14" y="5" width="9" height="4" rx="1" fill="#2a2320" />
      <circle cx="10" cy="16" r="4" fill="#120f0d" stroke="#c8a15a" strokeWidth="1.3" />
      <circle cx="28" cy="16" r="4" fill="#120f0d" stroke="#c8a15a" strokeWidth="1.3" />
      <circle cx="35" cy="12" r="1.4" fill="#f2c879" />
    </g>
  )
}
