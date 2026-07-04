import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ClipboardList, FileQuestion, Mic, Play, Pause, Sparkles } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { TRANSCRIPT_LINES } from '../data/scripts'
import { useToast } from '../ui/Toast'

type Mode = 'kit' | 'exam' | 'record'

const KIT_QUESTIONS = [
  { q: '请拆解一个你做起来的账号，从选题到爆款的完整方法论。', dim: '专业能力 · 项目深度' },
  { q: '当核心数据（涨粉/完播）连续下滑，你的复盘框架是什么？', dim: '逻辑思维 · 数据意识' },
  { q: '描述一次跨部门协作把项目推动落地的经历。', dim: '沟通表达 · 文化匹配' },
  { q: '你如何判断一个选题值不值得投入？', dim: '业务理解' }
]

const EXAM = [
  {
    q: '1. 简述小红书笔记的核心排名影响因素（至少 4 点）。（10 分）',
    a: '参考答案：① 互动率（点赞/收藏/评论/分享）② 完读/停留时长 ③ 关键词与标签相关性 ④ 账号垂直度与历史权重 ⑤ 发布时间与初始流量池表现。'
  },
  {
    q: '2. 给定一条完播率低的视频，列出你的诊断与优化步骤。（15 分）',
    a: '参考答案：定位前 3 秒钩子→检查节奏与信息密度→对比对标脚本→AB 测试封面/标题→迭代复盘，用数据验证。'
  },
  {
    q: '3. 设计一个 7 天冷启动涨粉方案（预算 2000 元）。（20 分）',
    a: '参考答案：明确人设与选题库→3 条内容/天→小额投放放大爆款→引导互动与关注→每日复盘调整，目标 CPF < X。'
  }
]

export default function Interview(): JSX.Element {
  const toast = useToast()
  const [mode, setMode] = useState<Mode>('kit')
  const [showAns, setShowAns] = useState(false)
  const [recording, setRecording] = useState<'idle' | 'running' | 'done'>('idle')
  const [lines, setLines] = useState(0)

  function record(): void {
    setRecording('running')
    setLines(0)
    TRANSCRIPT_LINES.forEach((_, i) =>
      setTimeout(() => {
        setLines(i + 1)
        if (i === TRANSCRIPT_LINES.length - 1) {
          setRecording('done')
          toast('已生成多维面试评估报告')
        }
      }, (i + 1) * 700)
    )
  }

  return (
    <Page>
      <PageHeader title="面试 / 笔试" sub="AI 生成面试资料包、笔试卷与录音评估" />

      <div className="flex gap-1 rounded-xl bg-ink-100 p-1">
        {(
          [
            ['kit', '面试资料包', ClipboardList],
            ['exam', '笔试出题', FileQuestion],
            ['record', '录音评估', Mic]
          ] as [Mode, string, typeof Mic][]
        ).map(([k, label, Ic]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`relative flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${mode === k ? 'text-brand-700' : 'text-ink-500'}`}
          >
            {mode === k && <motion.span layoutId="itv-tab" className="absolute inset-0 rounded-lg bg-white shadow-soft" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative flex items-center gap-1">
              <Ic size={13} /> {label}
            </span>
          </button>
        ))}
      </div>

      {mode === 'kit' && (
        <div className="space-y-3">
          <div className="card p-3">
            <div className="text-sm font-semibold text-ink-900">候选人概要 · 林晓（新媒体运营）</div>
            <p className="mt-1 text-xs text-ink-500">3 年新媒体运营，独立做起小红书账号至 5 万粉；匹配 92 分。关注点：投放深度、稳定性。</p>
          </div>
          <div className="card p-3">
            <div className="mb-2 text-sm font-semibold text-ink-900">针对性面试问题（含考察维度）</div>
            <div className="space-y-2.5">
              {KIT_QUESTIONS.map((it, i) => (
                <div key={i} className="rounded-lg bg-ink-50 p-2.5">
                  <div className="text-sm text-ink-800">
                    Q{i + 1}. {it.q}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] text-brand-700">
                    <Sparkles size={10} /> 考察：{it.dim}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'exam' && (
        <div className="card p-3">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold text-ink-900">新媒体运营笔试卷 · 60min / 74 分</div>
            <button onClick={() => setShowAns((s) => !s)} className={`btn text-xs ${showAns ? 'btn-primary' : 'btn-soft'}`}>
              {showAns ? '答案版' : '考生版'}
            </button>
          </div>
          <div className="space-y-3">
            {EXAM.map((it, i) => (
              <div key={i} className="rounded-lg bg-ink-50 p-2.5">
                <div className="text-sm text-ink-800">{it.q}</div>
                <AnimatePresence>
                  {showAns && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-1.5 overflow-hidden rounded bg-emerald-50 p-2 text-xs text-emerald-800"
                    >
                      {it.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'record' && (
        <div className="space-y-3">
          <div className="card p-3">
            <div className="flex items-center gap-3">
              <button onClick={record} disabled={recording === 'running'} className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white">
                {recording === 'running' ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <div className="flex flex-1 items-center gap-0.5">
                {Array.from({ length: 40 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="w-1 rounded-full bg-brand-400"
                    animate={recording === 'running' ? { height: [4, 8 + ((i * 7) % 20), 4] } : { height: 4 }}
                    transition={{ duration: 0.6, repeat: recording === 'running' ? Infinity : 0, delay: i * 0.03 }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-1 text-[11px] text-ink-400">{recording === 'idle' ? '点击开始，模拟面试录音转写' : recording === 'running' ? '录音转写中…' : '转写完成'}</div>
          </div>

          {lines > 0 && (
            <div className="card p-3">
              <div className="mb-2 text-sm font-semibold text-ink-900">实时转写</div>
              <div className="space-y-1.5">
                {TRANSCRIPT_LINES.slice(0, lines).map((l, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex gap-2 text-xs">
                    <span className="shrink-0 text-ink-400">{l.t}</span>
                    <span className={`shrink-0 font-medium ${l.who === '面试官' ? 'text-brand-600' : 'text-emerald-600'}`}>{l.who}</span>
                    <span className="text-ink-600">{l.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {recording === 'done' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-3">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                <Sparkles size={14} className="text-brand-600" /> AI 多维评估报告（BARS）
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  ['专业能力', 'L4', '方法论清晰，能讲取舍'],
                  ['数据意识', 'L4', '复盘分维度、定位问题'],
                  ['沟通表达', 'L4', '结构化、逻辑顺畅'],
                  ['文化匹配', 'L3', '需确认协作案例']
                ].map(([d, l, note]) => (
                  <div key={d} className="rounded-lg bg-ink-50 p-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-ink-700">{d}</span>
                      <span className="rounded bg-brand-50 px-1 text-[10px] font-semibold text-brand-700">{l}</span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-ink-500">{note}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg bg-emerald-50 p-2 text-xs text-emerald-800">结论：综合表现优秀，建议推进终面 / 发 Offer。</div>
            </motion.div>
          )}
        </div>
      )}
    </Page>
  )
}
