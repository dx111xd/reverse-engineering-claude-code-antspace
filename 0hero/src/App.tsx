import { useEffect, useRef, useState } from 'react'
import Logo from './components/Logo'
import TerminalView, { type TerminalApi } from './terminal/TerminalView'
import {
  bootKernel,
  checkKernelSupport,
  resetKernel,
  type KernelVM,
  type SupportResult,
} from './kernel/kernel'

type BootState = 'idle' | 'booting' | 'running' | 'error'

export default function App() {
  const [support, setSupport] = useState<SupportResult | null>(null)
  const [bootState, setBootState] = useState<BootState>('idle')
  const [vm, setVm] = useState<KernelVM | null>(null)
  const [bootError, setBootError] = useState<string | null>(null)
  const termApi = useRef<TerminalApi | null>(null)

  useEffect(() => {
    let alive = true
    checkKernelSupport().then((s) => alive && setSupport(s))
    return () => {
      alive = false
    }
  }, [])

  async function startEngine() {
    setBootState('booting')
    setBootError(null)
    try {
      const booted = await bootKernel()
      setVm(booted)
      setBootState('running')
    } catch (e) {
      setBootError(e instanceof Error ? e.message : String(e))
      setBootState('error')
    }
  }

  async function resetGarage() {
    setBootState('idle')
    setVm(null)
    termApi.current = null
    await resetKernel()
  }

  const supportBlocked = support && !support.ok

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <Logo size={30} />
          <span className="brand-sub">učebnice pentestingu · noir garáž</span>
        </div>
        <nav className="level-pills" aria-label="Úrovně">
          <span className="pill pill-active">0 · Poslíček</span>
          <span className="pill pill-locked">1 · Řidič</span>
          <span className="pill pill-locked">2 · Pravá ruka</span>
          <span className="pill pill-locked">3 · Kápo</span>
          <span className="pill pill-hero">HERO</span>
        </nav>
      </header>

      <div className="deco-rule" />

      <main className="app-main">
        {/* levý sloupec — lekce / úvod (zatím úvodní karta) */}
        <section className="col-lesson panel">
          <h1 className="lesson-title">Vítej v garáži, Tommy.</h1>
          <p className="lede">
            Tohle není hra. Za tím terminálem vpravo běží <strong>skutečný Linux</strong> —
            opravdové jádro přímo v prohlížeči. Žádná atrapa. Co napíšeš, to se fakt stane.
          </p>
          <p>
            Projedeme to spolu od úplných základů až po kompletní test cvičného stroje.
            Síť je schválně vypnutá — všechno cvičíme bezpečně uvnitř téhle garáže, na{' '}
            <code>127.0.0.1</code>. Nikdy ne na cizím.
          </p>

          <div className="note note-brass">
            <strong>Jak to funguje:</strong> klikni na <em>Nastartovat motor</em>. Poprvé se
            stáhne jádro (jednorázově, pak z cache). Pak dostaneš živý shell.
          </div>

          <details className="tech">
            <summary>Technické detaily prostředí</summary>
            <ul>
              <li>Jádro: unkernel (reálný Linux ve WASM), distro Alpine 3.24 (aarch64).</li>
              <li>Vyžaduje JSPI — Chrome/Edge 137+, Firefox 153+, Safari 27+/iOS 27.</li>
              <li>Síť vypnutá. Cvičné cíle běží na loopbacku uvnitř virtuálu.</li>
            </ul>
          </details>
        </section>

        {/* pravý sloupec — garáž s terminálem */}
        <section className="col-garage">
          <div className="garage-head">
            <span className="garage-label">GARÁŽ · terminál</span>
            {bootState === 'running' && (
              <button className="btn btn-ghost" onClick={resetGarage} title="Zastaví a restartuje motor">
                ⟲ Reset garáže
              </button>
            )}
          </div>

          <div className="garage-body panel">
            {bootState !== 'running' && (
              <div className="boot-cover">
                {supportBlocked ? (
                  <div className="boot-blocked">
                    <div className="boot-ico">⚠</div>
                    <h2>Motor tu nenastartuje</h2>
                    <p>Tenhle prohlížeč nepodporuje potřebnou technologii (JSPI).</p>
                    <ul className="problems">
                      {support!.problems.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                    <p className="muted">
                      Lekce si můžeš číst i tak — jen bez živého terminálu. Zkus Chrome 137+ na
                      Androidu nebo desktopu.
                    </p>
                  </div>
                ) : (
                  <>
                    <button
                      className="btn btn-primary btn-start"
                      onClick={startEngine}
                      disabled={bootState === 'booting' || support === null}
                    >
                      {bootState === 'booting' ? 'Startuju motor…' : '▸ Nastartovat motor'}
                    </button>
                    <p className="boot-hint">
                      {support === null
                        ? 'Kontroluju prohlížeč…'
                        : bootState === 'booting'
                          ? 'Stahuju jádro a bootuju Linux…'
                          : 'Poprvé ~8–10 MB, pak z cache. Boot do pár set milisekund.'}
                    </p>
                    {bootState === 'error' && (
                      <p className="boot-err">Chyba startu: {bootError}</p>
                    )}
                  </>
                )}
              </div>
            )}

            {bootState === 'running' && vm && (
              <TerminalView
                vm={vm}
                onReady={(api) => {
                  termApi.current = api
                }}
              />
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <div className="deco-rule" />
        <p className="disclaimer">
          Zkoušej jen na vlastních systémech nebo s písemným souhlasem.
        </p>
        <p className="disclaimer muted">
          Neoficiální projekt, bez vazby na OffSec, Kali Linux ani tvůrce her.
        </p>
      </footer>
    </div>
  )
}
