import { useState } from 'react'
import { Screen } from '../DemoShell'
import { Card, Funnel, Donut } from '../components/ui'
import { FUNNEL, SOURCE_DIST, STATS, SCHEDULE, WEEK_DAYS, TODAY_INDEX, candidateById } from '../../data/mock'

export default function Reports() {
  const [tab, setTab] = useState<'cal' | 'word' | 'ppt' | 'excel'>('cal')
  return (
    <Screen title="日历与汇报" back>
      <div className="flex gap-2 text-sm overflow-x-auto no-scrollbar">
        {(
          [
            ['cal', '本周日历'],
            ['word', 'Word 汇报'],
            ['ppt', 'PPT 路演'],
            ['excel', 'Excel 数据']
          ] as const
        ).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`shrink-0 px-3 py-1.5 rounded-full ${tab === k ? 'bg-brand text-white' : 'bg-white text-slate-500'}`}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'cal' && <WeekCalendar />}
      {tab === 'word' && <WordPreview />}
      {tab === 'ppt' && <PptPreview />}
      {tab === 'excel' && <ExcelPreview />}
    </Screen>
  )
}

function WeekCalendar() {
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17]
  return (
    <div className="mt-3">
      <Card className="p-3 overflow-x-auto no-scrollbar">
        <div className="grid grid-cols-[40px_repeat(5,1fr)] gap-1 min-w-[520px]">
          <div />
          {WEEK_DAYS.slice(0, 5).map((d, i) => (
            <div key={d} className={`text-center text-[12px] py-1 rounded-lg ${i === TODAY_INDEX ? 'bg-brand text-white font-semibold' : 'text-slate-500'}`}>
              {d}
            </div>
          ))}
          {hours.map((h) => (
            <Row key={h} hour={h} />
          ))}
        </div>
      </Card>
      <div className="text-[11px] text-slate-400 mt-2">支持「月视图 / 周视图」切换；点击面试事件可直达候选人与面试材料。</div>
    </div>
  )
}

function Row({ hour }: { hour: number }) {
  const cells = [0, 1, 2, 3, 4].map((day) => SCHEDULE.find((e) => e.day === day && e.hour === hour))
  return (
    <>
      <div className="text-[10px] text-slate-400 text-right pr-1 py-1">{hour}:00</div>
      {cells.map((e, i) => (
        <div key={i} className="min-h-[34px] border-t border-slate-50 py-0.5">
          {e && (
            <div
              className="rounded-md px-1.5 py-1 text-[10px] leading-tight text-white"
              style={{ background: e.kind === 'interview' ? '#2E5BFF' : e.kind === 'task' ? '#F59E0B' : '#10B981' }}
            >
              {e.candidateId ? candidateById(e.candidateId)?.name + ' 面试' : e.title}
            </div>
          )}
        </div>
      ))}
    </>
  )
}

function WordPreview() {
  return (
    <div className="mt-3">
      <div className="flex items-center gap-2 text-[11px] text-emerald-600 mb-2">
        <span className="px-2 py-0.5 rounded bg-emerald-50">AI 生成 + 可手动微调</span>
        <span className="text-slate-400">详细版 / 简洁版 / 数据版</span>
      </div>
      <Card className="p-5 bg-white">
        <div className="text-center border-b border-slate-100 pb-3">
          <div className="text-lg font-bold text-ink">聘易科技 · 本周招聘进展汇报</div>
          <div className="text-[11px] text-slate-400 mt-1">汇报人：HR · 周期：本周 · 生成：小聘 AI</div>
        </div>
        <h3 className="text-sm font-bold text-ink mt-3">一、整体概览</h3>
        <p className="text-[12px] text-slate-600 leading-relaxed mt-1">
          本周共开放 {STATS.openJobs} 个岗位，累计收到简历 {STATS.totalApplicants} 份，其中评分达标（≥80）{STATS.qualified} 份，
          进入面试 {FUNNEL[2].value} 人，发出 Offer {FUNNEL[3].value} 份，成功入职 {STATS.hired} 人。整体转化健康，前端与 Java 岗供给充足。
        </p>
        <h3 className="text-sm font-bold text-ink mt-3">二、漏斗与瓶颈</h3>
        <p className="text-[12px] text-slate-600 leading-relaxed mt-1">
          初筛到面试转化正常，主要瓶颈在「待约面 → 面试」环节，建议加快候选人触达。新媒体运营岗优质候选偏少，建议拓宽内推渠道。
        </p>
        <h3 className="text-sm font-bold text-ink mt-3">三、下周计划</h3>
        <ul className="text-[12px] text-slate-600 mt-1 space-y-1">
          <li>1. 推进 2 位 Offer 候选人入职确认；</li>
          <li>2. 完成前端岗终面并发出 Offer；</li>
          <li>3. 刷新智联/BOSS 职位，补充运营岗候选。</li>
        </ul>
      </Card>
      <button className="w-full mt-3 py-2.5 rounded-xl bg-brand text-white text-sm font-medium">导出 .docx</button>
    </div>
  )
}

function PptPreview() {
  const slides = [
    { t: '聘易科技 · 招聘周报', s: '封面 · 数据驱动的招聘进展', kind: 'cover' },
    { t: '关键指标', s: 'KPI 总览', kind: 'kpi' },
    { t: '招聘漏斗', s: '各阶段转化', kind: 'funnel' },
    { t: '候选人来源', s: '渠道占比', kind: 'donut' },
    { t: '下周计划', s: '行动项', kind: 'bullets' }
  ]
  return (
    <div className="mt-3 space-y-3">
      <div className="text-[11px] text-slate-400">PPT 路演版 · 含真实图表 · 可对话改稿</div>
      {slides.map((sl, i) => (
        <Card key={i} className="overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-ink to-[#1E3FB3] p-4 flex flex-col text-white relative">
            <div className="text-[10px] text-white/50">{i + 1} / {slides.length}</div>
            {sl.kind === 'cover' && (
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-xl font-black">{sl.t}</div>
                <div className="text-[11px] text-white/70 mt-1">{sl.s}</div>
              </div>
            )}
            {sl.kind === 'kpi' && (
              <div className="flex-1 grid grid-cols-3 gap-2 items-center">
                {[['简历', STATS.totalApplicants], ['达标', STATS.qualified], ['入职', STATS.hired]].map(([l, v]) => (
                  <div key={l as string} className="bg-white/10 rounded-lg p-2 text-center">
                    <div className="text-lg font-bold">{v as number}</div>
                    <div className="text-[10px] text-white/60">{l as string}</div>
                  </div>
                ))}
              </div>
            )}
            {sl.kind === 'funnel' && (
              <div className="flex-1 flex flex-col justify-center gap-1">
                {FUNNEL.map((f, fi) => (
                  <div key={fi} className="flex items-center gap-2">
                    <div className="h-3 rounded bg-cyan2" style={{ width: `${(f.value / FUNNEL[0].value) * 100}%` }} />
                    <span className="text-[9px] text-white/70">{f.label} {f.value}</span>
                  </div>
                ))}
              </div>
            )}
            {sl.kind === 'donut' && (
              <div className="flex-1 flex items-center justify-center">
                <div className="bg-white rounded-xl p-2">
                  <Donut data={SOURCE_DIST.slice(0, 4)} size={96} />
                </div>
              </div>
            )}
            {sl.kind === 'bullets' && (
              <div className="flex-1 flex flex-col justify-center gap-1.5 text-sm">
                {['推进 Offer 候选入职', '完成前端终面', '补充运营岗候选'].map((b) => (
                  <div key={b} className="flex gap-2">
                    <span className="text-amber2">▸</span>
                    {b}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      ))}
      <button className="w-full py-2.5 rounded-xl bg-brand text-white text-sm font-medium">导出 .pptx</button>
    </div>
  )
}

function ExcelPreview() {
  const rows = [
    ['岗位', '投递', '初筛', '面试', 'Offer', '入职'],
    ['前端开发', '37', '21', '8', '3', '1'],
    ['Java 后端', '41', '24', '9', '2', '1'],
    ['产品经理', '29', '16', '6', '2', '0'],
    ['新媒体运营', '32', '18', '7', '1', '1'],
    ['UI 设计师', '24', '13', '5', '2', '1']
  ]
  return (
    <div className="mt-3">
      <div className="text-[11px] text-slate-400 mb-2">Excel 数据版 · 可筛选排序 · 多维表格底座</div>
      <Card className="overflow-x-auto no-scrollbar">
        <table className="w-full text-[12px]">
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className={ri === 0 ? 'bg-ink text-white' : ri % 2 ? 'bg-slate-50' : ''}>
                {r.map((cell, ci) => (
                  <td key={ci} className={`px-2.5 py-2 ${ci === 0 ? 'text-left font-medium' : 'text-center'} ${ri === 0 ? '' : ci === 0 ? 'text-ink' : 'text-slate-600'}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card className="p-4 mt-3">
        <div className="text-sm font-semibold mb-2">来源占比</div>
        <Donut data={SOURCE_DIST} size={120} />
      </Card>
      <button className="w-full mt-3 py-2.5 rounded-xl bg-brand text-white text-sm font-medium">导出 .xlsx</button>
    </div>
  )
}
