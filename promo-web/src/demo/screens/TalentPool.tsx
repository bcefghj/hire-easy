import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CANDIDATES, STATUS_LABEL, type CandidateStatus, jobById } from '../../data/mock'
import { Screen } from '../DemoShell'
import { Avatar, Card, ScoreBadge, StatusPill, Tag } from '../components/ui'

const FILTERS: (CandidateStatus | 'all' | 'qualified')[] = ['all', 'qualified', 'new', 'screening', 'shortlisted', 'interview', 'offer', 'hired']
const FILTER_LABEL: Record<string, string> = { all: '全部', qualified: '达标 ≥80', ...STATUS_LABEL }

export default function TalentPool() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<string>('all')
  const [view, setView] = useState<'list' | 'grid'>('list')

  const list = useMemo(() => {
    return CANDIDATES.filter((c) => {
      if (q && !(c.name.includes(q) || c.skills.some((s) => s.toLowerCase().includes(q.toLowerCase())) || c.currentTitle.includes(q))) return false
      if (filter === 'qualified') return c.score >= 80
      if (filter !== 'all' && c.status !== filter) return false
      return true
    })
  }, [q, filter])

  return (
    <Screen
      title="人才库"
      right={
        <button onClick={() => setView(view === 'list' ? 'grid' : 'list')} className="text-[11px] px-2 py-1 rounded-full bg-white/15">
          {view === 'list' ? '画廊' : '列表'}
        </button>
      }
    >
      <div className="sticky top-0 -mt-1 pb-2 bg-[#F5F7FB] z-10">
        <div className="flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-card">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4-4" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索姓名 / 技能 / 职位，如 React"
            className="flex-1 text-sm outline-none bg-transparent"
          />
        </div>
        <div className="flex gap-1.5 mt-2 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-3 py-1 rounded-full text-[12px] ${filter === f ? 'bg-brand text-white' : 'bg-white text-slate-500'}`}
            >
              {FILTER_LABEL[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="text-[11px] text-slate-400 mt-1 mb-2">共 {list.length} 位候选人</div>

      {view === 'list' ? (
        <div className="space-y-2">
          {list.map((c) => {
            const job = jobById(c.jobId)
            return (
              <Link key={c.id} to={`/demo/candidate/${c.id}`}>
                <Card className="p-3 active:scale-[0.99] transition">
                  <div className="flex items-center gap-3">
                    <Avatar name={c.name} hue={c.avatarHue} size={42} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{c.name}</span>
                        <StatusPill status={c.status} />
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {job?.title} · {c.years}年 · {c.education} · {c.source}
                      </div>
                    </div>
                    <ScoreBadge score={c.score} />
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {c.skills.slice(0, 4).map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {list.map((c) => (
            <Link key={c.id} to={`/demo/candidate/${c.id}`}>
              <Card className="p-3 flex flex-col items-center text-center active:scale-[0.98] transition">
                <Avatar name={c.name} hue={c.avatarHue} size={48} />
                <div className="text-sm font-medium mt-2">{c.name}</div>
                <div className="text-[10px] text-slate-400 truncate w-full">{c.currentTitle}</div>
                <div className="mt-1">
                  <ScoreBadge score={c.score} size="sm" />
                </div>
                <div className="mt-1">
                  <StatusPill status={c.status} />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Screen>
  )
}
