import { useEffect, useMemo, useRef, useState } from 'react'
import Logo from './components/Logo'
import Garage from './components/Garage'
import LessonNav from './components/LessonNav'
import SettingsMenu from './components/SettingsMenu'
import LessonView from './lessons/LessonView'
import Roadmap from './roadmap/Roadmap'
import Mechanic from './mechanic/Mechanic'
import MusicPlayer from './music/MusicPlayer'
import PasswordTester from './password/PasswordTester'
import LicencePage from './components/LicencePage'
import { useMechanic } from './mechanic/MechanicContext'
import { findLesson, firstLessonId, isLessonLocked, isLevelUnlocked, lessonNeighbors, levels } from './content'
import { isLessonComplete, useProgress } from './state/progress'

type MobileTab = 'lekce' | 'terminal'
type View = 'mapa' | 'lekce' | 'heslo' | 'licence'

export default function App() {
  const [view, setView] = useState<View>('mapa')
  const [activeId, setActiveId] = useState<string>(() => firstLessonId())
  const [navOpen, setNavOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<MobileTab>('lekce')
  const progress = useProgress()
  const { say } = useMechanic()
  const greeted = useRef(false)

  useEffect(() => {
    if (greeted.current) return
    greeted.current = true
    const t = setTimeout(() => say('privitani'), 900)
    return () => clearTimeout(t)
  }, [say])

  const lesson = useMemo(() => findLesson(activeId), [activeId])
  const { prev, next } = useMemo(() => lessonNeighbors(activeId), [activeId])

  const level0 = levels[0]
  const l0Lessons = level0.modules.flatMap((m) => m.lessons)
  const l0Done = l0Lessons.filter((l) => isLessonComplete(progress, l)).length

  const level1 = levels[1]
  const l1Lessons = level1 ? level1.modules.flatMap((m) => m.lessons) : []
  const l1Done = l1Lessons.filter((l) => isLessonComplete(progress, l)).length
  const l1Unlocked = isLevelUnlocked(1, progress)

  const level2 = levels[2]
  const l2Lessons = level2 ? level2.modules.flatMap((m) => m.lessons) : []
  const l2Done = l2Lessons.filter((l) => isLessonComplete(progress, l)).length
  const l2Unlocked = isLevelUnlocked(2, progress)

  const l3Unlocked = isLevelUnlocked(3, progress)
  const heroUnlocked = isLevelUnlocked('hero', progress)

  // pochvala při odemčení nové úrovně
  const prevL1Unlocked = useRef(l1Unlocked)
  useEffect(() => {
    if (l1Unlocked && !prevL1Unlocked.current) {
      prevL1Unlocked.current = true
      setTimeout(() => say('nova_uroven'), 600)
    }
  }, [l1Unlocked, say])

  function go(id?: string) {
    if (!id) return
    const l = findLesson(id)
    if (l && isLessonLocked(l, progress)) return
    setActiveId(id)
    setView('lekce')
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
        <div className="header-right">
          <div className="view-toggle" role="tablist">
            <button className={view === 'mapa' ? 'active' : ''} onClick={() => setView('mapa')}>
              🗺 Mapa
            </button>
            <button className={view === 'lekce' ? 'active' : ''} onClick={() => setView('lekce')}>
              📖 Lekce
            </button>
            <button className={view === 'heslo' ? 'active' : ''} onClick={() => setView('heslo')}>
              🔒 Heslo
            </button>
          </div>
          <nav className="level-pills" aria-label="Úrovně">
            <span className="pill pill-active">
              0 · Poslíček <span className="pill-count">{l0Done}/{l0Lessons.length}</span>
            </span>
            <span className={`pill ${l1Unlocked ? 'pill-active' : 'pill-locked'}`}>
              1 · Řidič {l1Unlocked && <span className="pill-count">{l1Done}/{l1Lessons.length}</span>}
            </span>
            <span className={`pill ${l2Unlocked ? 'pill-active' : 'pill-locked'}`}>
              2 · Pravá ruka {l2Unlocked && <span className="pill-count">{l2Done}/{l2Lessons.length}</span>}
            </span>
            <span className={`pill ${l3Unlocked ? 'pill-active' : 'pill-locked'}`}>3 · Kápo</span>
            <span className={`pill pill-hero ${heroUnlocked ? '' : 'pill-locked'}`}>HERO</span>
          </nav>
          <SettingsMenu />
        </div>
      </header>

      <div className="deco-rule" />

      {view === 'mapa' && (
        <main className="app-main-map">
          <Roadmap activeId={activeId} onSelect={go} />
        </main>
      )}

      {view === 'heslo' && (
        <main className="app-main-map">
          <PasswordTester />
        </main>
      )}

      {view === 'licence' && (
        <main className="app-main-map">
          <LicencePage />
        </main>
      )}

      {view === 'lekce' && (
        <>
          <div className="mobile-tabs">
            <button className={`mtab ${mobileTab === 'lekce' ? 'active' : ''}`} onClick={() => setMobileTab('lekce')}>
              📖 Lekce
            </button>
            <button className={`mtab ${mobileTab === 'terminal' ? 'active' : ''}`} onClick={() => setMobileTab('terminal')}>
              ▸ Terminál
            </button>
          </div>

          <main className="app-main">
            <section className={`col-lesson panel ${mobileTab === 'lekce' ? 'mshow' : 'mhide'}`}>
              <div className="lesson-toolbar">
                <button className="btn btn-ghost" onClick={() => setNavOpen(true)}>☰ Osnova</button>
                <div className="lesson-nav-btns">
                  <button className="btn btn-ghost" onClick={() => go(prev?.id)} disabled={!prev}>← Předchozí</button>
                  <button className="btn btn-ghost" onClick={() => go(next?.id)} disabled={!next}>Další →</button>
                </div>
              </div>

              {lesson ? <LessonView key={lesson.id} lesson={lesson} /> : <p>Lekce nenalezena.</p>}

              <div className="lesson-foot-nav">
                {prev && <button className="foot-link" onClick={() => go(prev.id)}>← {prev.title}</button>}
                {next && <button className="foot-link right" onClick={() => go(next.id)}>{next.title} →</button>}
              </div>
            </section>

            <div className={`col-garage-wrap ${mobileTab === 'terminal' ? 'mshow' : 'mhide'}`}>
              <Garage />
            </div>
          </main>
        </>
      )}

      {navOpen && (
        <>
          <div className="nav-backdrop" onClick={() => setNavOpen(false)} />
          <LessonNav activeId={activeId} onSelect={go} onClose={() => setNavOpen(false)} />
        </>
      )}

      <Mechanic />
      <MusicPlayer />

      <footer className="app-footer">
        <div className="deco-rule" />
        <p className="disclaimer">Zkoušej jen na vlastních systémech nebo s písemným souhlasem.</p>
        <p className="disclaimer muted">Neoficiální projekt, bez vazby na OffSec, Kali Linux ani tvůrce her.</p>
        <button className="footer-link" onClick={() => setView('licence')}>Licence a kredity</button>
      </footer>
    </div>
  )
}
