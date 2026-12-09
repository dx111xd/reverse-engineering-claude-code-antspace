import { useSyncExternalStore } from 'react'

/* =========================================================================
   Postup uživatele — localStorage (v try/catch), export/import do JSON (§1).
   ========================================================================= */

export interface LessonProgress {
  visited?: boolean
  exerciseDone?: boolean
  quizDone?: boolean
  completedAt?: number
}

export interface ProgressState {
  version: 1
  lessons: Record<string, LessonProgress>
  /** odemčené úrovně (0 vždy) */
  settings: {
    cleanLanguage?: boolean // "slušná mluva" (§8)
    reducedMechanic?: boolean
    music?: boolean
  }
}

const KEY = '0hero.progress.v1'

function emptyState(): ProgressState {
  return { version: 1, lessons: {}, settings: {} }
}

/** Ověří, že načtená/importovaná data mají správný tvar (odmítne poškozený JSON). */
function isValidState(x: unknown): x is ProgressState {
  if (!x || typeof x !== 'object') return false
  const s = x as Record<string, unknown>
  if (s.version !== 1) return false
  if (!s.lessons || typeof s.lessons !== 'object' || Array.isArray(s.lessons)) return false
  for (const v of Object.values(s.lessons as Record<string, unknown>)) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return false
  }
  if (s.settings != null && (typeof s.settings !== 'object' || Array.isArray(s.settings))) return false
  return true
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyState()
    const parsed: unknown = JSON.parse(raw)
    if (isValidState(parsed)) {
      parsed.settings ||= {}
      return parsed
    }
  } catch {
    /* privátní okno / blokované úložiště */
  }
  return emptyState()
}

let state: ProgressState = load()
const listeners = new Set<() => void>()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* ignore */
  }
}

function emit() {
  for (const l of listeners) l()
}

function update(mut: (s: ProgressState) => void) {
  const next: ProgressState = {
    version: 1,
    lessons: { ...state.lessons },
    settings: { ...state.settings },
  }
  mut(next)
  state = next
  persist()
  emit()
}

export const progressStore = {
  subscribe(cb: () => void) {
    listeners.add(cb)
    return () => listeners.delete(cb)
  },
  get(): ProgressState {
    return state
  },
  markVisited(lessonId: string) {
    update((s) => {
      s.lessons[lessonId] = { ...s.lessons[lessonId], visited: true }
    })
  },
  markExercise(lessonId: string) {
    update((s) => {
      s.lessons[lessonId] = { ...s.lessons[lessonId], exerciseDone: true }
    })
  },
  markQuiz(lessonId: string) {
    update((s) => {
      s.lessons[lessonId] = { ...s.lessons[lessonId], quizDone: true }
    })
  },
  markCompleted(lessonId: string) {
    update((s) => {
      s.lessons[lessonId] = { ...s.lessons[lessonId], completedAt: Date.now() }
    })
  },
  setSetting<K extends keyof ProgressState['settings']>(k: K, v: ProgressState['settings'][K]) {
    update((s) => {
      s.settings[k] = v
    })
  },
  exportJSON(): string {
    return JSON.stringify(state, null, 2)
  },
  importJSON(json: string): boolean {
    try {
      const parsed: unknown = JSON.parse(json)
      if (!isValidState(parsed)) return false
      update((s) => {
        s.lessons = parsed.lessons
        s.settings = parsed.settings ?? {}
      })
      return true
    } catch {
      return false
    }
  },
  reset() {
    update((s) => {
      s.lessons = {}
    })
  },
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.get)
}

/** Je lekce hotová? (hotová = cvičení i kvíz splněny, pokud existují; jinak navštíveno) */
export function isLessonComplete(
  p: ProgressState,
  lesson: { id: string; exercise?: unknown; quiz?: unknown },
): boolean {
  const lp = p.lessons[lesson.id]
  if (!lp) return false
  if (lesson.exercise && !lp.exerciseDone) return false
  if (lesson.quiz && !lp.quizDone) return false
  if (!lesson.exercise && !lesson.quiz) return !!lp.visited
  return true
}
