import { useState } from 'react'
import { highlightCommand } from './highlight'
import { useGarage } from '../garage/GarageContext'
import type { CommandSnippet } from '../content/types'

/** Blok příkazu: zvýraznění + tlačítko „Vložit do terminálu" (bez Enteru, §6). */
export default function CommandLine({ snippet }: { snippet: CommandSnippet }) {
  const { pasteToTerminal, bootState } = useGarage()
  const [copied, setCopied] = useState(false)

  const insert = () => {
    pasteToTerminal(snippet.cmd)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.cmd)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      /* clipboard nedostupný */
    }
  }

  return (
    <div className="cmd-block">
      <div className="cmd-row">
        <code className="cmd-code mono">
          <span className="cmd-prompt">$ </span>
          {highlightCommand(snippet.cmd)}
        </code>
        <div className="cmd-actions">
          <button
            className="btn-chip"
            onClick={insert}
            disabled={bootState !== 'running'}
            title={bootState === 'running' ? 'Vloží příkaz do terminálu (Enter zmáčkni sám)' : 'Nejdřív nastartuj motor'}
          >
            ⎘ Vložit
          </button>
          <button className="btn-chip btn-chip-ghost" onClick={copy} title="Kopírovat">
            {copied ? '✓' : '⧉'}
          </button>
        </div>
      </div>
      {snippet.note && <div className="cmd-note">{snippet.note}</div>}
    </div>
  )
}
