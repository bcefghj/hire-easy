import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface ToastItem {
  id: number
  text: string
}
const Ctx = createContext<(text: string) => void>(() => {})

let seq = 0
export function ToastProvider({ children }: { children: ReactNode }): JSX.Element {
  const [items, setItems] = useState<ToastItem[]>([])
  const push = useCallback((text: string) => {
    const id = ++seq
    setItems((s) => [...s, { id, text }])
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 2200)
  }, [])

  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[999] flex flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              className="pointer-events-auto flex items-center gap-2 rounded-xl bg-ink-900/92 px-4 py-2.5 text-sm font-medium text-white shadow-float backdrop-blur"
            >
              <CheckCircle2 size={16} className="text-emerald-400" />
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}

export function useToast(): (text: string) => void {
  return useContext(Ctx)
}
