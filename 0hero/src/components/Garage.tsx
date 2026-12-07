import { useEffect, useRef } from 'react'
import TerminalView from '../terminal/TerminalView'
import { useGarage } from '../garage/GarageContext'
import { useMechanic } from '../mechanic/MechanicContext'

/** Pravý sloupec: garáž s terminálem. Jádro bootuje jen jednou a zůstává. */
export default function Garage() {
  const { support, bootState, bootError, vm, start, reset, registerTerminal } = useGarage()
  const { say } = useMechanic()
  const bootedSaid = useRef(false)
  const blocked = support && !support.ok

  useEffect(() => {
    if (bootState === 'running' && !bootedSaid.current) {
      bootedSaid.current = true
      say('boot')
    }
  }, [bootState, say])

  return (
    <section className="col-garage">
      <div className="garage-head">
        <span className="garage-label">GARÁŽ · terminál</span>
        {bootState === 'running' && (
          <button className="btn btn-ghost" onClick={() => void reset()} title="Zastaví a restartuje motor">
            ⟲ Reset garáže
          </button>
        )}
      </div>

      <div className="garage-body panel">
        {bootState === 'running' && vm ? (
          <TerminalView vm={vm} onReady={registerTerminal} />
        ) : (
          <div className="boot-cover">
            {blocked ? (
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
                  Lekce si můžeš číst i tak — jen bez živého terminálu. Zkus Chrome/Edge 137+,
                  Firefox 153+ nebo Safari 27+.
                </p>
              </div>
            ) : (
              <>
                <button
                  className="btn btn-primary btn-start"
                  onClick={() => void start()}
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
                {bootState === 'error' && <p className="boot-err">Chyba startu: {bootError}</p>}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
