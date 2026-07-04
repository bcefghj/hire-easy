import { NavLink, useLocation } from 'react-router-dom'
import { Sparkles, Settings, Plug } from 'lucide-react'
import { NAV_ITEMS } from '../data/constants'
import { Icon } from '../ui/Icon'

export function FlowNav(): JSX.Element {
  const loc = useLocation()
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-ink-100 bg-white">
      <div className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-ink-400">工作台</div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2 thin-scroll">
        {NAV_ITEMS.map((n) => {
          const active = loc.pathname.startsWith(n.path)
          return (
            <NavLink
              key={n.key}
              to={n.path}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                active ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-ink-50'
              }`}
            >
              <span className={active ? 'text-brand-600' : 'text-ink-400'}>
                <Icon name={n.icon} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-tight">{n.label}</span>
                <span className="block truncate text-xs text-ink-400">{n.desc}</span>
              </span>
            </NavLink>
          )
        })}
        <div className="mt-1 flex w-full items-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white">
          <Sparkles size={16} /> AI 技能中心
        </div>
      </nav>
      <div className="border-t border-ink-100 p-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">接入外部</div>
        <div className="flex w-full items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 text-sm text-ink-600">
          <Plug size={16} className="text-brand-600" />
          <span className="flex-1 text-left">接入外部渠道</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
        </div>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-ink-50'
            }`
          }
        >
          <Settings size={16} /> 设置（大模型 / 企业信息）
        </NavLink>
      </div>
    </aside>
  )
}
