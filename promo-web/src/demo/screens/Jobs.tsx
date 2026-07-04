import { Link } from 'react-router-dom'
import { JOBS, candidatesByJob } from '../../data/mock'
import { Screen } from '../DemoShell'
import { Card, Tag } from '../components/ui'

export default function Jobs() {
  return (
    <Screen title="岗位管理" right={<span className="text-[11px] px-2 py-1 rounded-full bg-white/15">+ 新建</span>}>
      <div className="space-y-3">
        {JOBS.map((j) => {
          const cs = candidatesByJob(j.id)
          const qualified = cs.filter((c) => c.score >= 80).length
          return (
            <Link key={j.id} to={`/demo/jobs/${j.id}`}>
              <Card className="p-4 active:scale-[0.99] transition">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{j.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {j.dept} · {j.city} · 招 {j.headcount} 人
                    </div>
                  </div>
                  <span className="text-brand font-semibold text-sm">{j.salary}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {j.mustHave.map((m) => (
                    <Tag key={m} tone="brand">
                      {m}
                    </Tag>
                  ))}
                  {j.niceToHave.slice(0, 2).map((m) => (
                    <Tag key={m}>{m}</Tag>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50 text-[11px] text-slate-500">
                  <span>
                    投递 <b className="text-slate-700">{cs.length}</b> · 达标{' '}
                    <b className="text-emerald-600">{qualified}</b>
                  </span>
                  <span className="text-brand">查看详情 →</span>
                </div>
              </Card>
            </Link>
          )
        })}
      </div>
    </Screen>
  )
}
