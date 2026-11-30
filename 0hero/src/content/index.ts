import type { Level, Lesson } from './types'
import { module1 } from './level0/module1'
import { module2 } from './level0/module2'
import { module3 } from './level0/module3'

/* =========================================================================
   Sestavení úrovní. Přidání lekce/modulu = úprava dat, ne jádra.
   ========================================================================= */

export const levels: Level[] = [
  {
    id: 0,
    name: 'Poslíček',
    tag: 'základy',
    district: 'Přístavní čtvrť',
    modules: [module1, module2, module3],
  },
]

/** Plochý seznam všech lekcí v pořadí. */
export function allLessons(): Lesson[] {
  const out: Lesson[] = []
  for (const lvl of levels) for (const m of lvl.modules) out.push(...m.lessons)
  return out
}

export function findLesson(id: string): Lesson | undefined {
  return allLessons().find((l) => l.id === id)
}

export function lessonNeighbors(id: string): { prev?: Lesson; next?: Lesson } {
  const all = allLessons()
  const i = all.findIndex((l) => l.id === id)
  if (i < 0) return {}
  return { prev: all[i - 1], next: all[i + 1] }
}

export function firstLessonId(): string {
  return allLessons()[0]?.id ?? ''
}
