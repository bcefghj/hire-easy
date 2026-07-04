import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Presentation, FileText, Table2, ChevronLeft, ChevronRight, X, Wand2, Download } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { REPORT_STEPS } from '../data/scripts'
import { FUNNEL, topCandidates, KPIS } from '../data/mock'
import { AgentSteps, Funnel, type StepState } from '../ui/kit'
import { useToast } from '../ui/Toast'

const SECTIONS = ['本周 KPI 概览', '招聘漏斗转化', 'Top 候选人', '小聘记忆洞察', '下一步行动']
type Preview = 'ppt' | 'word' | 'excel' | null

export default function Report(): JSX.Element {
  const toast = useToast()
  const [checked, setChecked] = useState<string[]>(SECTIONS)
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle')
  const [steps, setSteps] = useState<StepState[]>([])
  const [preview, setPreview] = useState<Preview>(null)
  const [page, setPage] = useState(0)

  function generate(): void {
    setPhase('running')
    setSteps(REPORT_STEPS.map((s, i) => ({ label: s.label, status: i === 0 ? 'running' : 'pending' })))
    let elapsed = 0
    REPORT_STEPS.forEach((s, i) => {
      elapsed += s.ms
      setTimeout(() => {
        setSteps((prev) => prev.map((p, j) => (j === i ? { ...p, status: 'done' } : j === i + 1 ? { ...p, status: 'running' } : p)))
        if (i === REPORT_STEPS.length - 1) {
          setPhase('done')
          toast('招聘汇报三件套已生成')
        }
      }, elapsed)
    })
  }

  return (
    <Page wide>
      <PageHeader title="工作汇报中心" sub="一键生成 PPT + Word + Excel 三件套" />

      {phase === 'idle' && (
        <div className="card p-4">
          <div className="mb-1 text-sm font-semibold text-ink-900">选择内容板块</div>
          <p className="mb-3 text-xs text-ink-400">小聘将汇总本周数据与记忆洞察，生成原生可编辑的三件套</p>
          <div className="space-y-2">
            {SECTIONS.map((s) => {
              const on = checked.includes(s)
              return (
                <button
                  key={s}
                  onClick={() => setChecked((c) => (on ? c.filter((x) => x !== s) : [...c, s]))}
                  className="flex w-full items-center gap-2.5 rounded-lg border border-ink-100 p-2.5 text-left"
                >
                  <span className={`grid h-5 w-5 place-items-center rounded-md border ${on ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-300'}`}>
                    {on && '✓'}
                  </span>
                  <span className="text-sm text-ink-700">{s}</span>
                </button>
              )
            })}
          </div>
          <button onClick={generate} className="btn-primary mt-3 w-full py-2.5">
            <Wand2 size={15} /> 生成汇报三件套
          </button>
        </div>
      )}

      {phase === 'running' && (
        <div className="card p-4">
          <div className="mb-2 text-sm font-semibold text-ink-900">小聘正在生成…</div>
          <AgentSteps steps={steps} />
        </div>
      )}

      {phase === 'done' && (
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ['ppt', 'PPT 汇报', '招聘进度汇报 · 6 页', Presentation, 'from-orange-500 to-rose-500'],
              ['word', 'Word 报告', '人才分析报告', FileText, 'from-blue-500 to-brand-600'],
              ['excel', 'Excel 明细', '候选人明细表', Table2, 'from-emerald-500 to-teal-600']
            ] as [Preview, string, string, typeof FileText, string][]
          ).map(([k, title, sub, Ic, grad], i) => (
            <motion.button
              key={k}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => {
                setPreview(k)
                setPage(0)
              }}
              className="card overflow-hidden text-left"
            >
              <div className={`flex h-24 items-center justify-center bg-gradient-to-br ${grad} text-white`}>
                <Ic size={34} />
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-ink-900">{title}</div>
                <div className="text-xs text-ink-400">{sub}</div>
                <div className="mt-1.5 flex items-center gap-1 text-[11px] text-brand-600">点开预览 →</div>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      {/* 预览弹层 */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[200] grid place-items-center bg-ink-950/60 p-4"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-float"
            >
              <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-2.5">
                <span className="text-sm font-semibold text-ink-900">
                  {preview === 'ppt' ? 'PPT 汇报预览' : preview === 'word' ? 'Word 报告预览' : 'Excel 明细预览'}
                </span>
                <button onClick={() => toast('已导出（演示）')} className="btn-soft ml-auto text-xs">
                  <Download size={13} /> 导出
                </button>
                <button onClick={() => setPreview(null)} className="grid h-7 w-7 place-items-center rounded-full bg-ink-100 text-ink-500">
                  <X size={15} />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-4 no-scrollbar">
                {preview === 'ppt' && <PptPreview page={page} setPage={setPage} />}
                {preview === 'word' && <WordPreview />}
                {preview === 'excel' && <ExcelPreview />}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}

const SLIDES = [
  { type: 'cover' },
  { type: 'kpi' },
  { type: 'funnel' },
  { type: 'top' },
  { type: 'memory' },
  { type: 'next' }
] as const

function PptPreview({ page, setPage }: { page: number; setPage: (n: number) => void }): JSX.Element {
  const s = SLIDES[page]
  const tops = topCandidates(4)
  return (
    <div>
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-ink-200 bg-white">
        {s.type === 'cover' && (
          <div className="flex h-full flex-col justify-center bg-gradient-to-br from-brand-600 to-brand-500 p-6 text-white">
            <div className="text-xs opacity-80">聘易科技 · 招聘中心</div>
            <div className="mt-2 text-2xl font-black">本周招聘进度汇报</div>
            <div className="mt-1 text-sm opacity-90">2026 第 27 周 · 小聘 AI 生成</div>
          </div>
        )}
        {s.type === 'kpi' && (
          <div className="grid h-full grid-cols-2 gap-2 p-4">
            {KPIS.map((k) => (
              <div key={k.label} className="flex flex-col justify-center rounded-lg bg-ink-50 p-2">
                <div className="text-[10px] text-ink-400">{k.label}</div>
                <div className="text-xl font-bold text-brand-600">
                  {k.value}
                  <span className="text-xs">{k.unit}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {s.type === 'funnel' && (
          <div className="flex h-full flex-col justify-center p-5">
            <div className="mb-2 text-sm font-bold text-ink-900">招聘漏斗转化</div>
            <Funnel data={FUNNEL} />
          </div>
        )}
        {s.type === 'top' && (
          <div className="h-full p-4">
            <div className="mb-2 text-sm font-bold text-ink-900">Top 候选人</div>
            <div className="space-y-1.5">
              {tops.map((c) => (
                <div key={c.id} className="flex items-center gap-2 text-xs">
                  <span className="h-6 w-6 rounded-full text-center leading-6 text-white" style={{ background: c.avatarColor }}>
                    {c.name[0]}
                  </span>
                  <span className="text-ink-700">{c.name}</span>
                  <span className="text-ink-400">{c.jobTitle}</span>
                  <span className="ml-auto font-bold text-brand-600">{c.score}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {s.type === 'memory' && (
          <div className="flex h-full flex-col justify-center bg-brand-50 p-6">
            <div className="text-sm font-bold text-brand-900">小聘记忆洞察 · 越用越懂你</div>
            <ul className="mt-2 space-y-1 text-xs text-brand-800">
              <li>· 偏好 3-5 年经验、独立做起项目的候选人</li>
              <li>· 硬技能命中优先，稳定性纳入淘汰红线</li>
              <li>· 一线城市到岗与留存更佳</li>
            </ul>
          </div>
        )}
        {s.type === 'next' && (
          <div className="flex h-full flex-col justify-center p-6">
            <div className="text-sm font-bold text-ink-900">下一步行动</div>
            <ul className="mt-2 space-y-1 text-xs text-ink-600">
              <li>1. 推进 2 位 Offer 候选人背调与入职</li>
              <li>2. 前端岗补充 sourcing，本周达标 +5</li>
              <li>3. 校准打分权重（记忆中枢）</li>
            </ul>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="btn-soft text-xs disabled:opacity-40">
          <ChevronLeft size={14} /> 上一页
        </button>
        <span className="text-xs text-ink-400">
          {page + 1} / {SLIDES.length}
        </span>
        <button onClick={() => setPage(Math.min(SLIDES.length - 1, page + 1))} disabled={page === SLIDES.length - 1} className="btn-soft text-xs disabled:opacity-40">
          下一页 <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}

function WordPreview(): JSX.Element {
  return (
    <div className="space-y-3 rounded-lg border border-ink-100 bg-white p-5 text-sm leading-relaxed text-ink-700">
      <h2 className="text-center text-lg font-bold text-ink-900">聘易科技 · 本周人才分析报告</h2>
      <p className="text-xs text-ink-400">生成日期：2026-07-05 · 编制：小聘 AI</p>
      <h3 className="font-semibold text-ink-900">一、总体概况</h3>
      <p>本周共处理候选人 208 位，新增简历 37 份，完成面试 18 场，发出 Offer 6 份，达标候选人较上周提升 12%。</p>
      <h3 className="font-semibold text-ink-900">二、重点岗位</h3>
      <p>「新媒体运营」达标率最高（Top1 匹配 92 分）；「前端开发」候选池偏薄，建议加大 sourcing。</p>
      <h3 className="font-semibold text-ink-900">三、评分依据（BARS 摘录）</h3>
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="bg-ink-50 text-ink-500">
            <th className="border border-ink-100 p-1 text-left">维度</th>
            <th className="border border-ink-100 p-1">锚点</th>
            <th className="border border-ink-100 p-1">得分</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['技能匹配', 'L4 命中硬性要求', 88],
            ['经验年限', 'L4 落在黄金区间', 90],
            ['稳定性', 'L4 履历稳定', 82]
          ].map((r) => (
            <tr key={r[0] as string}>
              <td className="border border-ink-100 p-1">{r[0]}</td>
              <td className="border border-ink-100 p-1 text-center">{r[1]}</td>
              <td className="border border-ink-100 p-1 text-center font-semibold text-brand-600">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ExcelPreview(): JSX.Element {
  const rows = topCandidates(8)
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="bg-emerald-50 text-emerald-800">
            {['姓名', '岗位', '经验', '匹配分', '状态'].map((h) => (
              <th key={h} className="border border-ink-100 p-1.5 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id} className="odd:bg-white even:bg-ink-50/60">
              <td className="border border-ink-100 p-1.5">{c.name}</td>
              <td className="border border-ink-100 p-1.5">{c.jobTitle}</td>
              <td className="border border-ink-100 p-1.5">{c.years} 年</td>
              <td className="border border-ink-100 p-1.5 font-semibold text-brand-600">{c.score}</td>
              <td className="border border-ink-100 p-1.5">{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
