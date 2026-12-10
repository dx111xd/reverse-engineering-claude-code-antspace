/* =========================================================================
   Datový model obsahu. Lekce jsou data (TS objekty) — dají se přidávat bez
   zásahu do jádra. Bohaté části (SVG schémata) jsou React komponenty
   adresované přes `schema` id (registr v src/schemas).
   ========================================================================= */

export type LevelId = 0 | 1 | 2 | 3 | 'hero'

/** Krátká karta s textem (§4: "krátké karty s textem"). */
export interface Card {
  heading?: string
  /** odstavce (podporují inline `kód` v backticcích a **tučné**) */
  body: string[]
}

/** Příkaz k vložení do terminálu (tlačítko "Vložit do terminálu", bez Enteru). */
export interface CommandSnippet {
  cmd: string
  /** krátké vysvětlení pod příkazem */
  note?: string
}

/** Jeden úkol v terminálu s automatickou kontrolou. */
export interface Exercise {
  id: string
  title: string
  /** zadání úkolu (odstavce) */
  brief: string[]
  /** příkazy nabídnuté ke vložení */
  commands?: CommandSnippet[]
  /** nápověda (postupná / jednorázová) */
  hints: string[]
  /**
   * Kontrola splnění: shell skript spuštěný ve VM (vm.exec /bin/sh -c).
   * Úkol je splněn, když skript skončí s exit code 0.
   * Běží ve stejném filesystému jako interaktivní terminál.
   */
  check: string
  /** hláška po splnění */
  successMessage: string
  /** pokud úkol vyžaduje přípravu prostředí (seed skript spuštěný při otevření lekce) */
  setup?: string
  /** je to jen vizuální SIMULACE (nástroj tu reálně neběží)? */
  simulated?: boolean
}

export interface QuizChoice {
  text: string
  correct: boolean
  /** vysvětlení, proč (ne)správně */
  explain: string
}

export interface QuizQuestion {
  q: string
  choices: QuizChoice[]
}

export interface Quiz {
  questions: QuizQuestion[]
}

export interface Lesson {
  id: string
  level: LevelId
  /** id modulu (pro seskupení) */
  moduleId: string
  title: string
  /** jednořádkový podtitul / co se naučíš */
  subtitle?: string
  /** odhad času v minutách */
  minutes: number
  /** id SVG schématu (velké schéma nahoře, §4) */
  schema?: string
  cards: Card[]
  /** "Proč se to používá" */
  why?: string[]
  /** "Jak se bránit" */
  defense?: string[]
  exercise?: Exercise
  quiz?: Quiz
  /** doporučení externích platforem na konci (TryHackMe, HTB, Juice Shop) */
  furtherLinks?: { label: string; url: string; note?: string }[]
}

export interface Module {
  id: string
  level: LevelId
  title: string
  /** krátký popis modulu */
  blurb: string
  lessons: Lesson[]
}

export interface Level {
  id: LevelId
  /** název role: Poslíček / Řidič / Pravá ruka / Kápo / HERO */
  name: string
  /** obtížnost popisek */
  tag: string
  /** čtvrť na mapě (Phase 4) */
  district: string
  modules: Module[]
}
