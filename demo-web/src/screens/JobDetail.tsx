import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Wand2, Image as ImageIcon, Loader2 } from 'lucide-react'
import { Page } from '../ui/Page'
import { JOBS, jobJDText, candidatesByJob } from '../data/mock'
import { JD_REWRITE_RESULT } from '../data/scripts'
import { Avatar, StatusTag, TypingText } from '../ui/kit'
import { useCandidatePanel } from '../shell/CandidatePanel'
import { useToast } from '../ui/Toast'

type Tab = 'jd' | 'poster' | 'cands'

export default function JobDetail(): JSX.Element {
  const { id } = useParams()
  const nav = useNavigate()
  const panel = useCandidatePanel()
  const toast = useToast()
  const job = JOBS.find((j) => j.id === id) ?? JOBS[0]
  const [tab, setTab] = useState<Tab>('jd')
  const [rewrite, setRewrite] = useState<'idle' | 'running' | 'done'>('idle')
  const [posterGen, setPosterGen] = useState(false)
  const cands = candidatesByJob(job.id)

  function doRewrite(): void {
    setRewrite('running')
    setTimeout(() => setRewrite('done'), 700)
  }

  return (
    <Page>
      <button onClick={() => nav('/jobs')} className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={15} /> 返回岗位
      </button>

      <div className="card p-4">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-bold text-ink-900">{job.title}</h1>
          <span className="chip bg-emerald-100 text-emerald-700">在招</span>
        </div>
        <p className="mt-0.5 text-xs text-ink-400">
          {job.department} · {job.salaryRange} · 招 {job.headcount} 人 · 投递 {job.applied}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {job.mustHave.map((m) => (
            <span key={m} className="chip bg-brand-50 text-brand-700">
              {m}
            </span>
          ))}
          {job.niceToHave.map((m) => (
            <span key={m} className="chip">
              +{m}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-ink-100 p-1">
        {(
          [
            ['jd', 'JD 详情'],
            ['poster', '招聘海报'],
            ['cands', `候选人 ${cands.length}`]
          ] as [Tab, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`relative flex-1 rounded-lg py-1.5 text-sm font-medium transition-colors ${tab === k ? 'text-brand-700' : 'text-ink-500'}`}
          >
            {tab === k && <motion.span layoutId="job-tab" className="absolute inset-0 rounded-lg bg-white shadow-soft" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>

      {tab === 'jd' && (
        <div className="card p-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-900">岗位 JD</h3>
            <button onClick={doRewrite} disabled={rewrite === 'running'} className="btn-soft text-xs">
              {rewrite === 'running' ? <Loader2 size={13} className="animate-spin" /> : <Wand2 size={13} className="text-brand-600" />}
              AI 重写为吸引力版
            </button>
          </div>
          {rewrite === 'idle' && <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-ink-600">{jobJDText(job)}</pre>}
          {rewrite === 'running' && <div className="py-6 text-center text-xs text-ink-400">小聘正在重写 JD…</div>}
          {rewrite === 'done' && (
            <div>
              <div className="mb-2 inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-[11px] text-brand-700">
                <Wand2 size={11} /> AI 吸引力版
              </div>
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-ink-700">
                <TypingText text={JD_REWRITE_RESULT} speed={12} onDone={() => toast('JD 已重写完成')} />
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'poster' && (
        <div className="card p-4">
          {!posterGen ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <ImageIcon size={26} />
              </div>
              <p className="text-sm text-ink-500">一键生成岗位招聘海报（主视觉 + 文案）</p>
              <button
                onClick={() => {
                  setPosterGen(true)
                  toast('招聘海报已生成')
                }}
                className="btn-primary"
              >
                <Wand2 size={15} /> 生成招聘海报
              </button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-xl bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 p-5 text-white shadow-card">
              <div className="text-xs opacity-80">聘易科技 · 诚聘</div>
              <div className="mt-6 text-3xl font-black leading-tight">{job.title}</div>
              <div className="mt-2 text-lg font-semibold">{job.salaryRange}</div>
              <div className="mt-4 space-y-1 text-xs opacity-90">
                {job.jdReq.slice(0, 2).map((r) => (
                  <div key={r}>· {r}</div>
                ))}
              </div>
              <div className="mt-8 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-700">扫码投递 →</div>
            </motion.div>
          )}
        </div>
      )}

      {tab === 'cands' && (
        <div className="space-y-2">
          {cands.map((c) => (
            <button
              key={c.id}
              onClick={() => panel.open(c.id)}
              className="card flex w-full items-center gap-3 p-2.5 text-left transition-colors hover:border-brand-200"
            >
              <Avatar name={c.name} color={c.avatarColor} size={38} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-ink-800">{c.name}</span>
                  <StatusTag status={c.status} />
                </div>
                <div className="truncate text-[11px] text-ink-400">
                  {c.currentTitle} · {c.years} 年 · {c.city}
                </div>
              </div>
              <div className="text-base font-bold text-brand-600">{c.score}</div>
            </button>
          ))}
        </div>
      )}
    </Page>
  )
}
