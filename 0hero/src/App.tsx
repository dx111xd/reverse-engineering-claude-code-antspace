import { useMemo, useState } from 'react'
import Logo from './components/Logo'
import Garage from './components/Garage'
import LessonNav from './components/LessonNav'
import LessonView from './lessons/LessonView'
import { findLesson, firstLessonId, lessonNeighbors, levels } from './content'
import { isLessonComplete, useProgress } from './state/progress'

type MobileTab = 'lekce' | 'terminal'

export default function App() {
  const [activeId, setActiveId] = useState<string>(() => firstLessonId())
  const [navOpen, setNavOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<MobileTab>('lekce')
  const progress = useProgress()

  const lesson = useMemo(() => findLesson(activeId), [activeId])
  const { prev, next } = useMemo(() => lessonNeighbors(activeId), [activeId])

  // počet hotových lekcí Úrovně 0 (pro pilulku)
  const level0 = levels[0]
  const l0Lessons = level0.modules.flatMap((m) => m.lessons)
  const l0Done = l0Lessons.filter((l) => isLessonComplete(progress, l)).length

  function go(id?: string) {
    if (!id) return
    setActiveId(id)
    setMobileTab('lekce')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <Logo size={30} />
          <span className="brand-sub">učebnice pentestingu · noir garáž</span>
        </div>
        <nav className="level-pills" aria-label="Úrovně">
          <span className="pill pill-active">
            0 · Poslíček <span className="pill-count">{l0Done}/{l0Lessons.length}</span>
          </span>
          <span className="pill pill-locked">1 · Řidič</span>
          <span className="pill pill-locked">2 · Pravá ruka</span>
          <span className="pill pill-locked">3 · Kápo</span>
          <span className="pill pill-hero">HERO</span>
        </nav>
      </header>

      <div className="deco-rule" />

      {/* mobilní záložky */}
      <div className="mobile-tabs">
        <button
          className={`mtab ${mobileTab === 'lekce' ? 'active' : ''}`}
          onClick={() => setMobileTab('lekce')}
        >
          📖 Lekce
        </button>
        <button
          className={`mtab ${mobileTab === 'terminal' ? 'active' : ''}`}
          onClick={() => setMobileTab('terminal')}
        >
          ▸ Terminál
        </button>
      </div>

      <main className="app-main">
        <section className={`col-lesson panel ${mobileTab === 'lekce' ? 'mshow' : 'mhide'}`}>
          <div className="lesson-toolbar">
            <button className="btn btn-ghost" onClick={() => setNavOpen(true)}>
              ☰ Osnova
            </button>
            <div className="lesson-nav-btns">
              <button className="btn btn-ghost" onClick={() => go(prev?.id)} disabled={!prev}>
                ← Předchozí
              </button>
              <button className="btn btn-ghost" onClick={() => go(next?.id)} disabled={!next}>
                Další →
              </button>
            </div>
          </div>

          {lesson ? <LessonView lesson={lesson} /> : <p>Lekce nenalezena.</p>}

          <div className="lesson-foot-nav">
            {prev && (
              <button className="foot-link" onClick={() => go(prev.id)}>
                ← {prev.title}
              </button>
            )}
            {next && (
              <button className="foot-link right" onClick={() => go(next.id)}>
                {next.title} →
              </button>
            )}
          </div>
        </section>

        <div className={`col-garage-wrap ${mobileTab === 'terminal' ? 'mshow' : 'mhide'}`}>
          <Garage />
        </div>
      </main>

      {navOpen && (
        <>
          <div className="nav-backdrop" onClick={() => setNavOpen(false)} />
          <LessonNav activeId={activeId} onSelect={go} onClose={() => setNavOpen(false)} />
        </>
      )}

      <footer className="app-footer">
        <div className="deco-rule" />
        <p className="disclaimer">Zkoušej jen na vlastních systémech nebo s písemným souhlasem.</p>
        <p className="disclaimer muted">
          Neoficiální projekt, bez vazby na OffSec, Kali Linux ani tvůrce her.
        </p>
      </footer>
    </div>
  )
}
