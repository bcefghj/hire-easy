import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plug, Sparkles, ChevronRight } from 'lucide-react'
import { Page } from '../ui/Page'
import { NAV_ITEMS } from '../data/constants'
import { Icon } from '../ui/Icon'

// 手机端「更多」：承载底部 Tab 之外的全部模块（对齐电脑版左导航）
const MORE_KEYS = ['browser', 'mdt', 'knowledge', 'interview', 'calendar', 'report', 'brain', 'poster']

export default function More(): JSX.Element {
  const nav = useNavigate()
  const items = NAV_ITEMS.filter((n) => MORE_KEYS.includes(n.key))

  return (
    <Page>
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 p-4 text-white">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/20 text-lg font-bold">聘</div>
          <div>
            <div className="text-sm font-semibold">聘易 HireEasy</div>
            <div className="text-[11px] text-white/80">AI-Native 招聘工作台</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((n, i) => (
          <motion.button
            key={n.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => nav(n.path)}
            className="card flex flex-col items-start gap-2 p-3 text-left hover:border-brand-200"
          >
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <Icon name={n.icon} size={20} />
            </div>
            <div>
              <div className="text-sm font-medium text-ink-800">{n.label}</div>
              <div className="text-[11px] text-ink-400">{n.desc}</div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="space-y-2">
        <button className="card flex w-full items-center gap-3 p-3 text-left">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
            <Sparkles size={18} />
          </div>
          <span className="flex-1 text-sm font-medium text-ink-800">AI 技能中心</span>
          <ChevronRight size={16} className="text-ink-300" />
        </button>
        <button className="card flex w-full items-center gap-3 p-3 text-left">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
            <Plug size={18} />
          </div>
          <span className="flex-1 text-sm font-medium text-ink-800">接入外部渠道</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
          </span>
        </button>
        <button onClick={() => nav('/settings')} className="card flex w-full items-center gap-3 p-3 text-left">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-ink-100 text-ink-500">
            <Icon name="Settings" size={18} />
          </div>
          <span className="flex-1 text-sm font-medium text-ink-800">设置</span>
          <ChevronRight size={16} className="text-ink-300" />
        </button>
      </div>
    </Page>
  )
}
