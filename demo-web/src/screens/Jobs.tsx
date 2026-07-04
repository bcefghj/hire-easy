import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, CheckCircle2, ChevronRight, Plus } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { JOBS, COMPANY } from '../data/mock'

export default function Jobs(): JSX.Element {
  const nav = useNavigate()
  return (
    <Page wide>
      <PageHeader
        title="在招岗位"
        sub={`${COMPANY} · ${JOBS.length} 个岗位在招`}
        right={
          <button className="btn-soft text-xs">
            <Plus size={14} /> 新建岗位
          </button>
        }
      />
      <div className="grid gap-3 lg:grid-cols-2">
        {JOBS.map((j, i) => (
          <motion.button
            key={j.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => nav(`/jobs/${j.id}`)}
            className="card p-3 text-left transition-shadow hover:shadow-card"
          >
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-semibold text-ink-900">{j.title}</h3>
                  <span className="chip bg-emerald-100 text-emerald-700">在招</span>
                </div>
                <p className="mt-0.5 text-xs text-ink-400">
                  {j.department} · {j.salaryRange} · 招 {j.headcount} 人
                </p>
              </div>
              <ChevronRight size={16} className="mt-0.5 shrink-0 text-ink-300" />
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {j.mustHave.map((m) => (
                <span key={m} className="chip bg-brand-50 text-brand-700">
                  {m}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center gap-4 border-t border-ink-100 pt-2 text-xs text-ink-500">
              <span className="flex items-center gap-1">
                <Users size={13} className="text-brand-500" /> 投递 {j.applied}
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={13} className="text-emerald-500" /> 达标 {j.qualified}
              </span>
              <div className="ml-auto h-1.5 w-24 overflow-hidden rounded-full bg-ink-100">
                <div className="h-full rounded-full bg-brand-500" style={{ width: `${(j.qualified / j.applied) * 100}%` }} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </Page>
  )
}
