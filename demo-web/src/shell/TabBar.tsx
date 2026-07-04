import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PHONE_TABS } from '../data/constants'
import { Icon } from '../ui/Icon'

export function TabBar(): JSX.Element {
  const loc = useLocation()
  const nav = useNavigate()
  return (
    <nav className="safe-b flex shrink-0 items-stretch border-t border-ink-100 bg-white/95 backdrop-blur">
      {PHONE_TABS.map((t) => {
        const active = loc.pathname.startsWith(t.path)
        return (
          <button
            key={t.key}
            onClick={() => nav(t.path)}
            className="relative flex flex-1 flex-col items-center gap-0.5 py-2 active:scale-95"
          >
            {active && (
              <motion.span
                layoutId="tab-ind"
                className="absolute -top-px h-0.5 w-8 rounded-full bg-brand-600"
                transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              />
            )}
            <Icon name={t.icon} size={20} className={active ? 'text-brand-600' : 'text-ink-400'} />
            <span className={`text-[10px] ${active ? 'font-semibold text-brand-700' : 'text-ink-400'}`}>{t.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
