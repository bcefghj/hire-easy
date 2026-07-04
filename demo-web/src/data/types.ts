// 领域类型：对齐电脑版 src/shared/types.ts 的核心字段（为 demo 精简）
export type CandidateStatus =
  | 'new'
  | 'screening'
  | 'shortlisted'
  | 'interview'
  | 'offer'
  | 'hired'
  | 'rejected'

export interface Job {
  id: string
  key: string
  title: string
  department: string
  salaryRange: string
  headcount: number
  status: 'open'
  mustHave: string[]
  niceToHave: string[]
  jdDuty: string[]
  jdReq: string[]
  applied: number
  qualified: number
  createdDaysAgo: number
}

export interface EvidenceItem {
  dimension: string
  score: number
  level: number // BARS L1-5
  anchor: string // 行为锚点
  reason: string // 依据
  jdRef?: string // JD 引用
  negative?: boolean // 是否为红线/负向
}

export interface PipelineStep {
  stage: string
  daysAgo: number
  note?: string
}

export interface Evaluation {
  round: string
  interviewer: string
  score: number
  dims: { name: string; level: number }[]
  highlight: string
  concern: string
  conclusion: string
}

export interface Candidate {
  id: string
  name: string
  avatarColor: string
  initials: string
  phone: string
  email: string
  city: string
  education: string
  years: number
  currentTitle: string
  currentCompany: string
  expectedSalary: string
  skills: string[]
  source: string
  jobId: string
  jobTitle: string
  status: CandidateStatus
  score: number
  evidence: EvidenceItem[]
  matchReport: string
  evaluations: Evaluation[]
  pipeline: PipelineStep[]
  appliedDaysAgo: number
  resume: string
  starred?: boolean
}

export interface CalendarEvent {
  id: string
  kind: 'interview' | 'task' | 'followup'
  title: string
  candidateName?: string
  dayOffset: number // 相对今天
  hour: number
  minute: number
  durationMin: number
  note?: string
  done?: boolean
}

export interface MemoryPref {
  text: string
  strength: number // 0-100
  confidence: number // 0-100
  learnedFrom: number
}

export interface KbDoc {
  id: string
  title: string
  type: 'doc' | 'quiz' | 'code'
  meta: string
  tag: string
}
