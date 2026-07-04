import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  MapPin,
  GraduationCap,
  Briefcase,
  Wallet,
  Radio,
  Phone,
  ThumbsUp,
  Award,
  X as XIcon,
  FileText,
  AlertTriangle
} from 'lucide-react'
import { candidateById } from '../data/mock'
import type { CandidateStatus, EvidenceItem } from '../data/types'
import { Avatar, Radar, ScoreBar, StatusTag } from '../ui/kit'
import { STATUS_META } from '../data/constants'
import { useToast } from '../ui/Toast'

function EvidenceRow({ e, index }: { e: EvidenceItem; index: number }): JSX.Element {
  const [open, setOpen] = useState(index < 1)
  const color = e.negative ? '#ef4444' : e.score >= 80 ? '#10b981' : e.score >= 60 ? '#1f62f0' : '#f59e0b'
  return (
    <div className={`rounded-lg border ${e.negative ? 'border-rose-200 bg-rose-50/40' : 'border-ink-100 bg-white'}`}>
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-3 py-2 text-left">
        <span className="flex items-center gap-1 text-sm font-medium text-ink-800">
          {e.negative && <AlertTriangle size={13} className="text-rose-500" />}
          {e.dimension}
        </span>
        <span className="ml-auto text-xs font-semibold" style={{ color }}>
          {e.score}
        </span>
        <div className="w-16">
          <ScoreBar value={e.score} color={color} />
        </div>
        <ChevronDown size={14} className={`text-ink-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-1 border-t border-ink-100 px-3 py-2 text-xs">
              <p className="text-ink-700">
                <span className="mr-1 rounded bg-ink-100 px-1 py-0.5 font-medium text-ink-500">锚点</span>
                {e.anchor}
              </p>
              <p className="text-ink-600">
                <span className="mr-1 rounded bg-ink-100 px-1 py-0.5 font-medium text-ink-500">依据</span>
                {e.reason}
              </p>
              {e.jdRef && (
                <p className="text-brand-700">
                  <span className="mr-1 rounded bg-brand-50 px-1 py-0.5 font-medium text-brand-600">引用</span>
                  {e.jdRef}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function CandidateDetailContent({ id }: { id: string }): JSX.Element {
  const c = candidateById(id)
  const toast = useToast()
  const [status, setStatus] = useState<CandidateStatus | null>(c?.status ?? null)
  const [showResume, setShowResume] = useState(false)
  if (!c) return <div className="p-6 text-ink-500">未找到候选人</div>

  const act = (s: CandidateStatus, msg: string): void => {
    setStatus(s)
    toast(msg)
  }

  const info = [
    { icon: MapPin, v: c.city },
    { icon: GraduationCap, v: c.education },
    { icon: Briefcase, v: `${c.years} 年经验` },
    { icon: Wallet, v: c.expectedSalary },
    { icon: Radio, v: `来源 ${c.source}` },
    { icon: Phone, v: c.phone.slice(0, 3) + '****' + c.phone.slice(7) }
  ]

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* 头部 */}
      <div className="shrink-0 bg-gradient-to-b from-brand-50 to-white px-4 pb-3 pt-5">
        <div className="flex items-center gap-3 pr-9">
          <Avatar name={c.name} color={c.avatarColor} size={52} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-lg font-bold text-ink-900">{c.name}</h2>
              {status && <StatusTag status={status} />}
            </div>
            <p className="truncate text-xs text-ink-500">
              {c.currentTitle} · {c.currentCompany}
            </p>
            <p className="text-xs text-ink-400">应聘：{c.jobTitle}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-brand-600">{c.score}</div>
            <div className="text-[10px] text-ink-400">匹配分</div>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto no-scrollbar px-4 py-3">
        {/* 基本信息 */}
        <div className="grid grid-cols-2 gap-2">
          {info.map((it, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-ink-600">
              <it.icon size={13} className="text-ink-400" />
              {it.v}
            </div>
          ))}
        </div>

        {/* 技能 */}
        <div className="flex flex-wrap gap-1.5">
          {c.skills.map((s) => (
            <span key={s} className="chip bg-brand-50 text-brand-700">
              {s}
            </span>
          ))}
        </div>

        {/* 雷达 + 多维打分 */}
        <div className="card p-3">
          <h3 className="mb-1 text-sm font-semibold text-ink-900">多维可解释打分（BARS）</h3>
          <p className="mb-2 text-[11px] text-ink-400">每一分都有行为锚点与证据，点开维度看依据</p>
          <div className="flex justify-center">
            <Radar evidence={c.evidence} size={230} />
          </div>
          <div className="mt-2 space-y-1.5">
            {c.evidence.map((e, i) => (
              <EvidenceRow key={e.dimension} e={e} index={i} />
            ))}
          </div>
        </div>

        {/* 匹配报告 */}
        <div className="card p-3">
          <h3 className="mb-1.5 text-sm font-semibold text-ink-900">简历 × JD 匹配报告</h3>
          <p className="text-xs leading-relaxed text-ink-600">{c.matchReport}</p>
        </div>

        {/* 流程时间线 */}
        <div className="card p-3">
          <h3 className="mb-2 text-sm font-semibold text-ink-900">招聘流程</h3>
          <div className="space-y-0">
            {c.pipeline.map((p, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`mt-1 h-2.5 w-2.5 rounded-full ${i === c.pipeline.length - 1 ? 'bg-brand-600' : 'bg-ink-300'}`} />
                  {i < c.pipeline.length - 1 && <span className="w-px flex-1 bg-ink-200" />}
                </div>
                <div className="pb-3">
                  <div className="text-sm font-medium text-ink-800">{p.stage}</div>
                  {p.note && <div className="text-xs text-ink-500">{p.note}</div>}
                  <div className="text-[10px] text-ink-400">{p.daysAgo === 0 ? '今天' : `${p.daysAgo} 天前`}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 面试评价 */}
        {c.evaluations.length > 0 && (
          <div className="card p-3">
            <h3 className="mb-2 text-sm font-semibold text-ink-900">面试评价</h3>
            <div className="space-y-3">
              {c.evaluations.map((ev, i) => (
                <div key={i} className="rounded-lg bg-ink-50 p-2.5">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-medium text-ink-700">
                      {ev.round} · {ev.interviewer}
                    </span>
                    <span className="text-xs font-semibold text-brand-600">{ev.score} 分</span>
                  </div>
                  <div className="mb-1.5 flex flex-wrap gap-1">
                    {ev.dims.map((d) => (
                      <span key={d.name} className="rounded bg-white px-1.5 py-0.5 text-[10px] text-ink-500">
                        {d.name} L{d.level}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-ink-600">亮点：{ev.highlight}</p>
                  <p className="text-[11px] text-ink-600">关注：{ev.concern}</p>
                  <p className="text-[11px] font-medium text-ink-700">结论：{ev.conclusion}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 简历原文 */}
        <div className="card overflow-hidden">
          <button onClick={() => setShowResume((s) => !s)} className="flex w-full items-center gap-2 px-3 py-2.5 text-sm font-semibold text-ink-900">
            <FileText size={15} className="text-brand-600" /> 简历原文
            <ChevronDown size={14} className={`ml-auto text-ink-400 transition-transform ${showResume ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {showResume && (
              <motion.pre
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden whitespace-pre-wrap border-t border-ink-100 bg-ink-50 px-3 py-2 font-sans text-[11px] leading-relaxed text-ink-600"
              >
                {c.resume}
              </motion.pre>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 底部操作：驱动记忆飞轮 */}
      <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-ink-100 bg-white p-3">
        <button
          onClick={() => act('shortlisted', '已通过 · 已回流小聘记忆')}
          className="btn flex-col gap-0.5 bg-brand-50 py-2 text-brand-700 hover:bg-brand-100"
          style={{ borderColor: STATUS_META.shortlisted.dot }}
        >
          <ThumbsUp size={16} /> 通过
        </button>
        <button
          onClick={() => act('hired', '已录用 · 已回流小聘记忆')}
          className="btn flex-col gap-0.5 bg-emerald-50 py-2 text-emerald-700 hover:bg-emerald-100"
        >
          <Award size={16} /> 录用
        </button>
        <button
          onClick={() => act('rejected', '已拒绝 · 已回流小聘记忆')}
          className="btn flex-col gap-0.5 bg-rose-50 py-2 text-rose-700 hover:bg-rose-100"
        >
          <XIcon size={16} /> 拒绝
        </button>
      </div>
    </div>
  )
}
