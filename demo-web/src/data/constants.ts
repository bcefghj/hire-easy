import type { CandidateStatus } from './types'

// 阶段色：对齐电脑版 TalentPool 阶段配色
export const STATUS_META: Record<CandidateStatus, { label: string; text: string; bg: string; dot: string }> = {
  new: { label: '新进', text: 'text-ink-600', bg: 'bg-ink-100', dot: '#8593a8' },
  screening: { label: '初筛', text: 'text-sky-700', bg: 'bg-sky-100', dot: '#0ea5e9' },
  shortlisted: { label: '已入围', text: 'text-brand-700', bg: 'bg-brand-50', dot: '#1f62f0' },
  interview: { label: '面试中', text: 'text-amber-700', bg: 'bg-amber-100', dot: '#f59e0b' },
  offer: { label: 'Offer', text: 'text-violet-700', bg: 'bg-violet-100', dot: '#8b5cf6' },
  hired: { label: '已录用', text: 'text-emerald-700', bg: 'bg-emerald-100', dot: '#10b981' },
  rejected: { label: '已拒绝', text: 'text-rose-700', bg: 'bg-rose-100', dot: '#ef4444' }
}

export const STATUS_ORDER: CandidateStatus[] = [
  'new',
  'screening',
  'shortlisted',
  'interview',
  'offer',
  'hired',
  'rejected'
]

// 导航项（对齐电脑版 FlowNav）；path 用于路由
export interface NavItem {
  key: string
  label: string
  desc: string
  icon: string // lucide 图标名
  path: string
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: '今日工作台', desc: '日历 · 待办 · 漏斗', icon: 'LayoutDashboard', path: '/dashboard' },
  { key: 'jobs', label: '岗位', desc: '在招岗位 · JD · 海报', icon: 'Briefcase', path: '/jobs' },
  { key: 'browser', label: '浏览器', desc: '智联 · AI 操控采集', icon: 'Globe', path: '/browser' },
  { key: 'pool', label: '人才库', desc: 'AI 筛选 · 看板', icon: 'Table2', path: '/pool' },
  { key: 'mdt', label: '数据中枢', desc: '多维表 · 表格/看板/画廊', icon: 'Database', path: '/datahub' },
  { key: 'knowledge', label: '企业知识库', desc: '文档/题库/代码库', icon: 'BookOpen', path: '/knowledge' },
  { key: 'interview', label: '面试 / 笔试', desc: '资料包 · 出题', icon: 'ClipboardList', path: '/interview' },
  { key: 'calendar', label: '日历', desc: '面试排期 · 提醒', icon: 'CalendarDays', path: '/calendar' },
  { key: 'report', label: '工作汇报', desc: 'PPT+Word+Excel 三件套', icon: 'Presentation', path: '/report' },
  { key: 'brain', label: '小聘记忆', desc: '越用越懂你', icon: 'BrainCircuit', path: '/brain' },
  { key: 'poster', label: '招聘海报', desc: '一键生成主视觉', icon: 'Image', path: '/poster' }
]

// 手机端底部 Tab
export const PHONE_TABS = [
  { key: 'dashboard', label: '工作台', icon: 'LayoutDashboard', path: '/dashboard' },
  { key: 'jobs', label: '岗位', icon: 'Briefcase', path: '/jobs' },
  { key: 'pool', label: '人才库', icon: 'Table2', path: '/pool' },
  { key: 'chat', label: '小聘', icon: 'Sparkles', path: '/chat' },
  { key: 'more', label: '更多', icon: 'Grip', path: '/more' }
]
