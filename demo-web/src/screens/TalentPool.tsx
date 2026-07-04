import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Sparkles, List, LayoutGrid, Columns3 } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { CANDIDATES } from '../data/mock'
import { STATUS_META, STATUS_ORDER } from '../data/constants'
import { Avatar, StatusTag } from '../ui/kit'
import { useCandidatePanel } from '../shell/CandidatePanel'
import type { Candidate } from '../data/types'

type View = 'list' | 'board' | 'gallery'
const AI_FILTERS = ['React', '运营', 'Java', '3-5 年经验', '本科以上', '一线城市']

export default function TalentPool(): JSX.Element {
  const panel = useCandidatePanel()
  const [q, setQ] = useState('')
  const [active, setActive] = useState<string | null>(null)
  const [view, setView] = useState<View>('list')

  const filtered = useMemo(() => {
    let list = [...CANDIDATES]
    const kw = (active ?? q).trim().toLowerCase()
    if (kw) {
      list = list.filter((c) => {
        const hay = (c.name + c.skills.join('') + c.jobTitle + c.city + c.education + c.years + '年').toLowerCase()
        if (kw.includes('3-5')) return c.years >= 3 && c.years <= 5
        if (kw.includes('本科')) return c.education === '本科' || c.education === '硕士'
        if (kw.includes('一线')) return ['北京', '上海', '深圳', '广州'].includes(c.city)
        return hay.includes(kw)
      })
    }
    return list.sort((a, b) => b.score - a.score)
  }, [q, active])

  return (
    <Page wide>
      <PageHeader title="人才库" sub={`共 ${CANDIDATES.length} 位候选人 · 按 AI 匹配分排序`} />

      {/* AI 筛选栏 */}
      <div className="card p-3">
        <div className="flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 focus-within:border-brand-400">
          <Sparkles size={15} className="text-brand-600" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(null)
            }}
            placeholder="用自然语言筛选，如「3 年 React 经验、本科以上」"
            className="flex-1 text-sm outline-none"
          />
          <Search size={15} className="text-ink-300" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {AI_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setActive((a) => (a === f ? null : f))
                setQ('')
              }}
              className={`chip transition-colors ${active === f ? 'bg-brand-600 text-white' : 'hover:bg-brand-50 hover:text-brand-700'}`}
            >
              {f}
            </button>
          ))}
        </div>
        {(active || q) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-xs text-brand-700">
            AI 筛选命中 <b>{filtered.length}</b> 人（按 JD 匹配分排序）
          </motion.div>
        )}
      </div>

      {/* 视图切换 */}
      <div className="flex justify-end gap-1">
        {(
          [
            ['list', List],
            ['board', Columns3],
            ['gallery', LayoutGrid]
          ] as [View, typeof List][]
        ).map(([v, Ic]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`grid h-8 w-8 place-items-center rounded-lg border ${view === v ? 'border-brand-300 bg-brand-50 text-brand-600' : 'border-ink-200 text-ink-400'}`}
          >
            <Ic size={15} />
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === 'list' && (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
            {filtered.map((c) => (
              <Row key={c.id} c={c} onClick={() => panel.open(c.id)} />
            ))}
          </motion.div>
        )}
        {view === 'board' && (
          <motion.div key="board" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {STATUS_ORDER.map((s) => {
              const col = filtered.filter((c) => c.status === s)
              return (
                <div key={s} className="w-56 shrink-0">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
                    <span className="h-2 w-2 rounded-full" style={{ background: STATUS_META[s].dot }} />
                    {STATUS_META[s].label}
                    <span className="text-ink-400">{col.length}</span>
                  </div>
                  <div className="space-y-2">
                    {col.map((c) => (
                      <button key={c.id} onClick={() => panel.open(c.id)} className="card w-full p-2.5 text-left hover:border-brand-200">
                        <div className="flex items-center gap-2">
                          <Avatar name={c.name} color={c.avatarColor} size={30} />
                          <span className="truncate text-sm font-medium text-ink-800">{c.name}</span>
                          <span className="ml-auto text-sm font-bold text-brand-600">{c.score}</span>
                        </div>
                        <div className="mt-1 truncate text-[11px] text-ink-400">{c.jobTitle}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}
        {view === 'gallery' && (
          <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {filtered.map((c) => (
              <button key={c.id} onClick={() => panel.open(c.id)} className="card p-3 text-center hover:border-brand-200">
                <div className="mx-auto">
                  <Avatar name={c.name} color={c.avatarColor} size={48} />
                </div>
                <div className="mt-2 truncate text-sm font-medium text-ink-800">{c.name}</div>
                <div className="truncate text-[11px] text-ink-400">{c.jobTitle}</div>
                <div className="mt-1 text-lg font-bold text-brand-600">{c.score}</div>
                <div className="mt-1 flex justify-center">
                  <StatusTag status={c.status} />
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}

function Row({ c, onClick }: { c: Candidate; onClick: () => void }): JSX.Element {
  return (
    <button onClick={onClick} className="card flex w-full items-center gap-3 p-2.5 text-left transition-colors hover:border-brand-200 hover:bg-brand-50/30">
      <Avatar name={c.name} color={c.avatarColor} size={40} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium text-ink-800">{c.name}</span>
          <StatusTag status={c.status} />
        </div>
        <div className="truncate text-[11px] text-ink-400">
          {c.jobTitle} · {c.currentCompany} · {c.years} 年 · {c.city}
        </div>
        <div className="mt-1 flex flex-wrap gap-1">
          {c.skills.slice(0, 3).map((s) => (
            <span key={s} className="chip py-0 text-[10px]">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="text-right">
        <div className="text-lg font-bold text-brand-600">{c.score}</div>
        <div className="text-[10px] text-ink-400">匹配</div>
      </div>
    </button>
  )
}
