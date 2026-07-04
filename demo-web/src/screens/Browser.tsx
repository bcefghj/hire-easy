import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe, Lock, RotateCw, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { COLLECT_STEPS } from '../data/scripts'
import { AgentSteps, type StepState } from '../ui/kit'
import { useToast } from '../ui/Toast'

const FAKE_RESULTS = [
  { name: '林晓', title: '新媒体运营 · 3 年', tag: '小红书 / 抖音 / 增长', score: 92 },
  { name: '陈默', title: '内容运营 · 4 年', tag: '运营 / 数据分析 / 投放', score: 88 },
  { name: '赵雨', title: '增长运营 · 2 年', tag: '增长 / SEO / 社群', score: 85 },
  { name: '周然', title: '社群运营 · 3 年', tag: '社群 / 文案 / 小红书', score: 83 }
]

export default function Browser(): JSX.Element {
  const nav = useNavigate()
  const toast = useToast()
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle')
  const [steps, setSteps] = useState<StepState[]>([])
  const [captured, setCaptured] = useState(0)

  function collect(): void {
    setPhase('running')
    setCaptured(0)
    setSteps(COLLECT_STEPS.map((s, i) => ({ label: s.label, status: i === 0 ? 'running' : 'pending' })))
    let elapsed = 0
    COLLECT_STEPS.forEach((s, i) => {
      elapsed += s.ms
      setTimeout(() => {
        setSteps((prev) => prev.map((p, j) => (j === i ? { ...p, status: 'done' } : j === i + 1 ? { ...p, status: 'running' } : p)))
        if (i === 3) {
          // 抓取阶段：逐个入库
          FAKE_RESULTS.forEach((_, k) => setTimeout(() => setCaptured(k + 1), k * 260))
        }
        if (i === COLLECT_STEPS.length - 1) {
          setPhase('done')
          toast('42 份简历已入库并完成打分')
        }
      }, elapsed)
    })
  }

  return (
    <Page wide>
      <PageHeader title="AI 浏览器 · 操控采集" sub="小聘接管浏览器，在智联搜人、抓简历、自动入库打分" />

      {/* 浏览器窗口 */}
      <div className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-soft">
        {/* 地址栏 */}
        <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-50 px-3 py-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex flex-1 items-center gap-1.5 rounded-md bg-white px-2 py-1 text-xs text-ink-500">
            <Lock size={11} className="text-emerald-500" />
            www.zhaopin.com/search
          </div>
          <RotateCw size={13} className="text-ink-400" />
        </div>

        {/* 页面内容 */}
        <div className="relative min-h-[280px] p-3">
          <div className="mb-2 flex items-center gap-2">
            <Globe size={16} className="text-brand-600" />
            <span className="text-sm font-semibold text-ink-800">智联招聘 · 候选人检索</span>
            <span className="chip ml-auto">新媒体运营 · 8k-14k</span>
          </div>

          <div className="space-y-2">
            {FAKE_RESULTS.map((r, i) => (
              <motion.div
                key={r.name}
                className="relative flex items-center gap-3 rounded-lg border border-ink-100 bg-white p-2.5"
                animate={
                  phase === 'running' && captured > i
                    ? { borderColor: '#1f62f0', backgroundColor: '#eef6ff' }
                    : {}
                }
              >
                <div className="grid h-9 w-9 place-items-center rounded-full bg-ink-100 text-sm font-semibold text-ink-500">{r.name[0]}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-ink-800">{r.name}</div>
                  <div className="truncate text-[11px] text-ink-400">{r.title} · {r.tag}</div>
                </div>
                <AnimatePresence>
                  {captured > i && (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-1 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-medium text-white"
                    >
                      <CheckCircle2 size={11} /> 入库 {r.score}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {phase === 'idle' && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center bg-white/60 backdrop-blur-[1px]">
              <button onClick={collect} className="btn-primary pointer-events-auto shadow-card">
                <Sparkles size={15} /> 让小聘操控浏览器采集
              </button>
            </div>
          )}
        </div>
      </div>

      {/* AI 操控步骤 */}
      {phase !== 'idle' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-3">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
            <Sparkles size={14} className="text-brand-600" /> 小聘 · AI 操控步骤
          </div>
          <AgentSteps steps={steps} />
          {phase === 'done' && (
            <button onClick={() => nav('/pool')} className="mt-3 flex items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100">
              去人才库查看入库结果 <ArrowRight size={12} />
            </button>
          )}
        </motion.div>
      )}
    </Page>
  )
}
