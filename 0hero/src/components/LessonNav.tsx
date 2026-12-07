import { isLevelUnlocked, levels } from '../content'
import { isLessonComplete, useProgress } from '../state/progress'

/** Osnova: úrovně → moduly → lekce, se stavem splnění a zámky. */
export default function LessonNav({
  activeId,
  onSelect,
  onClose,
}: {
  activeId: string
  onSelect: (id: string) => void
  onClose: () => void
}) {
  const progress = useProgress()

  return (
    <div className="nav-drawer" role="dialog" aria-label="Osnova lekcí">
      <div className="nav-drawer-head">
        <span className="nav-title">Osnova</span>
        <button className="btn-chip" onClick={onClose} aria-label="Zavřít">✕</button>
      </div>
      <div className="nav-scroll">
        {levels.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl.id, progress)
          return (
            <div key={String(lvl.id)} className={`nav-level ${unlocked ? '' : 'nav-level-locked'}`}>
              <div className="nav-level-head">
                <span className="nav-level-name">
                  {typeof lvl.id === 'number' ? `${lvl.id} · ` : ''}
                  {lvl.name} {!unlocked && <span className="lock-ico">🔒</span>}
                </span>
                <span className="nav-level-tag">{lvl.district}</span>
              </div>
              {!unlocked && <div className="nav-locked-note">Dokonči předchozí úroveň a tahle se odemkne.</div>}
              {lvl.modules.map((m) => (
                <div key={m.id} className="nav-module">
                  <div className="nav-module-title">{m.title}</div>
                  <ul className="nav-lessons">
                    {m.lessons.map((lesson) => {
                      const complete = isLessonComplete(progress, lesson)
                      const visited = !!progress.lessons[lesson.id]?.visited
                      return (
                        <li key={lesson.id}>
                          <button
                            className={`nav-lesson ${lesson.id === activeId ? 'active' : ''}`}
                            onClick={() => {
                              if (!unlocked) return
                              onSelect(lesson.id)
                              onClose()
                            }}
                            disabled={!unlocked}
                          >
                            <span className={`nav-dot ${complete ? 'done' : visited ? 'seen' : ''}`}>
                              {complete ? '✓' : unlocked ? '○' : '·'}
                            </span>
                            <span className="nav-lesson-title">{lesson.title}</span>
                            <span className="nav-lesson-min">{lesson.minutes}′</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )
        })}

        <div className="nav-locked">
          <div className="nav-locked-item">2 · Pravá ruka <span>· brzy</span></div>
          <div className="nav-locked-item">3 · Kápo <span>· brzy</span></div>
          <div className="nav-locked-item">HERO · závěrečná zakázka <span>· brzy</span></div>
        </div>
      </div>
    </div>
  )
}
