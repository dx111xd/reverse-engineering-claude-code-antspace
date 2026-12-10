import { useEffect, useRef, useState } from 'react'
import type { Exercise as ExerciseT } from '../content/types'
import { useGarage } from '../garage/GarageContext'
import { useMechanic } from '../mechanic/MechanicContext'
import { Paragraphs } from './inline'
import CommandLine from './CommandLine'

type Status = 'idle' | 'checking' | 'pass' | 'fail'

export default function Exercise({
  exercise,
  done,
  onDone,
}: {
  exercise: ExerciseT
  done: boolean
  onDone: (id: string) => void
}) {
  const { bootState, vm, start, reset, runCheck } = useGarage()
  const { say } = useMechanic()
  const [status, setStatus] = useState<Status>(done ? 'pass' : 'idle')
  const [message, setMessage] = useState<string>('')
  const [hintLevel, setHintLevel] = useState(0)
  // sleduj, pro který VM už setup proběhl (reset motoru = nový VM → setup znovu)
  const setupForVm = useRef<unknown>(null)

  const running = bootState === 'running'

  // seed cvičného prostředí: po startu motoru a znovu po resetu (nový VM)
  useEffect(() => {
    if (!running || !vm || !exercise.setup || setupForVm.current === vm) return
    const target = vm
    void runCheck(exercise.setup).then(() => {
      setupForVm.current = target
    })
  }, [running, vm, exercise.setup, runCheck])

  async function check() {
    if (!running) {
      await start()
      return
    }
    setStatus('checking')
    setMessage('')
    const r = await runCheck(exercise.check)
    if (r.ok) {
      setStatus('pass')
      setMessage(exercise.successMessage)
      onDone(exercise.id)
      say('spravne')
    } else {
      setStatus('fail')
      setMessage(
        r.code === -1
          ? 'Motor neběží nebo kontrola selhala. Nastartuj motor a zkus to znovu.'
          : 'Ještě ne. Mrkni na nápovědu a zkontroluj příkaz.',
      )
      say('chyba')
    }
  }

  return (
    <section className={`exercise ${status}`}>
      <div className="ex-head">
        <h3 className="ex-title">
          <span className="ex-ico">▸</span> Úkol v garáži: {exercise.title}
        </h3>
        {exercise.simulated && <span className="sim-badge" title="Tento nástroj tu reálně neběží">SIMULACE</span>}
        {status === 'pass' && <span className="ex-pass-badge">✓ splněno</span>}
      </div>

      <div className="ex-brief">
        <Paragraphs items={exercise.brief} />
      </div>

      {exercise.commands && exercise.commands.length > 0 && (
        <div className="ex-cmds">
          {exercise.commands.map((c, i) => (
            <CommandLine key={i} snippet={c} />
          ))}
        </div>
      )}

      <div className="ex-controls">
        <button className="btn btn-primary" onClick={check} disabled={status === 'checking'}>
          {!running ? '▸ Nastartovat motor' : status === 'checking' ? 'Kontroluju…' : '✓ Zkontrolovat splnění'}
        </button>
        {hintLevel < exercise.hints.length && (
          <button
            className="btn btn-ghost"
            onClick={() => {
              setHintLevel((h) => h + 1)
              say('napoveda')
            }}
          >
            ? Nápověda{exercise.hints.length > 1 ? ` (${hintLevel + 1}/${exercise.hints.length})` : ''}
          </button>
        )}
        {running && (
          <button className="btn btn-ghost" onClick={() => void reset()} title="Zastaví a restartuje virtuál">
            ⟲ Reset garáže
          </button>
        )}
      </div>

      {hintLevel > 0 && (
        <div className="ex-hints">
          {exercise.hints.slice(0, hintLevel).map((h, i) => (
            <div key={i} className="hint">
              <span className="hint-ico">💡</span> {h}
            </div>
          ))}
        </div>
      )}

      {message && (
        <div className={`ex-msg ${status}`} role="status">
          {message}
        </div>
      )}
    </section>
  )
}
