import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { candidateById, jobById } from '../../data/mock'
import { Screen } from '../DemoShell'
import { Avatar, Card, Radar, ScoreBadge, StatusPill, Tag, Bar } from '../components/ui'

export default function CandidateDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const c = id ? candidateById(id) : undefined
  const [open, setOpen] = useState<number | null>(0)
  if (!c) return <Screen title="候选人" back><div>未找到</div></Screen>
  const job = jobById(c.jobId)

  return (
    <Screen title={c.name} back>
      {/* 头部信息 */}
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <Avatar name={c.name} hue={c.avatarHue} size={56} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">{c.name}</span>
              <StatusPill status={c.status} />
            </div>
            <div className="text-[12px] text-slate-400 mt-0.5">
              {c.currentTitle} · {c.years}年 · {c.education}
            </div>
            <div className="text-[12px] text-slate-400">
              {c.city} · 期望 {c.expectedSalary} · 来源 {c.source}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {c.skills.map((s) => (
            <Tag key={s} tone={job?.mustHave.includes(s) ? 'brand' : 'soft'}>
              {s}
            </Tag>
          ))}
        </div>
      </Card>

      {/* 综合评分 + 雷达 */}
      <Card className="p-4 mt-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">综合匹配度</div>
            <div className="text-[11px] text-slate-400">应聘：{job?.title}</div>
          </div>
          <div className="text-right">
            <ScoreBadge score={c.score} size="lg" />
            <div className="text-[10px] text-slate-400">多维加权 · 可解释</div>
          </div>
        </div>
        <div className="flex justify-center mt-1">
          <Radar dims={c.dims.map((d) => ({ dimension: d.dimension, score: d.score }))} />
        </div>
        {c.risk && (
          <div className="mt-1 text-[12px] text-amber-600 bg-amber-50 rounded-lg px-3 py-2 flex gap-2">
            <span>⚠️</span>
            <span>{c.risk}（红线提示）</span>
          </div>
        )}
      </Card>

      {/* BARS 可解释打分 */}
      <div className="mt-3">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-semibold">评分明细（点击展开依据）</div>
          <span className="text-[11px] text-slate-400">BARS 行为锚定</span>
        </div>
        <div className="space-y-2">
          {c.dims.map((d, i) => (
            <Card key={d.dimension} className="overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full p-3 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{d.dimension}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400">权重 {Math.round(d.weight * 100)}%</span>
                    <span className="text-sm font-bold" style={{ color: d.score >= 80 ? '#10B981' : d.score >= 60 ? '#2E5BFF' : '#F59E0B' }}>
                      {d.score}
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" style={{ transform: open === i ? 'rotate(180deg)' : '', transition: '.2s' }}>
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Bar value={d.score} color={d.score >= 80 ? '#10B981' : d.score >= 60 ? '#2E5BFF' : '#F59E0B'} />
                  <div className="flex gap-0.5 shrink-0">
                    {[1, 2, 3, 4, 5].map((lv) => (
                      <span key={lv} className={`w-1.5 h-1.5 rounded-full ${lv <= d.level ? 'bg-brand' : 'bg-slate-200'}`} />
                    ))}
                  </div>
                </div>
              </button>
              {open === i && (
                <div className="px-3 pb-3 -mt-1 text-[12px] space-y-2 animate-fadeUp">
                  <div className="bg-brand-soft rounded-lg px-3 py-2">
                    <span className="text-brand font-medium">L{d.level} 锚点：</span>
                    <span className="text-slate-600">{d.anchor}</span>
                  </div>
                  <div className="text-slate-600 leading-relaxed">
                    <span className="font-medium text-ink">打分依据：</span>
                    {d.reason}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {d.citations.map((cit) => (
                      <span key={cit} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                        📎 {cit}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
        <div className="mt-2 text-[11px] text-slate-400 leading-relaxed bg-white rounded-xl p-3">
          <b className="text-slate-600">小聘说明：</b>
          {c.summary} 评分权重已根据你过往的录用反馈自动校准（稳定性权重↑）。
        </div>
      </div>

      {/* 流程时间线 */}
      <div className="mt-3">
        <div className="text-sm font-semibold mb-2">流程时间线</div>
        <Card className="p-4">
          <div className="space-y-3">
            {c.pipeline.map((p, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full ${i === c.pipeline.length - 1 ? 'bg-brand' : 'bg-slate-300'}`} />
                  {i < c.pipeline.length - 1 && <div className="w-px flex-1 bg-slate-200 my-0.5" />}
                </div>
                <div className="-mt-0.5 pb-1">
                  <div className="text-sm font-medium">{p.stage}</div>
                  <div className="text-[11px] text-slate-400">
                    {p.at}
                    {p.note ? ` · ${p.note}` : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 简历摘要 */}
      <div className="mt-3">
        <div className="text-sm font-semibold mb-2">简历摘要</div>
        <Card className="p-4 text-[12px] text-slate-600 leading-relaxed space-y-1">
          {c.resume.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </Card>
      </div>

      {/* 操作 */}
      <div className="grid grid-cols-3 gap-2 mt-4 mb-2">
        <button onClick={() => nav('/demo/chat')} className="py-2.5 rounded-xl bg-brand text-white text-sm font-medium">
          联系候选人
        </button>
        <button onClick={() => nav('/demo/interview')} className="py-2.5 rounded-xl bg-white text-brand text-sm font-medium border border-brand/20">
          约面试
        </button>
        <button onClick={() => nav('/demo/interview')} className="py-2.5 rounded-xl bg-white text-slate-600 text-sm font-medium border border-slate-200">
          面试题
        </button>
      </div>
    </Screen>
  )
}
