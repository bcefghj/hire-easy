import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { type ReactNode } from 'react'

export function PageTransition({ children }: { children: ReactNode }): JSX.Element {
  const loc = useLocation()
  return (
    <motion.div
      key={loc.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}
