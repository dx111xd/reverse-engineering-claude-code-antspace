import { useMechanic } from './MechanicContext'
import FrantaSprite from './FrantaSprite'
import './mechanic.css'

export default function Mechanic() {
  const { line, text, visible, collapsed, toggleCollapsed, dismiss } = useMechanic()
  const mood = line?.mood ?? 'idle'

  if (collapsed) {
    return (
      <button className="mechanic-tab" onClick={toggleCollapsed} title="Zavolat Frantu" aria-label="Rozbalit mechanika">
        <svg viewBox="30 5 60 45" className="mechanic-tab-ico" aria-hidden>
          <ellipse cx="60" cy="32" rx="18" ry="17" fill="#cda27a" />
          <circle cx="52" cy="31" r="2.6" fill="#2b2320" />
          <circle cx="68" cy="31" r="2.6" fill="#2b2320" />
          <path d="M54 42 Q60 45 66 42" stroke="#8e3b32" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M40 24 Q42 12 60 12 Q78 12 80 24 Q70 20 60 20 Q50 20 40 24 Z" fill="#241b16" />
        </svg>
      </button>
    )
  }

  return (
    <div className="mechanic" aria-live="polite">
      {visible && text && (
        <div className={`mechanic-bubble mood-${mood}`} role="status">
          <button className="bubble-x" onClick={dismiss} aria-label="Zavřít bublinu">✕</button>
          <span className="bubble-name">Franta Klíč</span>
          <p className="bubble-text">{text}</p>
          <span className="bubble-tail" />
        </div>
      )}
      <div className={`mechanic-sprite mood-${mood}`}>
        <div className="sprite-inner">
          <FrantaSprite mood={mood} />
        </div>
        <button className="mechanic-collapse" onClick={toggleCollapsed} title="Sbalit" aria-label="Sbalit mechanika">
          ⌄
        </button>
      </div>
    </div>
  )
}
