import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Step {
  label: string
}
interface Msg {
  role: 'user' | 'ai'
  text: string
  steps?: Step[]
  cards?: { name: string; meta: string; score: number }[]
  cta?: { label: string; to: string }
}

interface Script {
  q: string
  steps: Step[]
  answer: string
  cards?: Msg['cards']
  cta?: Msg['cta']
}

const SCRIPTS: Script[] = [
  {
    q: '帮我筛选前端岗位里最匹配的 3 个人',
    steps: [{ label: '读取「前端开发工程师」JD 与硬性要求' }, { label: '从人才库召回 37 份简历' }, { label: '多维加权打分 + 记忆偏好校准' }, { label: '生成可解释结论' }],
    answer: '已为「前端开发工程师」筛出 3 位最匹配候选人，均命中 React 硬性要求，并结合你偏好「有完整项目闭环」的记忆加权。点开可看每一维打分依据：',
    cards: [
      { name: '推荐候选 A', meta: 'React · TS · 5年 · 杭州', score: 92 },
      { name: '推荐候选 B', meta: 'React · 性能优化 · 4年', score: 89 },
      { name: '推荐候选 C', meta: 'React · Node · 6年', score: 87 }
    ],
    cta: { label: '去人才库查看', to: '/demo/pool' }
  },
  {
    q: '给 Java 后端岗位生成一份 JD',
    steps: [{ label: '检索企业知识库：公司介绍 / 岗位能力模型' }, { label: '提取硬性要求与加分项' }, { label: '套用 JD 模板生成正文' }],
    answer: '已结合企业知识库生成「Java 后端开发工程师」JD，包含岗位职责、任职要求、加分项与福利。可在岗位详情里查看、一键改写或生成招聘海报。',
    cta: { label: '查看岗位 JD', to: '/demo/jobs' }
  },
  {
    q: '今天下午要面试，帮我准备面试题',
    steps: [{ label: '定位今日面试候选人与岗位' }, { label: '依据简历亮点与岗位要求出题' }, { label: '生成行为题 / 技术题 / 情景题 + 评分要点' }],
    answer: '已生成结构化面试题包（行为题 5 道 + 技术题 6 道 + 情景题 3 道），每题附考察点与评分锚点，可直接打印。面试结束后把录音或纪要发我，我生成多维面试报告。',
    cta: { label: '打开面试工作台', to: '/demo/interview' }
  },
  {
    q: '生成这周的招聘进展汇报',
    steps: [{ label: '汇总岗位 / 候选人 / 漏斗 / 面试数据' }, { label: 'LLM 生成汇报叙述' }, { label: '排版 Word / PPT / Excel 三件套' }],
    answer: '已生成本周招聘进展汇报三件套：Word 详版、PPT 路演版、Excel 数据版，含漏斗、来源分布与下周计划。支持对话继续修改，例如「把第 3 页标题改成…」。',
    cta: { label: '查看汇报中心', to: '/demo/reports' }
  }
]

export default function Chat() {
  const nav = useNavigate()
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: '你好，我是小聘 👋 你的 AI 招聘搭子。试试点下面的指令，看我怎么操控招聘全流程：' }
  ])
  const [busy, setBusy] = useState(false)
  const [used, setUsed] = useState<number[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, busy])

  async function run(s: Script, idx: number) {
    if (busy) return
    setBusy(true)
    setUsed((u) => [...u, idx])
    setMsgs((m) => [...m, { role: 'user', text: s.q }])
    await wait(300)
    // 逐步显示工具步骤
    const stepMsg: Msg = { role: 'ai', text: '', steps: [] }
    setMsgs((m) => [...m, stepMsg])
    for (let i = 0; i < s.steps.length; i++) {
      await wait(550)
      setMsgs((m) => {
        const copy = [...m]
        const last = { ...copy[copy.length - 1] }
        last.steps = s.steps.slice(0, i + 1)
        copy[copy.length - 1] = last
        return copy
      })
    }
    await wait(500)
    setMsgs((m) => {
      const copy = [...m]
      copy[copy.length - 1] = { ...copy[copy.length - 1], text: s.answer, cards: s.cards, cta: s.cta }
      return copy
    })
    setBusy(false)
  }

  const remaining = SCRIPTS.map((s, i) => ({ s, i })).filter(({ i }) => !used.includes(i))

  return (
    <div className="min-h-full flex flex-col" style={{ height: '100%' }}>
      <header className="sticky top-0 z-20 bg-gradient-to-r from-ink to-[#16335c] text-white px-4 py-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand to-cyan2 flex items-center justify-center text-lg">🤖</div>
        <div>
          <div className="font-semibold leading-tight">小聘</div>
          <div className="text-[11px] text-white/60 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse2" />
            在线 · 已记住你的 12 条偏好
          </div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] ${m.role === 'user' ? 'bg-brand text-white' : 'bg-white text-ink'} rounded-2xl px-3.5 py-2.5 shadow-card`}>
              {m.steps && m.steps.length > 0 && (
                <div className="mb-1.5 space-y-1">
                  {m.steps.map((s, si) => (
                    <div key={si} className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <span className="text-emerald-500">✓</span>
                      {s.label}
                    </div>
                  ))}
                </div>
              )}
              {m.text && <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</div>}
              {!m.text && m.steps && busy && <div className="text-[11px] text-slate-400 animate-pulse2">小聘正在执行…</div>}
              {m.cards && (
                <div className="mt-2 space-y-1.5">
                  {m.cards.map((c, ci) => (
                    <div key={ci} className="flex items-center gap-2 bg-slate-50 rounded-lg px-2.5 py-1.5">
                      <div className="flex-1">
                        <div className="text-[13px] font-medium text-ink">{c.name}</div>
                        <div className="text-[10px] text-slate-400">{c.meta}</div>
                      </div>
                      <span className="text-emerald-600 font-bold text-sm">{c.score}</span>
                    </div>
                  ))}
                </div>
              )}
              {m.cta && (
                <button onClick={() => nav(m.cta!.to)} className="mt-2 text-[12px] px-3 py-1.5 rounded-full bg-brand-soft text-brand font-medium">
                  {m.cta.label} →
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 指令快捷区 */}
      <div className="shrink-0 px-3 pt-2 pb-3 bg-white border-t border-slate-100">
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-2">
          {remaining.map(({ s, i }) => (
            <button
              key={i}
              disabled={busy}
              onClick={() => run(s, i)}
              className="shrink-0 text-[12px] px-3 py-1.5 rounded-full bg-brand-soft text-brand disabled:opacity-40"
            >
              {s.q}
            </button>
          ))}
          {remaining.length === 0 && <span className="text-[12px] text-slate-400 py-1.5">演示指令已全部体验，可点上方卡片继续探索</span>}
        </div>
        <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2.5">
          <input placeholder="输入你的招聘需求…" className="flex-1 bg-transparent text-sm outline-none" disabled />
          <span className="text-brand text-sm">↑</span>
        </div>
      </div>
    </div>
  )
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}
