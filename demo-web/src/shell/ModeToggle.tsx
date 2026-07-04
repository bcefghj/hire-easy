import { Monitor, Smartphone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useMode } from './ModeContext'

// 悬浮切换按钮：默认按窗口宽度自动定模式，点此手动切换（记忆到 localStorage）
export function ModeToggle(): JSX.Element {
  const { mode, toggle } = useMode()
  const toPhone = mode === 'desktop'
  return (
    <motion.button
      onClick={toggle}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-3 top-3 z-[900] flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink-700 shadow-card backdrop-blur transition-colors hover:border-brand-300 hover:text-brand-700"
      title={toPhone ? '切换到手机版' : '切换到电脑版'}
    >
      {toPhone ? <Smartphone size={14} className="text-brand-600" /> : <Monitor size={14} className="text-brand-600" />}
      切到{toPhone ? '手机版' : '电脑版'}
    </motion.button>
  )
}
