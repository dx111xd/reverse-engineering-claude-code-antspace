import type { Mood } from '../content/mechanik'

/* Franta Klíč — původní postava: menší chlapík, čepice, montérky, hasák, hadr.
   Nálada mění oči, pusu a pravou ruku (hasák / drbe se / facka / palec). */

type ArmPose = 'wrench' | 'scratch' | 'facepalm' | 'thumbs' | 'down'

const ARM: Record<Mood, ArmPose> = {
  idle: 'wrench',
  happy: 'wrench',
  proud: 'thumbs',
  error: 'facepalm',
  think: 'scratch',
  laugh: 'wrench',
  wink: 'thumbs',
  facepalm: 'facepalm',
  sleepy: 'down',
}

export default function FrantaSprite({ mood }: { mood: Mood }) {
  const arm = ARM[mood]
  return (
    <svg viewBox="0 0 120 150" className={`franta franta-${mood}`} role="img" aria-label="Mechanik Franta Klíč">
      {/* stín */}
      <ellipse cx="60" cy="144" rx="30" ry="5" fill="#000" opacity="0.4" />

      {/* nohy / montérky */}
      <rect x="44" y="104" width="13" height="36" rx="4" fill="#2b2824" />
      <rect x="63" y="104" width="13" height="36" rx="4" fill="#2b2824" />
      <rect x="42" y="134" width="17" height="8" rx="2" fill="#1a1512" />
      <rect x="61" y="134" width="17" height="8" rx="2" fill="#1a1512" />

      {/* trup — montérky s laclem */}
      <path d="M38 70 Q38 62 46 62 L74 62 Q82 62 82 70 L84 108 Q84 114 78 114 L42 114 Q36 114 36 108 Z" fill="#35302b" />
      <rect x="47" y="58" width="26" height="30" rx="5" fill="#3d372f" />
      {/* kšandy */}
      <rect x="49" y="46" width="6" height="26" rx="3" fill="#2b2824" />
      <rect x="65" y="46" width="6" height="26" rx="3" fill="#2b2824" />
      <circle cx="52" cy="60" r="2.3" fill="#c8a15a" />
      <circle cx="68" cy="60" r="2.3" fill="#c8a15a" />
      {/* kapsa + hadr */}
      <rect x="40" y="90" width="16" height="16" rx="2" fill="#2b2824" />
      <path d="M43 90 Q47 84 52 90 Q50 93 46 93 Z" fill="#8e3b32" />

      {/* levá ruka dolů */}
      <path d="M40 72 Q30 80 30 96" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="98" r="5.5" fill="#cda27a" />

      {/* pravá ruka — podle nálady */}
      {arm === 'wrench' && (
        <g>
          <path d="M80 72 Q92 70 96 54" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="97" cy="52" r="5.5" fill="#cda27a" />
          {/* hasák */}
          <g stroke="#c8a15a" strokeWidth="4" strokeLinecap="round">
            <line x1="97" y1="52" x2="101" y2="30" />
          </g>
          <path d="M98 30 l6 -5 l4 4 l-5 4 l3 3 l-5 4 l-6 -6 z" fill="#c8a15a" />
        </g>
      )}
      {arm === 'scratch' && (
        <g>
          <path d="M80 72 Q96 66 92 44" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="90" cy="40" r="5.5" fill="#cda27a" />
        </g>
      )}
      {arm === 'facepalm' && (
        <g>
          <path d="M80 72 Q90 60 74 40" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
          <ellipse cx="70" cy="38" rx="7" ry="5" fill="#cda27a" />
        </g>
      )}
      {arm === 'thumbs' && (
        <g>
          <path d="M80 72 Q94 68 94 54" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="94" cy="52" r="6" fill="#cda27a" />
          <rect x="91" y="40" width="5" height="12" rx="2.5" fill="#cda27a" />
        </g>
      )}
      {arm === 'down' && (
        <g>
          <path d="M80 72 Q90 80 90 96" stroke="#3d372f" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="90" cy="98" r="5.5" fill="#cda27a" />
        </g>
      )}

      {/* krk + hlava */}
      <rect x="54" y="40" width="12" height="10" fill="#cda27a" />
      <ellipse cx="60" cy="32" rx="18" ry="17" fill="#cda27a" />
      {/* uši */}
      <circle cx="43" cy="33" r="3.5" fill="#cda27a" />
      <circle cx="77" cy="33" r="3.5" fill="#cda27a" />
      {/* strniště */}
      <path d="M45 38 Q60 50 75 38 Q73 46 60 48 Q47 46 45 38 Z" fill="#6b5a4a" opacity="0.5" />
      {/* nos */}
      <path d="M59 32 Q56 37 60 38" stroke="#b78a63" strokeWidth="2" fill="none" strokeLinecap="round" />

      <Face mood={mood} />

      {/* čepice */}
      <path d="M40 24 Q42 12 60 12 Q78 12 80 24 Q70 20 60 20 Q50 20 40 24 Z" fill="#241b16" />
      <path d="M38 24 Q60 20 82 24 L82 27 Q60 24 38 27 Z" fill="#1a1512" />
      <ellipse cx="80" cy="26" rx="10" ry="3.5" fill="#1a1512" />
      <circle cx="60" cy="13" r="2.5" fill="#c8a15a" />
    </svg>
  )
}

function Face({ mood }: { mood: Mood }) {
  // oči a pusa podle nálady
  const eyes = () => {
    switch (mood) {
      case 'error':
      case 'facepalm':
        return (
          <>
            <circle cx="52" cy="31" r="3" fill="#2b2320" />
            <circle cx="68" cy="31" r="3" fill="#2b2320" />
          </>
        )
      case 'sleepy':
        return (
          <>
            <path d="M48 31 Q52 33 56 31" stroke="#2b2320" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M64 31 Q68 33 72 31" stroke="#2b2320" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )
      case 'laugh':
        return (
          <>
            <path d="M48 32 Q52 28 56 32" stroke="#2b2320" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M64 32 Q68 28 72 32" stroke="#2b2320" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        )
      case 'wink':
        return (
          <>
            <path d="M48 31 Q52 29 56 31" stroke="#2b2320" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="68" cy="31" r="2.6" fill="#2b2320" />
          </>
        )
      default:
        return (
          <>
            <circle cx="52" cy="31" r="2.6" fill="#2b2320" />
            <circle cx="68" cy="31" r="2.6" fill="#2b2320" />
          </>
        )
    }
  }
  const mouth = () => {
    switch (mood) {
      case 'happy':
      case 'proud':
        return <path d="M52 41 Q60 47 68 41" stroke="#8e3b32" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      case 'laugh':
        return <path d="M52 40 Q60 50 68 40 Q60 44 52 40 Z" fill="#8e3b32" />
      case 'error':
      case 'facepalm':
        return <path d="M53 44 Q60 40 67 44" stroke="#8e3b32" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      case 'sleepy':
        return <ellipse cx="60" cy="43" rx="3" ry="2.4" fill="#6b2d26" />
      case 'think':
        return <path d="M54 43 L66 42" stroke="#8e3b32" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      default:
        return <path d="M54 42 Q60 45 66 42" stroke="#8e3b32" strokeWidth="2" fill="none" strokeLinecap="round" />
    }
  }
  // obočí pro náladu
  const brows = () => {
    if (mood === 'error' || mood === 'facepalm')
      return (
        <>
          <path d="M48 26 L57 28" stroke="#4a3b2e" strokeWidth="2" strokeLinecap="round" />
          <path d="M72 26 L63 28" stroke="#4a3b2e" strokeWidth="2" strokeLinecap="round" />
        </>
      )
    if (mood === 'proud' || mood === 'happy')
      return (
        <>
          <path d="M48 27 Q52 25 56 27" stroke="#4a3b2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M64 27 Q68 25 72 27" stroke="#4a3b2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      )
    return null
  }
  return (
    <g>
      {brows()}
      {eyes()}
      {mouth()}
    </g>
  )
}
