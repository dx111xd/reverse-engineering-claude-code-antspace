import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import { WebLinksAddon } from '@xterm/addon-web-links'
import '@xterm/xterm/css/xterm.css'
import { noirXtermTheme } from './xtermTheme'
import type { KernelVM } from '../kernel/kernel'
import './terminal.css'

interface Props {
  vm: KernelVM
  /** externí ref na API pro vkládání příkazů z lekcí ("Vložit do terminálu") */
  onReady?: (api: TerminalApi) => void
}

export interface TerminalApi {
  /** vloží text do terminálu (bez automatického Enteru — prompt §6) */
  paste: (text: string) => void
  focus: () => void
}

export default function TerminalView({ vm, onReady }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const term = new Terminal({
      theme: noirXtermTheme,
      allowTransparency: true,
      fontFamily: "var(--font-mono)",
      fontSize: 13.5,
      lineHeight: 1.25,
      letterSpacing: 0,
      cursorBlink: true,
      cursorStyle: 'bar',
      scrollback: 5000,
      convertEol: false,
      macOptionIsMeta: true,
    })
    const fit = new FitAddon()
    term.loadAddon(fit)
    term.loadAddon(new WebLinksAddon())
    term.open(host)

    const safeFit = () => {
      try {
        fit.fit()
        vm.resize(term.cols, term.rows)
      } catch {
        /* layout not ready yet */
      }
    }
    // první fit po vykreslení
    requestAnimationFrame(safeFit)

    // Výstup konzole: vm.output přehraje vše od bootu a pak živě.
    let cancelled = false
    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined
    let unsubscribe: (() => void) | void
    ;(async () => {
      if (vm.output && typeof vm.output.getReader === 'function') {
        reader = vm.output.getReader()
        try {
          while (!cancelled) {
            const { value, done } = await reader.read()
            if (done) break
            if (value) term.write(value)
          }
        } catch {
          /* stream closed / lock uvolněn */
        } finally {
          try {
            reader?.releaseLock()
          } catch {
            /* noop */
          }
        }
      } else if (vm.onOutput) {
        unsubscribe = vm.onOutput((bytes) => term.write(bytes))
      }
    })()

    // Vstup z klávesnice → do VM
    const dataSub = term.onData((d) => {
      void vm.write(d)
    })

    const onWinResize = () => safeFit()
    window.addEventListener('resize', onWinResize)
    const ro = new ResizeObserver(() => safeFit())
    ro.observe(host)

    const api: TerminalApi = {
      paste: (text: string) => {
        // bez automatického Enteru
        void vm.write(text)
        term.focus()
      },
      focus: () => term.focus(),
    }
    onReady?.(api)

    return () => {
      cancelled = true
      // uvolni reader, ať po remountu (např. přepnutí mapa↔lekce) jde stream znovu otevřít
      try {
        reader?.releaseLock()
      } catch {
        /* noop */
      }
      dataSub.dispose()
      unsubscribe?.()
      window.removeEventListener('resize', onWinResize)
      ro.disconnect()
      term.dispose()
    }
    // vm je singleton; chceme zapojit jen jednou
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vm])

  return <div className="term-host" ref={hostRef} aria-label="Terminál (reálný Linux)" role="group" />
}
