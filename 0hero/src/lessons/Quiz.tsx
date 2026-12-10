import { useState } from 'react'
import type { Quiz as QuizT } from '../content/types'
import { renderInline } from './inline'

export default function Quiz({
  quiz,
  done,
  onDone,
}: {
  quiz: QuizT
  done: boolean
  onDone: () => void
}) {
  // index vybrané odpovědi per otázka (null = nezodpovězeno)
  const [picked, setPicked] = useState<(number | null)[]>(() => quiz.questions.map(() => null))

  function pick(qi: number, ci: number) {
    const cur = picked[qi]
    // zamčeno jen když je otázka zodpovězena SPRÁVNĚ; po špatné odpovědi jde zkusit znovu
    if (cur !== null && quiz.questions[qi].choices[cur].correct) return
    const next = picked.slice()
    next[qi] = ci
    setPicked(next)
    const allCorrect = next.every((p, i) => p !== null && quiz.questions[i].choices[p].correct)
    if (allCorrect) onDone()
  }

  const answered = picked.filter((p) => p !== null).length
  const correct = picked.filter((p, i) => p !== null && quiz.questions[i].choices[p!].correct).length

  return (
    <section className="quiz">
      <div className="quiz-head">
        <h3 className="quiz-title">Kvíz</h3>
        <span className="quiz-score">
          {answered}/{quiz.questions.length} · {correct} správně
          {done && <span className="quiz-done"> ✓</span>}
        </span>
      </div>

      {quiz.questions.map((q, qi) => {
        const sel = picked[qi]
        return (
          <div key={qi} className="quiz-q">
            <div className="quiz-qtext">
              {qi + 1}. {renderInline(q.q)}
            </div>
            <div className="quiz-choices">
              {q.choices.map((c, ci) => {
                const isSel = sel === ci
                const answeredThis = sel !== null
                const solved = answeredThis && q.choices[sel].correct
                const state = solved
                  ? c.correct
                    ? 'correct'
                    : 'dim'
                  : answeredThis && isSel
                    ? 'wrong'
                    : ''
                return (
                  <button
                    key={ci}
                    className={`quiz-choice ${state} ${isSel ? 'picked' : ''}`}
                    onClick={() => pick(qi, ci)}
                    disabled={solved}
                  >
                    <span className="choice-mark">
                      {solved ? (c.correct ? '✓' : '·') : answeredThis && isSel ? '✕' : '○'}
                    </span>
                    <span className="choice-text">{renderInline(c.text)}</span>
                  </button>
                )
              })}
            </div>
            {sel !== null && (
              <div className={`quiz-explain ${q.choices[sel].correct ? 'ok' : 'no'}`}>
                {renderInline(q.choices[sel].explain)}
                {!q.choices[sel].correct && <span className="quiz-retry"> — zkus to znovu.</span>}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
