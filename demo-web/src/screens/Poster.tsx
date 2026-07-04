import { useState } from 'react'
import { motion } from 'framer-motion'
import { Wand2 } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { JOBS } from '../data/mock'
import { useToast } from '../ui/Toast'

const THEMES = [
  { name: '科技蓝', grad: 'from-brand-600 via-brand-500 to-brand-700' },
  { name: '活力橙', grad: 'from-orange-500 via-amber-500 to-rose-500' },
  { name: '清新绿', grad: 'from-emerald-500 via-teal-500 to-cyan-600' },
  { name: '优雅紫', grad: 'from-violet-600 via-purple-500 to-fuchsia-600' }
]

export default function Poster(): JSX.Element {
  const toast = useToast()
  const [theme, setTheme] = useState(0)
  const [job, setJob] = useState(JOBS[0])

  return (
    <Page>
      <PageHeader title="招聘海报" sub="选岗位 + 主题，一键生成主视觉海报" />

      <div className="card p-3">
        <div className="mb-1.5 text-xs font-semibold text-ink-500">选择岗位</div>
        <div className="flex flex-wrap gap-1.5">
          {JOBS.map((j) => (
            <button key={j.id} onClick={() => setJob(j)} className={`chip ${job.id === j.id ? 'bg-brand-600 text-white' : ''}`}>
              {j.title}
            </button>
          ))}
        </div>
        <div className="mb-1.5 mt-3 text-xs font-semibold text-ink-500">选择主题</div>
        <div className="flex flex-wrap gap-1.5">
          {THEMES.map((t, i) => (
            <button key={t.name} onClick={() => setTheme(i)} className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs ${theme === i ? 'border-brand-400' : 'border-ink-200'}`}>
              <span className={`h-3 w-3 rounded-full bg-gradient-to-br ${t.grad}`} /> {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <motion.div
          key={`${job.id}-${theme}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl bg-gradient-to-br ${THEMES[theme].grad} p-6 text-white shadow-card`}
        >
          <div className="text-xs opacity-80">聘易科技 · 诚聘英才</div>
          <div className="mt-8 text-3xl font-black leading-tight">{job.title}</div>
          <div className="mt-2 text-xl font-semibold">{job.salaryRange}</div>
          <div className="mt-5 space-y-1.5 text-xs opacity-90">
            {job.jdReq.slice(0, 3).map((r) => (
              <div key={r}>· {r}</div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-2">
            <div className="grid h-12 w-12 place-items-center rounded bg-white text-[8px] text-brand-700">扫码</div>
            <div className="text-xs opacity-90">
              扫码投递
              <br />
              hr@pinyi.com
            </div>
          </div>
        </motion.div>
      </div>

      <button onClick={() => toast('海报已导出 PNG（演示）')} className="btn-primary w-full py-2.5">
        <Wand2 size={15} /> 导出海报
      </button>
    </Page>
  )
}
