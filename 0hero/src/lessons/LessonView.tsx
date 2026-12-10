import { useEffect } from 'react'
import type { Lesson } from '../content/types'
import { getSchema } from '../schemas/registry'
import { Paragraphs, renderInline } from './inline'
import Exercise from './Exercise'
import Quiz from './Quiz'
import { isLessonComplete, progressStore, useProgress, type ProgressState } from '../state/progress'
import { levels } from '../content'
import { useMechanic } from '../mechanic/MechanicContext'
import './lesson.css'

function moduleComplete(p: ProgressState, moduleId: string): boolean {
  for (const lvl of levels) {
    const m = lvl.modules.find((mm) => mm.id === moduleId)
    if (m) return m.lessons.every((l) => isLessonComplete(p, l))
  }
  return false
}

export default function LessonView({ lesson }: { lesson: Lesson }) {
  const progress = useProgress()
  const { say } = useMechanic()
  const lp = progress.lessons[lesson.id]

  useEffect(() => {
    progressStore.markVisited(lesson.id)
  }, [lesson.id])

  // po splnění obou částí označ lekci za hotovou (a pochval modul, když je celý)
  useEffect(() => {
    if (isLessonComplete(progress, lesson) && !lp?.completedAt) {
      progressStore.markCompleted(lesson.id)
      if (moduleComplete(progress, lesson.moduleId)) {
        setTimeout(() => say('modul_hotovo'), 1200)
      }
    }
  }, [progress, lesson, lp?.completedAt, say])

  const schema = getSchema(lesson.schema)

  return (
    <article className="lesson">
      <header className="lesson-head">
        <div className="lesson-crumb">{lesson.subtitle}</div>
        <h1 className="lesson-h1">{lesson.title}</h1>
        <div className="lesson-meta">
          <span>⏱ {lesson.minutes} min</span>
          {lp?.completedAt && <span className="lesson-complete">✓ hotovo</span>}
        </div>
      </header>

      {schema && <div className="lesson-schema">{schema}</div>}

      <div className="lesson-cards">
        {lesson.cards.map((card, i) => (
          <div key={i} className="card">
            {card.heading && <h2 className="card-h">{renderInline(card.heading)}</h2>}
            <Paragraphs items={card.body} />
          </div>
        ))}
      </div>

      {lesson.why && lesson.why.length > 0 && (
        <section className="why">
          <h2 className="sec-h why-h">Proč se to používá</h2>
          <Paragraphs items={lesson.why} />
        </section>
      )}

      {lesson.defense && lesson.defense.length > 0 && (
        <section className="defense">
          <h2 className="sec-h def-h">Jak se bránit</h2>
          <Paragraphs items={lesson.defense} />
        </section>
      )}

      {lesson.exercise && (
        <Exercise
          exercise={lesson.exercise}
          done={!!lp?.exerciseDone}
          onDone={() => progressStore.markExercise(lesson.id)}
        />
      )}

      {lesson.quiz && (
        <Quiz quiz={lesson.quiz} done={!!lp?.quizDone} onDone={() => progressStore.markQuiz(lesson.id)} />
      )}

      {lesson.furtherLinks && lesson.furtherLinks.length > 0 && (
        <section className="further">
          <h2 className="sec-h">Kam dál na trénink</h2>
          <ul className="further-list">
            {lesson.furtherLinks.map((l, i) => (
              <li key={i}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
                {l.note && <span className="further-note"> — {l.note}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
