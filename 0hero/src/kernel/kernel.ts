/* =========================================================================
   Integrace unkernel SDK (balíček `unkernel`, web unkernel.dev).
   Jádro = reálné Linuxové jádro ve WASM. Boot až po kliknutí uživatele.
   Verze SDK je zafixovaná v package.json (projekt je experimentální).
   ========================================================================= */

export interface SupportResult {
  ok: boolean
  problems: string[]
}

/** Minimální rozhraní VM handle, které v appce používáme. */
export interface KernelVM {
  onOutput?(cb: (bytes: Uint8Array) => void): (() => void) | void
  output?: ReadableStream<Uint8Array>
  write(data: string | Uint8Array): void | Promise<void>
  resize(cols: number, rows: number): void
  exec(
    file: string,
    args?: string[],
    opts?: Record<string, unknown>,
  ): Promise<{ stdout: Uint8Array | string; stderr: Uint8Array | string; exitCode: number }>
  spawn?(file: string, args?: string[], opts?: Record<string, unknown>): unknown
  stop?(): void | Promise<void>
  exited?: Promise<unknown>
}

const DEFAULT_DISTRO = '/distros/alpine.erofs'

let vmPromise: Promise<KernelVM> | null = null
let currentDistro = DEFAULT_DISTRO

/** Ověří podporu prohlížeče (vyžaduje JSPI). Volat před bootem. */
export async function checkKernelSupport(): Promise<SupportResult> {
  try {
    const web = await import('unkernel/web')
    const r = await web.checkSupport()
    return { ok: !!r.ok, problems: (r.problems as string[] | undefined) ?? [] }
  } catch (e) {
    return { ok: false, problems: [e instanceof Error ? e.message : String(e)] }
  }
}

export interface BootOptions {
  distro?: string
  /** Síť je ve výchozím stavu VYPNUTÁ (prompt §2). Cvičné cíle běží na 127.0.0.1 uvnitř VM. */
  net?: false
}

/** Nabootuje jádro (jen jednou). Vrací stejný handle při opakovaném volání. */
export function bootKernel(opts: BootOptions = {}): Promise<KernelVM> {
  if (vmPromise) return vmPromise
  currentDistro = opts.distro ?? DEFAULT_DISTRO

  vmPromise = (async () => {
    const web = await import('unkernel/web')
    // worker:false = běh na hlavním vlákně (stabilní). Worker režim je experimentální;
    // zapneme ho později jen při crossOriginIsolated. cpus:1 nevyžaduje SharedArrayBuffer.
    const vm = (await web.createKernel({
      distro: currentDistro,
      net: false,
      worker: false,
      cpus: 1,
    })) as unknown as KernelVM
    return vm
  })()

  return vmPromise
}

export function getBootedVM(): Promise<KernelVM> | null {
  return vmPromise
}

export function isBooted(): boolean {
  return vmPromise !== null
}

/** "Reset garáže" — zastaví VM a umožní čistý nový boot. */
export async function resetKernel(): Promise<void> {
  const p = vmPromise
  vmPromise = null
  if (!p) return
  try {
    const vm = await p
    await vm.stop?.()
  } catch {
    /* ignore */
  }
}
