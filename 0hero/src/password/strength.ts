import { zxcvbn, zxcvbnOptions } from '@zxcvbn-ts/core'
import * as common from '@zxcvbn-ts/language-common'
import { czechCommon } from './czechDict'

/* zxcvbn-ts: odhad síly hesla. Vše běží jen v prohlížeči (§9). */
let configured = false
function ensure() {
  if (configured) return
  zxcvbnOptions.setOptions({
    dictionary: { ...common.dictionary, czech: czechCommon },
    graphs: common.adjacencyGraphs,
  })
  configured = true
}

export type Level = 'slabe' | 'stredni' | 'silne'

export interface Scenario {
  key: string
  label: string
  assume: string
  seconds: number
  pretty: string
}

export interface Analysis {
  score: number // 0..4
  level: Level
  guesses: number
  scenarios: Scenario[]
  warning: string
  suggestions: string[]
}

/* předpoklady rychlostí (odhad!) */
const RATES = {
  online: 100 / 3600, // 100 pokusů za hodinu (online s limitem)
  slow: 1e4, // offline pomalý hash (bcrypt-like), 10 tis./s
  fast: 1e10, // offline rychlý hash na GPU, 10 mld./s
}

export function analyze(password: string): Analysis {
  ensure()
  const r = zxcvbn(password)
  const guesses = r.guesses
  const score = r.score
  const level: Level = score <= 1 ? 'slabe' : score === 2 ? 'stredni' : 'silne'

  const scenarios: Scenario[] = [
    {
      key: 'online',
      label: 'Online útok s limitem',
      assume: '~100 pokusů za hodinu (server brzdí a blokuje)',
      seconds: guesses / RATES.online,
      pretty: '',
    },
    {
      key: 'slow',
      label: 'Offline, pomalý hash',
      assume: '~10 tisíc pokusů/s (bcrypt, uniklá databáze)',
      seconds: guesses / RATES.slow,
      pretty: '',
    },
    {
      key: 'fast',
      label: 'Offline, rychlý hash na GPU',
      assume: '~10 miliard pokusů/s (MD5/SHA-1 na grafikách)',
      seconds: guesses / RATES.fast,
      pretty: '',
    },
  ].map((s) => ({ ...s, pretty: prettySeconds(s.seconds) }))

  return {
    score,
    level,
    guesses,
    scenarios,
    warning: (r.feedback.warning as string) || '',
    suggestions: (r.feedback.suggestions as string[]) || [],
  }
}

/** Český odhad doby (zaokrouhlený, orientační). */
export function prettySeconds(sec: number): string {
  if (!isFinite(sec)) return 'prakticky věčnost'
  if (sec < 1) return 'okamžitě'
  const min = 60
  const hour = 60 * min
  const day = 24 * hour
  const month = 30 * day
  const year = 365 * day
  if (sec < min) return `${Math.round(sec)} s`
  if (sec < hour) return `${Math.round(sec / min)} min`
  if (sec < day) return `${Math.round(sec / hour)} h`
  if (sec < month) return `${Math.round(sec / day)} dní`
  if (sec < year) return `${Math.round(sec / month)} měsíců`
  const years = sec / year
  if (years < 100) return `${Math.round(years)} let`
  if (years < 1e4) return `${Math.round(years / 100)} staletí`
  if (years < 1e6) return `${big(years)} let`
  if (years < 1e9) return `${big(years)} let`
  return 'prakticky věčnost'
}

function big(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(0)} mld.`
  if (n >= 1e6) return `${(n / 1e6).toFixed(0)} mil.`
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)} tis.`
  return `${Math.round(n)}`
}
