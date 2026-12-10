import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  bootKernel,
  checkKernelSupport,
  resetKernel,
  type KernelVM,
  type SupportResult,
} from '../kernel/kernel'
import type { TerminalApi } from '../terminal/TerminalView'

export type BootState = 'idle' | 'booting' | 'running' | 'error'

export interface CheckResult {
  ok: boolean
  stdout: string
  stderr: string
  code: number
}

interface GarageValue {
  support: SupportResult | null
  bootState: BootState
  bootError: string | null
  vm: KernelVM | null
  start: () => Promise<void>
  reset: () => Promise<void>
  registerTerminal: (api: TerminalApi | null) => void
  pasteToTerminal: (text: string) => void
  focusTerminal: () => void
  /** spustí shell skript ve VM a vrátí výsledek (pro auto-kontrolu cvičení) */
  runCheck: (script: string) => Promise<CheckResult>
}

const GarageContext = createContext<GarageValue | null>(null)

const dec = new TextDecoder()
function toStr(x: Uint8Array | string | undefined): string {
  if (x == null) return ''
  return typeof x === 'string' ? x : dec.decode(x)
}

export function GarageProvider({ children }: { children: ReactNode }) {
  const [support, setSupport] = useState<SupportResult | null>(null)
  const [bootState, setBootState] = useState<BootState>('idle')
  const [bootError, setBootError] = useState<string | null>(null)
  const [vm, setVm] = useState<KernelVM | null>(null)
  const termRef = useRef<TerminalApi | null>(null)

  useEffect(() => {
    let alive = true
    checkKernelSupport().then((s) => alive && setSupport(s))
    return () => {
      alive = false
    }
  }, [])

  const start = useCallback(async () => {
    setBootState((s) => (s === 'running' ? s : 'booting'))
    setBootError(null)
    try {
      const booted = await bootKernel()
      setVm(booted)
      setBootState('running')
    } catch (e) {
      setBootError(e instanceof Error ? e.message : String(e))
      setBootState('error')
    }
  }, [])

  const reset = useCallback(async () => {
    setBootState('idle')
    setVm(null)
    termRef.current = null
    await resetKernel()
  }, [])

  const registerTerminal = useCallback((api: TerminalApi | null) => {
    termRef.current = api
  }, [])

  const pasteToTerminal = useCallback((text: string) => {
    termRef.current?.paste(text)
  }, [])

  const focusTerminal = useCallback(() => {
    termRef.current?.focus()
  }, [])

  const runCheck = useCallback(
    async (script: string): Promise<CheckResult> => {
      if (!vm) return { ok: false, stdout: '', stderr: 'Motor neběží.', code: -1 }
      try {
        const r = await vm.exec('/bin/sh', ['-c', script])
        return {
          ok: r.exitCode === 0,
          stdout: toStr(r.stdout),
          stderr: toStr(r.stderr),
          code: r.exitCode,
        }
      } catch (e) {
        return { ok: false, stdout: '', stderr: e instanceof Error ? e.message : String(e), code: -1 }
      }
    },
    [vm],
  )

  const value = useMemo<GarageValue>(
    () => ({
      support,
      bootState,
      bootError,
      vm,
      start,
      reset,
      registerTerminal,
      pasteToTerminal,
      focusTerminal,
      runCheck,
    }),
    [support, bootState, bootError, vm, start, reset, registerTerminal, pasteToTerminal, focusTerminal, runCheck],
  )

  return <GarageContext.Provider value={value}>{children}</GarageContext.Provider>
}

export function useGarage(): GarageValue {
  const ctx = useContext(GarageContext)
  if (!ctx) throw new Error('useGarage musí být uvnitř <GarageProvider>')
  return ctx
}
