import { useRef, useState } from 'react'
import { progressStore, useProgress } from '../state/progress'

/** Menu postupu: export/import JSON (§1), reset, přepínač „slušná mluva" (§8). */
export default function SettingsMenu() {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const progress = useProgress()

  function exportProgress() {
    try {
      const blob = new Blob([progressStore.exportJSON()], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = '0hero-postup.json'
      a.click()
      URL.revokeObjectURL(url)
      setMsg('Postup stažen.')
    } catch {
      setMsg('Export se nepovedl.')
    }
  }

  function importProgress(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const ok = progressStore.importJSON(String(reader.result))
      setMsg(ok ? 'Postup načten.' : 'Soubor nejde načíst.')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function reset() {
    if (confirm('Opravdu smazat celý postup? Tohle nevrátíš.')) {
      progressStore.reset()
      setMsg('Postup smazán.')
    }
  }

  const done = Object.values(progress.lessons).filter((l) => l.completedAt).length

  return (
    <div className="settings">
      <button className="btn-chip" onClick={() => setOpen((o) => !o)} aria-expanded={open} title="Postup a nastavení">
        ⚙
      </button>
      {open && (
        <>
          <div className="settings-backdrop" onClick={() => setOpen(false)} />
          <div className="settings-pop" role="menu">
            <div className="settings-row settings-stat">Hotovo lekcí: {done}</div>
            <button className="settings-item" onClick={exportProgress}>⭳ Exportovat postup (JSON)</button>
            <button className="settings-item" onClick={() => fileRef.current?.click()}>⭱ Importovat postup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importProgress} />
            <label className="settings-item settings-check">
              <input
                type="checkbox"
                checked={!!progress.settings.cleanLanguage}
                onChange={(e) => progressStore.setSetting('cleanLanguage', e.target.checked)}
              />
              Slušná mluva (mechanik)
            </label>
            <button className="settings-item settings-danger" onClick={reset}>⌫ Reset postupu</button>
            {msg && <div className="settings-msg">{msg}</div>}
          </div>
        </>
      )}
    </div>
  )
}
