import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Sunrise, ArrowRight, Clock, CheckCircle2, TrendingUp, BrainCircuit, Wand2 } from 'lucide-react'
import { Page } from '../ui/Page'
import { CountUp, Funnel, Donut, Avatar, StatusTag, SectionTitle, AgentSteps, TypingText, type StepState } from '../ui/kit'
import { KPIS, FUNNEL, SOURCES, CALENDAR, topCandidates, LEARNED_DECISIONS, MEMORY_PREFS } from '../data/mock'
import { useCandidatePanel } from '../shell/CandidatePanel'

const todayInterviews = CALENDAR.filter((e) => e.dayOffset === 0 && e.kind === 'interview').sort((a, b) => a.hour - b.hour)
const todayTasks = CALENDAR.filter((e) => e.dayOffset === 0 && e.kind !== 'interview')

export default function Dashboard(): JSX.Element {
  const nav = useNavigate()
  const panel = useCandidatePanel()
  const [brief, setBrief] = useState('')
  const [gen, setGen] = useState<'idle' | 'running' | 'done'>('idle')
  const [steps, setSteps] = useState<StepState[]>([])
  const tops = topCandidates(4)

  function launch(): void {
    const text = brief.trim() || '招一个新媒体运营，预算 8k-14k'
    setBrief(text)
    setGen('running')
    const stepList = ['理解招聘目标', '匹配企业知识库与胜任力模型', '生成岗位 JD 草稿']
    setSteps(stepList.map((l, i) => ({ label: l, status: i === 0 ? 'running' : 'pending' })))
    stepList.forEach((_, i) => {
      setTimeout(
        () => {
          setSteps((prev) => prev.map((p, j) => (j === i ? { ...p, status: 'done' } : j === i + 1 ? { ...p, status: 'running' } : p)))
          if (i === stepList.length - 1) setGen('done')
        },
        (i + 1) * 800
      )
    })
  }

  return (
    <Page wide>
      {/* 主动早报 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 p-4 text-white shadow-card"
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-10 right-10 h-24 w-24 rounded-full bg-white/10" />
        <div className="relative">
          <div className="flex items-center gap-1.5 text-xs text-white/80">
            <Sunrise size={14} /> 早上好，今天是招聘冲刺日
          </div>
          <p className="mt-1.5 text-[15px] font-medium leading-relaxed">
            今天有 <b>4 场面试</b>、<b>3 项待办</b>；人才库新增 <b>37 份</b>简历已自动打分。有 <b>2 位</b> Offer 候选人待你确认背调。
          </p>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs">
            <BrainCircuit size={13} /> 越用越懂你 · 已从 {LEARNED_DECISIONS} 个决策学习
          </div>
        </div>
      </motion.div>

      {/* 一句话立项 */}
      <div className="card p-3">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <Sparkles size={15} className="text-brand-600" /> 一句话立项
        </div>
        <div className="flex gap-2">
          <input
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="例如：招一个新媒体运营，预算 8k-14k"
            className="flex-1 rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none focus:border-brand-400"
          />
          <button onClick={launch} className="btn-primary px-3" disabled={gen === 'running'}>
            <Wand2 size={15} /> 立项
          </button>
        </div>
        {gen !== 'idle' && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 overflow-hidden rounded-lg bg-ink-50 p-3">
            <AgentSteps steps={steps} />
            {gen === 'done' && (
              <div className="mt-2 border-t border-ink-100 pt-2">
                <p className="text-xs text-ink-600">
                  <TypingText text="已生成岗位 JD 草稿并建岗，小聘正在从智联采集候选人…" speed={22} />
                </p>
                <button onClick={() => nav('/jobs')} className="mt-2 flex items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100">
                  查看岗位与 JD <ArrowRight size={12} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {KPIS.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card p-3"
          >
            <div className="text-xs text-ink-400">{k.label}</div>
            <div className="mt-0.5 flex items-baseline gap-0.5">
              <span className="text-2xl font-bold text-ink-900">
                <CountUp to={k.value} />
              </span>
              <span className="text-xs text-ink-400">{k.unit}</span>
            </div>
            <div className="mt-0.5 text-[11px] text-brand-600">{k.sub}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 今日面试 */}
        <div className="card p-3">
          <SectionTitle title="今日面试" extra={<button onClick={() => nav('/calendar')} className="text-xs text-brand-600">全部 →</button>} />
          <div className="space-y-2">
            {todayInterviews.map((e) => (
              <div key={e.id} className="flex items-center gap-2 rounded-lg bg-ink-50 px-2.5 py-2">
                <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-brand-600">
                  {String(e.hour).padStart(2, '0')}:{String(e.minute).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-ink-800">{e.title}</div>
                  <div className="truncate text-[11px] text-ink-400">{e.note}</div>
                </div>
                <Clock size={14} className="text-ink-300" />
              </div>
            ))}
          </div>
        </div>

        {/* 待跟进 */}
        <div className="card p-3">
          <SectionTitle title="待跟进" />
          <div className="space-y-2">
            {todayTasks.map((e) => (
              <div key={e.id} className="flex items-start gap-2 text-sm">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-ink-300" />
                <span className="text-ink-700">{e.title}</span>
              </div>
            ))}
            {MEMORY_PREFS.slice(0, 1).map((m) => (
              <div key={m.text} className="mt-1 flex items-start gap-2 rounded-lg bg-brand-50/60 p-2 text-xs text-brand-800">
                <BrainCircuit size={14} className="mt-0.5 shrink-0 text-brand-600" />
                记忆洞察：{m.text}
              </div>
            ))}
          </div>
        </div>

        {/* 漏斗 */}
        <div className="card p-3">
          <SectionTitle title="招聘漏斗" extra={<TrendingUp size={14} className="text-emerald-500" />} />
          <Funnel data={FUNNEL} />
        </div>

        {/* 来源 */}
        <div className="card p-3">
          <SectionTitle title="候选人来源" />
          <Donut data={SOURCES} />
        </div>
      </div>

      {/* 优选候选人 */}
      <div className="card p-3">
        <SectionTitle title="小聘优选候选人" extra={<button onClick={() => nav('/pool')} className="text-xs text-brand-600">去人才库 →</button>} />
        <div className="space-y-2">
          {tops.map((c) => (
            <button
              key={c.id}
              onClick={() => panel.open(c.id)}
              className="flex w-full items-center gap-3 rounded-lg border border-ink-100 p-2 text-left transition-colors hover:border-brand-200 hover:bg-brand-50/40"
            >
              <Avatar name={c.name} color={c.avatarColor} size={38} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-ink-800">{c.name}</span>
                  <StatusTag status={c.status} />
                </div>
                <div className="truncate text-[11px] text-ink-400">
                  {c.jobTitle} · {c.years} 年 · {c.city}
                </div>
              </div>
              <div className="text-right">
                <div className="text-base font-bold text-brand-600">{c.score}</div>
                <div className="text-[10px] text-ink-400">匹配</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Page>
  )
}
