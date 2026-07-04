import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, CheckSquare, Bell } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { CALENDAR } from '../data/mock'

const WEEK = ['日', '一', '二', '三', '四', '五', '六']
function dateFor(offset: number): Date {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + offset)
  return d
}

export default function Calendar(): JSX.Element {
  const [sel, setSel] = useState(0)
  const days = Array.from({ length: 10 }, (_, i) => i - 1) // 昨天 → 未来 8 天
  const dayEvents = CALENDAR.filter((e) => e.dayOffset === sel).sort((a, b) => a.hour - b.hour)

  const iconFor = (k: string) => (k === 'interview' ? Clock : k === 'task' ? CheckSquare : Bell)
  const colorFor = (k: string) => (k === 'interview' ? 'text-brand-600 bg-brand-50' : k === 'task' ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50')

  return (
    <Page wide>
      <PageHeader title="日历" sub="面试排期 · 待办 · 到点提醒" />

      {/* 周条 */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {days.map((off) => {
          const d = dateFor(off)
          const active = off === sel
          const count = CALENDAR.filter((e) => e.dayOffset === off).length
          return (
            <button
              key={off}
              onClick={() => setSel(off)}
              className={`relative flex w-14 shrink-0 flex-col items-center rounded-xl border py-2 transition-colors ${
                active ? 'border-brand-300 bg-brand-600 text-white' : 'border-ink-100 bg-white text-ink-600'
              }`}
            >
              <span className={`text-[10px] ${active ? 'text-white/80' : 'text-ink-400'}`}>周{WEEK[d.getDay()]}</span>
              <span className="text-lg font-bold">{d.getDate()}</span>
              {off === 0 && <span className={`text-[9px] ${active ? 'text-white/80' : 'text-brand-600'}`}>今天</span>}
              {count > 0 && <span className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${active ? 'bg-white' : 'bg-brand-500'}`} />}
            </button>
          )
        })}
      </div>

      {/* 当日事件 */}
      <div className="space-y-2">
        {dayEvents.length === 0 && <div className="card p-6 text-center text-sm text-ink-400">当天暂无安排</div>}
        {dayEvents.map((e, i) => {
          const Ic = iconFor(e.kind)
          return (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card flex items-center gap-3 p-3"
            >
              <div className={`grid h-10 w-10 place-items-center rounded-lg ${colorFor(e.kind)}`}>
                <Ic size={17} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium text-ink-800">{e.title}</div>
                {e.note && <div className="truncate text-[11px] text-ink-400">{e.note}</div>}
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-ink-700">
                  {String(e.hour).padStart(2, '0')}:{String(e.minute).padStart(2, '0')}
                </div>
                {e.done && <div className="text-[10px] text-emerald-600">已完成</div>}
              </div>
            </motion.div>
          )
        })}
      </div>
    </Page>
  )
}
