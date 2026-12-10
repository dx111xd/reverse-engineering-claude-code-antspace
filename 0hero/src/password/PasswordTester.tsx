import { useMemo, useState } from 'react'
import { analyze, type Analysis } from './strength'
import { useMechanic } from '../mechanic/MechanicContext'
import './password.css'

const LEVEL_LABEL = { slabe: 'Slabé', stredni: 'Střední', silne: 'Silné' } as const
const LEVEL_EVENT = { slabe: 'heslo_slabe', stredni: 'heslo_stredni', silne: 'heslo_silne' } as const

export default function PasswordTester() {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [evaluated, setEvaluated] = useState(false)
  const { say } = useMechanic()

  const result: Analysis | null = useMemo(() => (pw ? analyze(pw) : null), [pw])

  function evaluate() {
    if (!result) return
    setEvaluated(true)
    say(LEVEL_EVENT[result.level])
  }

  const czTips = useMemo(() => tips(pw, result), [pw, result])

  return (
    <div className="pwtest panel">
      <h1 className="pwtest-title">Test hesla</h1>
      <p className="pwtest-lead">
        Vymysli heslo a podívej se, jak dlouho by trvalo ho prolomit. Mechanik ti pak řekne, co si o něm myslí.
      </p>

      <div className="pwtest-warn">
        ⚠ <strong>Nezadávej své skutečné heslo.</strong> Vymysli nějaké na zkoušku.
      </div>

      <div className="pwtest-inputrow">
        <input
          className="pwtest-input mono"
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={(e) => {
            setPw(e.target.value)
            setEvaluated(false)
          }}
          placeholder="napiš zkušební heslo…"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Zkušební heslo"
        />
        <button className="btn-chip" onClick={() => setShow((s) => !s)} aria-label="Zobrazit heslo">
          {show ? '🙈' : '👁'}
        </button>
      </div>

      {result && (
        <>
          <div className={`pwtest-meter lvl-${result.level}`}>
            <div className="meter-track">
              <div className="meter-fill" style={{ width: `${((result.score + 1) / 5) * 100}%` }} />
            </div>
            <span className="meter-label">{LEVEL_LABEL[result.level]}</span>
          </div>

          <table className="pwtest-table">
            <thead>
              <tr>
                <th>Scénář</th>
                <th>Odhad doby</th>
              </tr>
            </thead>
            <tbody>
              {result.scenarios.map((s) => (
                <tr key={s.key}>
                  <td>
                    <div className="sc-label">{s.label}</div>
                    <div className="sc-assume">{s.assume}</div>
                  </td>
                  <td className="sc-time">{s.pretty}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pwtest-estimate">
            Jde o <strong>odhad</strong> — skutečná doba závisí na způsobu uložení hesla a výkonu útočníka.
            Rychlosti výše jsou jen typické předpoklady.
          </p>
        </>
      )}

      <div className="pwtest-controls">
        <button className="btn btn-primary" onClick={evaluate} disabled={!pw}>
          ✓ Vyhodnotit a zeptat se Franty
        </button>
      </div>

      {evaluated && czTips.length > 0 && (
        <div className="pwtest-tips">
          <strong>Jak heslo zlepšit:</strong>
          <ul>
            {czTips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="pwtest-privacy">
        🔒 Heslo zůstává jen ve tvém prohlížeči — nikam se neposílá, neukládá, neloguje ani nedostane do
        žádné analytiky.
      </p>
    </div>
  )
}

function tips(pw: string, r: Analysis | null): string[] {
  if (!pw || !r) return []
  const out: string[] = []
  if (pw.length < 12) out.push('Udělej ho delší — ideálně 12+ znaků. Délka pomáhá nejvíc.')
  if (!/[A-Z]/.test(pw) || !/[a-z]/.test(pw)) out.push('Míchej velká a malá písmena.')
  if (!/[0-9]/.test(pw)) out.push('Přidej číslice (ale ne jen „1" na konec).')
  if (!/[^A-Za-z0-9]/.test(pw)) out.push('Přidej speciální znak (!, ?, #, …).')
  if (r.score >= 3) out.push('Nejlepší je dlouhá „passfráze" — pár náhodných slov za sebou.')
  if (r.level === 'slabe') out.push('Vyhni se běžným slovům, jménům, datům a klávesovým vzorům (qwerty, 12345).')
  return out.slice(0, 5)
}
