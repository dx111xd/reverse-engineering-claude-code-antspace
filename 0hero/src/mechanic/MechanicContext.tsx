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
import { mechanik, type Line, type MechEvent } from '../content/mechanik'
import { progressStore } from '../state/progress'

interface MechanicValue {
  line: Line | null
  text: string
  visible: boolean
  collapsed: boolean
  say: (event: MechEvent) => void
  toggleCollapsed: () => void
  dismiss: () => void
}

const MechanicContext = createContext<MechanicValue | null>(null)

const IDLE_MS = 70_000
const BUBBLE_MS = 7_000

export function MechanicProvider({ children }: { children: ReactNode }) {
  const [line, setLine] = useState<Line | null>(null)
  const [visible, setVisible] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const lastIndex = useRef<Partial<Record<MechEvent, number>>>({})
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => {
      doSay('necinnost')
    }, IDLE_MS)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const doSay = useCallback((event: MechEvent) => {
    const variants = mechanik[event]
    if (!variants || variants.length === 0) return
    // vyber jinou variantu než naposled
    let idx = Math.floor(Math.random() * variants.length)
    if (variants.length > 1 && idx === lastIndex.current[event]) {
      idx = (idx + 1) % variants.length
    }
    lastIndex.current[event] = idx
    setLine(variants[idx])
    setVisible(true)
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current)
    bubbleTimer.current = setTimeout(() => setVisible(false), BUBBLE_MS)
    // reset idle po každé promluvě
    if (idleTimer.current) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(() => doSay('necinnost'), IDLE_MS)
  }, [])

  const say = useCallback(
    (event: MechEvent) => {
      doSay(event)
    },
    [doSay],
  )

  // idle reset na aktivitu uživatele
  useEffect(() => {
    const onActivity = () => resetIdle()
    window.addEventListener('pointerdown', onActivity)
    window.addEventListener('keydown', onActivity)
    resetIdle()
    return () => {
      window.removeEventListener('pointerdown', onActivity)
      window.removeEventListener('keydown', onActivity)
      if (idleTimer.current) clearTimeout(idleTimer.current)
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current)
    }
  }, [resetIdle])

  const toggleCollapsed = useCallback(() => setCollapsed((c) => !c), [])
  const dismiss = useCallback(() => setVisible(false), [])

  // text s ohledem na „slušnou mluvu"
  const clean = !!progressStore.get().settings.cleanLanguage
  const text = line ? (clean && line.clean ? line.clean : line.text) : ''

  const value = useMemo<MechanicValue>(
    () => ({ line, text, visible, collapsed, say, toggleCollapsed, dismiss }),
    [line, text, visible, collapsed, say, toggleCollapsed, dismiss],
  )

  return <MechanicContext.Provider value={value}>{children}</MechanicContext.Provider>
}

export function useMechanic(): MechanicValue {
  const ctx = useContext(MechanicContext)
  if (!ctx) throw new Error('useMechanic musí být uvnitř <MechanicProvider>')
  return ctx
}
