import { Link, useNavigate } from 'react-router-dom'
import { STATS, FUNNEL, SOURCE_DIST, CANDIDATES, SCHEDULE, TODAY_INDEX, candidateById } from '../../data/mock'
import { Avatar, Card, Funnel, Donut, ScoreBadge } from '../components/ui'

export default function Dashboard() {
  const nav = useNavigate()
  const todayInterviews = SCHEDULE.filter((e) => e.kind === 'interview' && e.day === TODAY_INDEX)
  const topRecommend = CANDIDATES.filter((c) => c.score >= 82).slice(0, 3)

  const metrics = [
    { label: '在招岗位', value: STATS.openJobs, sub: '全部进行中', to: '/demo/jobs', color: '#2E5BFF' },
    { label: '简历总数', value: STATS.totalApplicants, sub: `今日新增 ${STATS.newToday}`, to: '/demo/pool', color: '#13C2C2' },
    { label: '达标候选', value: STATS.qualified, sub: '评分 ≥ 80', to: '/demo/pool', color: '#10B981' },
    { label: '今日面试', value: STATS.interviewToday, sub: '点击查看', to: '/demo/reports', color: '#F59E0B' }
  ]

  return (
    <div className="min-h-full pb-6">
      {/* 顶部品牌区 */}
      <header className="bg-gradient-to-br from-ink via-[#173461] to-[#1E3FB3] text-white px-4 pt-4 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo />
            <div>
              <div className="font-semibold leading-tight">聘易 HireEasy</div>
              <div className="text-[11px] text-white/60">聘易科技 · AI 招聘工作台</div>
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-sm">老</div>
        </div>
        <div className="mt-4">
          <div className="text-sm text-white/70">早上好，老板 👋</div>
          <div className="text-[13px] text-white/90 mt-1 leading-relaxed">
            小聘已为你梳理今日招聘：<b className="text-white">{STATS.newToday}</b> 份新简历待筛、
            <b className="text-white">{todayInterviews.length || STATS.interviewToday}</b> 场面试待进行、
            <b className="text-white">2</b> 位 Offer 候选待跟进。
          </div>
        </div>
      </header>

      {/* 指标卡 */}
      <div className="px-4 -mt-3 grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <button key={m.label} onClick={() => nav(m.to)} className="text-left">
            <Card className="p-3 active:scale-[0.98] transition">
              <div className="text-[11px] text-slate-400">{m.label}</div>
              <div className="text-2xl font-bold mt-0.5" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{m.sub}</div>
            </Card>
          </button>
        ))}
      </div>

      {/* 快捷技能 */}
      <div className="px-4 mt-4">
        <div className="text-sm font-semibold mb-2">AI 技能</div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: '搜人才', to: '/demo/chat', icon: '🔍', tone: '#2E5BFF' },
            { label: '生成JD', to: '/demo/jobs', icon: '📝', tone: '#13C2C2' },
            { label: '出面试题', to: '/demo/interview', icon: '🎯', tone: '#F59E0B' },
            { label: '写汇报', to: '/demo/reports', icon: '📊', tone: '#8B5CF6' },
            { label: '面试报告', to: '/demo/interview', icon: '📄', tone: '#10B981' },
            { label: '知识库', to: '/demo/knowledge', icon: '📚', tone: '#0EA5E9' },
            { label: '招聘海报', to: '/demo/jobs', icon: '🖼️', tone: '#EC4899' },
            { label: '问小聘', to: '/demo/chat', icon: '💬', tone: '#6366F1' }
          ].map((s) => (
            <Link key={s.label} to={s.to} className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: s.tone + '14' }}>
                {s.icon}
              </div>
              <span className="text-[11px] text-slate-600">{s.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 招聘漏斗 */}
      <div className="px-4 mt-5">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">招聘漏斗</div>
            <span className="text-[11px] text-slate-400">转化率 {Math.round((STATS.hired / STATS.totalApplicants) * 100)}%</span>
          </div>
          <Funnel data={FUNNEL} />
        </Card>
      </div>

      {/* 来源分布 */}
      <div className="px-4 mt-4">
        <Card className="p-4">
          <div className="text-sm font-semibold mb-2">候选人来源</div>
          <Donut data={SOURCE_DIST} />
        </Card>
      </div>

      {/* 今日面试 */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-semibold">今日面试</div>
          <Link to="/demo/reports" className="text-[11px] text-brand">
            日历 →
          </Link>
        </div>
        <div className="space-y-2">
          {(todayInterviews.length ? todayInterviews : SCHEDULE.filter((e) => e.kind === 'interview').slice(0, 3)).map((e) => {
            const c = e.candidateId ? candidateById(e.candidateId) : undefined
            return (
              <Card key={e.id} className="p-3 flex items-center gap-3">
                <div className="text-center w-12 shrink-0">
                  <div className="text-lg font-bold text-brand">{e.hour}:00</div>
                  <div className="text-[10px] text-slate-400">线上</div>
                </div>
                {c && <Avatar name={c.name} hue={c.avatarHue} size={36} />}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{c?.name ?? e.title}</div>
                  <div className="text-[11px] text-slate-400 truncate">{c?.currentTitle}</div>
                </div>
                {c && (
                  <button onClick={() => nav(`/demo/interview`)} className="text-[11px] px-2.5 py-1 rounded-full bg-brand-soft text-brand">
                    面试材料
                  </button>
                )}
              </Card>
            )
          })}
        </div>
      </div>

      {/* 小聘推荐 */}
      <div className="px-4 mt-4">
        <div className="text-sm font-semibold mb-2">小聘今日优选</div>
        <div className="space-y-2">
          {topRecommend.map((c) => (
            <Link key={c.id} to={`/demo/candidate/${c.id}`}>
              <Card className="p-3 flex items-center gap-3 active:scale-[0.99] transition">
                <Avatar name={c.name} hue={c.avatarHue} size={40} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {c.currentTitle} · {c.years}年 · {c.city}
                  </div>
                </div>
                <ScoreBadge score={c.score} />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function Logo() {
  return (
    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center font-bold text-lg">聘</div>
  )
}
