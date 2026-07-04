import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { jobById, candidatesByJob, COMPANY } from '../../data/mock'
import { Screen } from '../DemoShell'
import { Card, Tag, Avatar, ScoreBadge, StatusPill } from '../components/ui'

export default function JobDetail() {
  const { id } = useParams()
  const job = id ? jobById(id) : undefined
  const [tab, setTab] = useState<'jd' | 'poster' | 'cands'>('jd')
  if (!job) return <Screen title="岗位" back><div>未找到岗位</div></Screen>
  const cands = candidatesByJob(job.id)

  return (
    <Screen title={job.title} back>
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-lg">{job.title}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {COMPANY} · {job.dept} · {job.city}
            </div>
          </div>
          <span className="text-brand font-bold">{job.salary}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {job.mustHave.map((m) => (
            <Tag key={m} tone="brand">
              必备 · {m}
            </Tag>
          ))}
          {job.niceToHave.map((m) => (
            <Tag key={m}>加分 · {m}</Tag>
          ))}
        </div>
      </Card>

      <div className="flex gap-2 mt-4 text-sm">
        {(
          [
            ['jd', 'JD 详情'],
            ['poster', '招聘海报'],
            ['cands', `候选人 ${cands.length}`]
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`px-3 py-1.5 rounded-full ${tab === k ? 'bg-brand text-white' : 'bg-white text-slate-500'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'jd' && (
        <Card className="p-4 mt-3 text-sm leading-relaxed">
          <div className="flex items-center gap-2 text-[11px] text-emerald-600 mb-3">
            <span className="px-2 py-0.5 rounded bg-emerald-50">AI 生成</span>
            <span className="text-slate-400">已结合企业知识库 · 岗位能力模型 v2</span>
          </div>
          <Section title="岗位职责" items={job.duties} ordered />
          <Section title="任职要求" items={job.reqs} ordered />
          <Section title="加分项" items={[job.niceToHave.join('、')]} />
          <Section title="我们提供" items={['五险一金 + 补充商业医疗保险，弹性工作，周末双休', '有竞争力的薪资 + 季度绩效奖金，扁平团队、成长空间大', '投递邮箱：hr@pinyi.com']} />
        </Card>
      )}

      {tab === 'poster' && <Poster job={job} />}

      {tab === 'cands' && (
        <div className="space-y-2 mt-3">
          {cands.map((c) => (
            <Link key={c.id} to={`/demo/candidate/${c.id}`}>
              <Card className="p-3 flex items-center gap-3 active:scale-[0.99] transition">
                <Avatar name={c.name} hue={c.avatarHue} size={38} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{c.name}</span>
                    <StatusPill status={c.status} />
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {c.years}年 · {c.education} · {c.city}
                  </div>
                </div>
                <ScoreBadge score={c.score} />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Screen>
  )
}

function Section({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  return (
    <div className="mb-3">
      <div className="font-semibold text-ink mb-1">{title}</div>
      <ul className="space-y-1 text-slate-600">
        {items.map((it, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="text-brand">{ordered ? `${i + 1}.` : '·'}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Poster({ job }: { job: ReturnType<typeof jobById> }) {
  if (!job) return null
  return (
    <div className="mt-3">
      <div className="rounded-2xl overflow-hidden shadow-card">
        <div className="bg-gradient-to-br from-ink via-[#1E3FB3] to-[#2E5BFF] text-white p-5 relative">
          <div className="absolute top-3 right-4 text-[10px] tracking-widest text-white/50">PINYI HIRING</div>
          <div className="text-xs text-white/70">{COMPANY} · 诚邀加入</div>
          <div className="text-3xl font-black mt-2 leading-tight">{job.title}</div>
          <div className="inline-block mt-2 px-3 py-1 rounded-full bg-amber2 text-ink text-sm font-bold">{job.salary}</div>
          <div className="mt-4 space-y-1.5">
            {job.reqs.slice(0, 3).map((r, i) => (
              <div key={i} className="flex gap-2 text-sm text-white/90">
                <span className="text-amber2">✓</span>
                <span>{r}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {[...job.mustHave, ...job.niceToHave].map((t) => (
              <span key={t} className="px-2 py-0.5 rounded bg-white/15 text-[11px]">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div className="text-[11px] text-white/70 leading-relaxed">
              地址 · {job.city}
              <br />
              投递 · hr@pinyi.com
            </div>
            <div className="w-14 h-14 rounded-lg bg-white p-1 grid grid-cols-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className={`rounded-[1px] ${[0, 1, 2, 3, 5, 6, 8].includes(i) ? 'bg-ink' : 'bg-white'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 text-[11px] text-slate-500">
        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600">AI 自动排版</span>
        可对话修改文案 · 一键换主题 · 导出高清图
      </div>
      <div className="grid grid-cols-4 gap-2 mt-3">
        {['科技蓝', '简约白', '商务金', '活力橙'].map((t, i) => (
          <div key={t} className="aspect-[3/4] rounded-lg flex items-center justify-center text-[10px] text-white" style={{ background: ['#1E3FB3', '#64748B', '#B45309', '#EA580C'][i] }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}
