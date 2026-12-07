import type { Level, LevelId, Lesson } from './types'
import { isLessonComplete, type ProgressState } from '../state/progress'
import { module1 } from './level0/module1'
import { module2 } from './level0/module2'
import { module3 } from './level0/module3'
import { l1module1 } from './level1/module1'
import { l1module2 } from './level1/module2'
import { l1module3 } from './level1/module3'
import { l1module4 } from './level1/module4'
import { l2module1 } from './level2/module1'
import { l2module2 } from './level2/module2'
import { l2module3 } from './level2/module3'
import { l2module4 } from './level2/module4'
import { l2module5 } from './level2/module5'
import { l3module1 } from './level3/module1'
import { l3module2 } from './level3/module2'
import { l3module3 } from './level3/module3'
import { l3module4 } from './level3/module4'
import { heroModule } from './hero/module1'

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
  {
    id: 1,
    name: 'Řidič',
    tag: 'střední',
    district: 'Dělnická čtvrť',
    modules: [l1module1, l1module2, l1module3, l1module4],
  },
  {
    id: 2,
    name: 'Pravá ruka',
    tag: 'pokročilí',
    district: 'Doková čtvrť',
    modules: [l2module1, l2module2, l2module3, l2module4, l2module5],
  },
  {
    id: 3,
    name: 'Kápo',
    tag: 'expert',
    district: 'Nóbl čtvrť',
    modules: [l3module1, l3module2, l3module3, l3module4],
  },
  {
    id: 'hero',
    name: 'HERO',
    tag: 'finále',
    district: 'Radnice',
    modules: [heroModule],
  },
]

/** Je úroveň odemčená? (0 vždy; další když je předchozí celá hotová.) */
export function isLevelUnlocked(levelId: LevelId, progress: ProgressState): boolean {
  const i = levels.findIndex((l) => l.id === levelId)
  if (i <= 0) return true
  const prev = levels[i - 1]
  return prev.modules.every((m) => m.lessons.every((l) => isLessonComplete(progress, l)))
}

/** Lekce z odemčených úrovní (pro mapu). */
export function unlockedLessons(progress: ProgressState): Lesson[] {
  const out: Lesson[] = []
  for (const lvl of levels) {
    if (!isLevelUnlocked(lvl.id, progress)) break
    for (const m of lvl.modules) out.push(...m.lessons)
  }
  return out
}

export function isLessonLocked(lesson: Lesson, progress: ProgressState): boolean {
  return !isLevelUnlocked(lesson.level, progress)
}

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
