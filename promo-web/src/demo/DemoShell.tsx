import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Dashboard from './screens/Dashboard'
import Jobs from './screens/Jobs'
import JobDetail from './screens/JobDetail'
import TalentPool from './screens/TalentPool'
import CandidateDetail from './screens/CandidateDetail'
import Chat from './screens/Chat'
import Interview from './screens/Interview'
import Reports from './screens/Reports'
import Knowledge from './screens/Knowledge'

const TABS = [
  { to: '/demo', key: 'home', label: '工作台', icon: HomeIcon },
  { to: '/demo/jobs', key: 'jobs', label: '岗位', icon: BriefcaseIcon },
  { to: '/demo/pool', key: 'pool', label: '人才库', icon: UsersIcon },
  { to: '/demo/chat', key: 'chat', label: '小聘', icon: ChatIcon },
  { to: '/demo/reports', key: 'more', label: '汇报', icon: ReportIcon }
]

export default function DemoShell() {
  const loc = useLocation()
  const path = loc.pathname

  const activeKey = (() => {
    if (path === '/demo' || path === '/demo/') return 'home'
    if (path.startsWith('/demo/jobs')) return 'jobs'
    if (path.startsWith('/demo/pool') || path.startsWith('/demo/candidate')) return 'pool'
    if (path.startsWith('/demo/chat')) return 'chat'
    if (path.startsWith('/demo/reports') || path.startsWith('/demo/interview') || path.startsWith('/demo/knowledge')) return 'more'
    return 'home'
  })()

  return (
    <div className="min-h-screen w-full bg-slate-200 flex items-center justify-center sm:py-6">
      <div className="relative w-full sm:max-w-[420px] bg-[#F5F7FB] sm:rounded-[36px] sm:shadow-float overflow-hidden flex flex-col" style={{ height: '100dvh', maxHeight: 900 }}>
        {/* 内容区 */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="jobs" element={<Jobs />} />
            <Route path="jobs/:id" element={<JobDetail />} />
            <Route path="pool" element={<TalentPool />} />
            <Route path="candidate/:id" element={<CandidateDetail />} />
            <Route path="chat" element={<Chat />} />
            <Route path="interview" element={<Interview />} />
            <Route path="reports" element={<Reports />} />
            <Route path="knowledge" element={<Knowledge />} />
          </Routes>
        </div>
        {/* 底部导航 */}
        <nav className="shrink-0 bg-white border-t border-slate-100 grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
          {TABS.map((t) => {
            const Icon = t.icon
            const on = activeKey === t.key
            return (
              <Link key={t.key} to={t.to} className="flex flex-col items-center justify-center gap-0.5 py-2">
                <Icon active={on} />
                <span className={`text-[10px] ${on ? 'text-brand font-medium' : 'text-slate-400'}`}>{t.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export function Screen({ title, children, back, right }: { title: string; children: ReactNode; back?: boolean; right?: ReactNode }) {
  const nav = useNavigate()
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-20 bg-gradient-to-r from-ink to-[#16335c] text-white px-4 pt-3 pb-3 flex items-center gap-2">
        {back && (
          <button onClick={() => nav(-1)} className="w-8 h-8 -ml-1 flex items-center justify-center rounded-full active:bg-white/10">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        <h1 className="text-base font-semibold flex-1 truncate">{title}</h1>
        {right}
      </header>
      <div className="px-4 py-4">{children}</div>
    </div>
  )
}

function HomeIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2E5BFF' : '#94A3B8'} strokeWidth="2">
      <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function BriefcaseIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2E5BFF' : '#94A3B8'} strokeWidth="2">
      <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  )
}
function UsersIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2E5BFF' : '#94A3B8'} strokeWidth="2">
      <circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5" /><path d="M16 6a3 3 0 010 6M21 20c0-2-1-4-3-4.5" />
    </svg>
  )
}
function ChatIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2E5BFF' : '#94A3B8'} strokeWidth="2">
      <path d="M21 12a8 8 0 01-11.5 7.2L4 20l.8-5.5A8 8 0 1121 12z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function ReportIcon({ active }: { active?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#2E5BFF' : '#94A3B8'} strokeWidth="2">
      <rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </svg>
  )
}
