import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useMode } from './ModeContext'
import { CandidateDetailContent } from '../screens/CandidateDetail'

const Ctx = createContext<{ open: (id: string) => void; close: () => void }>({ open: () => {}, close: () => {} })

export function CandidatePanelProvider({ children }: { children: ReactNode }): JSX.Element {
  const [id, setId] = useState<string | null>(null)
  const { mode } = useMode()
  const open = useCallback((cid: string) => setId(cid), [])
  const close = useCallback(() => setId(null), [])

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {id && (
          <motion.div
            className="absolute inset-0 z-[80] flex bg-ink-950/40"
            style={{ justifyContent: mode === 'desktop' ? 'flex-end' : 'stretch' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full flex-col bg-white shadow-float"
              style={mode === 'desktop' ? { width: 400 } : { width: '100%' }}
              initial={mode === 'desktop' ? { x: 420 } : { y: '100%' }}
              animate={mode === 'desktop' ? { x: 0 } : { y: 0 }}
              exit={mode === 'desktop' ? { x: 420 } : { y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <button
                onClick={close}
                className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-ink-100 text-ink-500 hover:bg-ink-200"
              >
                <X size={16} />
              </button>
              <CandidateDetailContent id={id} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}

export function useCandidatePanel(): { open: (id: string) => void; close: () => void } {
  return useContext(Ctx)
}
