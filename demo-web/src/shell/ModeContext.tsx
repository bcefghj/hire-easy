import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Mode = 'desktop' | 'phone'

interface ModeCtx {
  mode: Mode
  setMode: (m: Mode) => void
  toggle: () => void
  autoByWidth: boolean
}

const Ctx = createContext<ModeCtx | null>(null)
const STORE_KEY = 'pinyi-demo-mode'

function detectDefault(): Mode {
  if (typeof window === 'undefined') return 'phone'
  return window.innerWidth >= 900 ? 'desktop' : 'phone'
}

export function ModeProvider({ children }: { children: ReactNode }): JSX.Element {
  // 初始：优先用户手动选择（localStorage），否则按窗口宽度自动
  const [mode, setModeState] = useState<Mode>(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY) as Mode | null
      if (saved === 'desktop' || saved === 'phone') return saved
    } catch {
      /* ignore */
    }
    return detectDefault()
  })
  const [autoByWidth, setAutoByWidth] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(STORE_KEY)
    } catch {
      return true
    }
  })

  // 未手动选择时，跟随窗口宽度自动切换
  useEffect(() => {
    if (!autoByWidth) return
    const onResize = (): void => setModeState(detectDefault())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [autoByWidth])

  const setMode = (m: Mode): void => {
    setModeState(m)
    setAutoByWidth(false)
    try {
      localStorage.setItem(STORE_KEY, m)
    } catch {
      /* ignore */
    }
  }

  const value = useMemo<ModeCtx>(
    () => ({ mode, setMode, toggle: () => setMode(mode === 'desktop' ? 'phone' : 'desktop'), autoByWidth }),
    [mode, autoByWidth]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useMode(): ModeCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('useMode must be used within ModeProvider')
  return c
}
