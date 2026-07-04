// 聘易 Demo 假数据（确定性生成，复用聘易科技公司设定）
// 数据稳定：每次加载一致，便于演示与录屏。

export type CandidateStatus = 'new' | 'screening' | 'shortlisted' | 'interview' | 'offer' | 'hired' | 'rejected'

export const STATUS_LABEL: Record<CandidateStatus, string> = {
  new: '新投递',
  screening: '初筛',
  shortlisted: '待约面',
  interview: '面试中',
  offer: '已发Offer',
  hired: '已入职',
  rejected: '未通过'
}

export const STATUS_COLOR: Record<CandidateStatus, string> = {
  new: '#64748B',
  screening: '#2E5BFF',
  shortlisted: '#0EA5E9',
  interview: '#F59E0B',
  offer: '#8B5CF6',
  hired: '#10B981',
  rejected: '#EF4444'
}

export interface ScoreDim {
  dimension: string
  weight: number
  score: number // 0-100
  level: number // 1-5
  anchor: string
  reason: string
  citations: string[]
}

export interface PipelineStep {
  stage: string
  at: string
  note?: string
}

export interface Candidate {
  id: string
  name: string
  avatarHue: number
  phone: string
  email: string
  city: string
  education: string
  years: number
  currentTitle: string
  prevCompany: string
  expectedSalary: string
  skills: string[]
  source: string
  jobId: string
  status: CandidateStatus
  score: number
  appliedDaysAgo: number
  pipeline: PipelineStep[]
  dims: ScoreDim[]
  summary: string
  resume: string[]
  evalComment?: string
  evalScore?: number
  risk?: string
}

export interface Job {
  id: string
  title: string
  dept: string
  city: string
  salary: string
  headcount: number
  status: 'open' | 'paused'
  mustHave: string[]
  niceToHave: string[]
  duties: string[]
  reqs: string[]
  applicants: number
  createdDaysAgo: number
}

export const COMPANY = '聘易科技公司'

export const JOBS: Job[] = [
  {
    id: 'ops',
    title: '新媒体运营',
    dept: '市场部',
    city: '杭州',
    salary: '8k-14k',
    headcount: 2,
    status: 'open',
    mustHave: ['运营', '小红书', '抖音'],
    niceToHave: ['增长', '投放', '数据分析'],
    duties: [
      '负责公司小红书/抖音等新媒体账号的内容策划与日常运营',
      '通过选题、爆款拆解与数据复盘持续提升粉丝增长与转化',
      '策划并执行线上活动，配合投放提升 ROI'
    ],
    reqs: ['1-3 年新媒体运营经验，有独立做起账号的经历', '熟悉小红书/抖音平台机制与内容方法论', '数据敏感、执行力强、能扛结果'],
    applicants: 32,
    createdDaysAgo: 10
  },
  {
    id: 'java',
    title: 'Java 后端开发工程师',
    dept: '研发中心',
    city: '杭州',
    salary: '20k-35k',
    headcount: 1,
    status: 'open',
    mustHave: ['Java', 'Spring', 'MySQL'],
    niceToHave: ['Redis', '微服务', 'Kubernetes'],
    duties: ['负责核心业务系统的后端设计与开发', '保障服务的高可用、高性能与可扩展', '参与技术方案评审与线上问题排查'],
    reqs: ['3-5 年 Java 后端经验，扎实的 Spring/MySQL 功底', '熟悉分布式、缓存、消息队列等中间件', '有良好的工程素养与协作能力'],
    applicants: 41,
    createdDaysAgo: 12
  },
  {
    id: 'fe',
    title: '前端开发工程师',
    dept: '研发中心',
    city: '杭州',
    salary: '18k-30k',
    headcount: 1,
    status: 'open',
    mustHave: ['JavaScript', 'React'],
    niceToHave: ['TypeScript', 'Node', '性能优化'],
    duties: ['负责 Web 端产品的前端架构与开发', '与设计/后端协作，交付高质量交互体验', '推动前端工程化与性能优化'],
    reqs: ['3 年以上前端经验，精通 React 及其生态', '熟悉 TypeScript、工程化与性能优化', '对体验与细节有追求'],
    applicants: 37,
    createdDaysAgo: 11
  },
  {
    id: 'pm',
    title: '产品经理（B端 SaaS）',
    dept: '产品部',
    city: '上海',
    salary: '15k-28k',
    headcount: 1,
    status: 'open',
    mustHave: ['产品设计', '需求分析'],
    niceToHave: ['数据分析', '项目管理'],
    duties: ['负责 SaaS 产品线的需求分析、方案设计与迭代', '深入业务场景，输出 PRD 并推动落地', '通过数据驱动持续优化产品'],
    reqs: ['3 年以上 B 端产品经验', '结构化思考强，能独立负责模块', '懂技术、会沟通、拿结果'],
    applicants: 29,
    createdDaysAgo: 9
  },
  {
    id: 'ui',
    title: 'UI 设计师',
    dept: '设计部',
    city: '杭州',
    salary: '12k-20k',
    headcount: 1,
    status: 'open',
    mustHave: ['UI', 'Figma'],
    niceToHave: ['交互', '插画'],
    duties: ['负责产品界面视觉与交互设计', '沉淀并维护设计规范与组件库', '配合市场产出运营物料'],
    reqs: ['3 年以上 UI 设计经验，作品集优秀', '精通 Figma，懂交互与设计规范', '审美在线、能独立交付'],
    applicants: 24,
    createdDaysAgo: 8
  }
]

// ---- 确定性随机 ----
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const SURNAME = '李王张刘陈杨黄赵周吴徐孙马朱胡郭何高林罗郑梁谢宋唐许韩冯邓曹彭曾肖田'.split('')
const GIVEN = '伟芳娜敏静秀丽强磊军洋勇艳杰娟涛明超霞平刚桂英华建文辉力俊峰玲兰宇浩然子轩梓涵欣怡雨'.split('')
const SCHOOLS = ['浙江大学', '武汉大学', '华中科技大学', '电子科技大学', '南京大学', '中山大学', '四川大学', '某双一流高校', '某 211 院校']
const COMPANIES = ['字节跳动', '阿里巴巴', '腾讯', '美团', '京东', '小米', '网易', '某成长期 SaaS 公司', '某互联网创业公司', '某 MCN 机构']
const CITIES = ['北京', '上海', '杭州', '深圳', '广州', '成都', '武汉', '南京']
const SOURCES = ['智联', '智联', 'BOSS直聘', '邮箱', '微信', '内推']
const EDU = ['大专', '本科', '本科', '本科', '硕士', '硕士']

const SKILL_POOL: Record<string, string[]> = {
  ops: ['运营', '小红书', '抖音', '增长', '投放', 'SEO', '社群', '新媒体', '数据分析', '文案'],
  java: ['Java', 'Spring', 'MySQL', 'Redis', 'Kafka', '微服务', 'Docker', 'Kubernetes', '分布式'],
  fe: ['JavaScript', 'TypeScript', 'React', 'Vue', 'Node', 'Webpack', 'CSS', '性能优化'],
  pm: ['产品设计', '需求分析', 'Axure', '数据分析', '项目管理', 'SQL', '用户研究'],
  ui: ['UI', 'Figma', 'Sketch', 'Photoshop', '交互', '设计规范', '插画']
}
const TITLES: Record<string, string[]> = {
  ops: ['新媒体运营', '内容运营', '社群运营', '增长运营'],
  java: ['Java开发工程师', '后端工程师', '高级Java工程师'],
  fe: ['前端工程师', '高级前端', 'Web前端', 'React工程师'],
  pm: ['产品经理', '高级产品经理', 'B端产品'],
  ui: ['UI设计师', '视觉设计师', '交互设计师']
}

const DIM_DEFS = [
  { dimension: '技能匹配', weight: 0.35 },
  { dimension: '经验深度', weight: 0.25 },
  { dimension: '稳定性', weight: 0.15 },
  { dimension: '新鲜度', weight: 0.1 },
  { dimension: '综合印象', weight: 0.15 }
]

const ANCHORS: Record<string, string[]> = {
  技能匹配: ['核心技能基本缺失', '满足部分硬性要求', '硬性要求全部命中', '硬性+部分加分项命中', '硬性与加分项几乎全覆盖'],
  经验深度: ['经验明显不足', '经验偏浅但可培养', '经验匹配岗位区间', '经验扎实有深度', '资深且有体系化沉淀'],
  稳定性: ['频繁跳槽，风险高', '稳定性一般', '在职周期合理', '稳定性较好', '长期稳定，忠诚度高'],
  新鲜度: ['简历久未更新', '近月有更新', '近两周活跃', '近一周活跃', '今日活跃，意向强'],
  综合印象: ['整体偏弱', '中规中矩', '符合预期', '亮点突出', '高度契合，强烈推荐']
}

function pick<T>(r: () => number, a: T[], n: number): T[] {
  const c = [...a]
  const out: T[] = []
  for (let i = 0; i < n && c.length; i++) out.push(c.splice(Math.floor(r() * c.length), 1)[0])
  return out
}

function statusFor(r: number): CandidateStatus {
  if (r < 0.4) return 'new'
  if (r < 0.58) return 'screening'
  if (r < 0.73) return 'shortlisted'
  if (r < 0.87) return 'interview'
  if (r < 0.93) return 'offer'
  if (r < 0.97) return 'hired'
  return 'rejected'
}

function buildPipeline(status: CandidateStatus, daysAgo: number): PipelineStep[] {
  const d = (off: number) => `${Math.max(0, daysAgo - off)} 天前`
  const p: PipelineStep[] = [{ stage: '投递', at: d(0) }]
  if (status === 'new') return p
  p.push({ stage: '初筛', at: d(0), note: 'HR 初筛通过' })
  if (status === 'screening') return p
  if (status === 'rejected') {
    p.push({ stage: '淘汰', at: d(1), note: '与岗位匹配度不足' })
    return p
  }
  if (status === 'shortlisted') return p
  p.push({ stage: '面试', at: d(2), note: '完成单轮面试' })
  if (status === 'interview') return p
  if (status === 'offer') {
    p.push({ stage: 'Offer', at: d(3), note: '已发 Offer，待回复' })
    return p
  }
  p.push({ stage: 'Offer', at: d(3), note: '已发 Offer' })
  p.push({ stage: '入职', at: d(7), note: '已入职' })
  return p
}

function buildDims(r: () => number, base: number, skills: string[], must: string[], unstable: boolean): ScoreDim[] {
  const hitMust = must.filter((m) => skills.some((s) => s.toLowerCase().includes(m.toLowerCase()))).length
  const skillScore = Math.round((hitMust / must.length) * 70 + 20 + r() * 10)
  const dimScores: Record<string, number> = {
    技能匹配: Math.min(98, skillScore),
    经验深度: Math.round(55 + r() * 40),
    稳定性: unstable ? Math.round(35 + r() * 20) : Math.round(70 + r() * 25),
    新鲜度: Math.round(55 + r() * 40),
    综合印象: Math.min(97, Math.round(base + (r() - 0.5) * 12))
  }
  return DIM_DEFS.map((d) => {
    const sc = dimScores[d.dimension]
    const level = Math.max(1, Math.min(5, Math.round(sc / 20)))
    return {
      dimension: d.dimension,
      weight: d.weight,
      score: sc,
      level,
      anchor: ANCHORS[d.dimension][level - 1],
      reason: reasonFor(d.dimension, sc, skills, must),
      citations: citationFor(d.dimension, must)
    }
  })
}

function reasonFor(dim: string, sc: number, skills: string[], must: string[]): string {
  switch (dim) {
    case '技能匹配':
      return `简历命中硬性要求 [${must.join('、')}] 中的 ${must.filter((m) => skills.some((s) => s.includes(m))).join('、') || '部分'}；掌握 ${skills.slice(0, 3).join('、')}。`
    case '经验深度':
      return sc >= 75 ? '主导过完整项目，关键指标有量化结果，经验扎实。' : '有相关经验但深度一般，需进一步面试确认。'
    case '稳定性':
      return sc >= 70 ? '历史在职周期合理，无频繁跳槽迹象。' : '存在较短在职周期，建议面试核实离职原因。'
    case '新鲜度':
      return sc >= 75 ? '简历近期活跃，求职意向强，建议尽快联系。' : '简历更新时间一般。'
    default:
      return sc >= 80 ? '综合素质与岗位高度契合，强烈建议推进。' : '综合表现符合预期，可纳入候选。'
  }
}

function citationFor(dim: string, must: string[]): string[] {
  switch (dim) {
    case '技能匹配':
      return [`JD 硬性要求：${must.join('、')}`, '知识库：岗位能力模型 v2']
    case '经验深度':
      return ['JD 任职要求第 1 条', '记忆偏好：偏好有完整项目闭环经验']
    case '稳定性':
      return ['记忆偏好：稳定性权重↑（历史录用反馈）']
    case '新鲜度':
      return ['系统信号：简历最近活跃时间']
    default:
      return ['多维加权综合', '历史录用画像对比']
  }
}

const SUMMARIES = [
  '硬性技能全部命中，项目经历扎实，建议优先安排面试。',
  '专业能力达标，稳定性需在面试中重点确认。',
  '亮点突出，与岗位画像高度匹配，强烈推荐。',
  '基础不错但深度略欠，可作为备选梯队。',
  '近期活跃、意向强，建议今日内联系。'
]

const EVAL_COMMENTS = [
  '沟通顺畅，项目经历扎实，建议推进下一轮。',
  '专业能力达标，对业务理解到位。',
  '亮点突出，与岗位高度匹配。',
  '基础扎实，深度略欠，综合可接受。'
]

function gen(): Candidate[] {
  const out: Candidate[] = []
  JOBS.forEach((job, ji) => {
    const r = mulberry32(1000 + ji * 97)
    const PER = 14
    for (let i = 0; i < PER; i++) {
      const years = Math.floor(r() * 9) + 1
      const name = SURNAME[Math.floor(r() * SURNAME.length)] + GIVEN[Math.floor(r() * GIVEN.length)] + (r() > 0.5 ? GIVEN[Math.floor(r() * GIVEN.length)] : '')
      const edu = EDU[Math.floor(r() * EDU.length)]
      const title = TITLES[job.id][Math.floor(r() * TITLES[job.id].length)]
      const skills = pick(r, SKILL_POOL[job.id], 3 + Math.floor(r() * 3))
      const unstable = r() < 0.15
      const status = statusFor(r())
      const daysAgo = r() < 0.18 ? 0 : Math.floor(r() * 30)
      const dims = buildDims(r, 60 + r() * 30, skills, job.mustHave, unstable)
      const score = Math.round(dims.reduce((a, d) => a + d.score * d.weight, 0))
      const prevCompany = COMPANIES[Math.floor(r() * COMPANIES.length)]
      const city = CITIES[Math.floor(r() * CITIES.length)]
      const done = status === 'interview' || status === 'offer' || status === 'hired'
      out.push({
        id: `${job.id}_${i}`,
        name,
        avatarHue: Math.floor(r() * 360),
        phone: '1' + ['3', '5', '7', '8', '9'][Math.floor(r() * 5)] + Math.floor(r() * 1e9).toString().padStart(9, '0'),
        email: Math.random().toString(36).slice(2, 8) + '@' + ['163.com', 'qq.com', 'gmail.com'][Math.floor(r() * 3)],
        city,
        education: edu,
        years,
        currentTitle: title,
        prevCompany,
        expectedSalary: `${8 + years}k-${14 + years * 2}k`,
        skills,
        source: SOURCES[Math.floor(r() * SOURCES.length)],
        jobId: job.id,
        status,
        score,
        appliedDaysAgo: daysAgo,
        pipeline: buildPipeline(status, daysAgo),
        dims,
        summary: SUMMARIES[Math.floor(r() * SUMMARIES.length)],
        resume: [
          `${prevCompany}　${title}　（${Math.max(1, years - 1)} 年）`,
          `· 主导 ${skills[0]} 相关核心工作，关键指标提升 ${10 + Math.floor(r() * 50)}%；`,
          `· 熟练使用 ${skills.slice(0, 3).join('、')}，沉淀了一套可复用方法论；`,
          unstable ? '· 期间有过两次跳槽，平均在职约 10 个月。' : '· 在职期间稳定，深度参与多个核心项目。',
          `教育背景：${SCHOOLS[Math.floor(r() * SCHOOLS.length)]}　${edu}`
        ],
        evalComment: done ? EVAL_COMMENTS[Math.floor(r() * EVAL_COMMENTS.length)] : undefined,
        evalScore: done ? 70 + Math.floor(r() * 25) : undefined,
        risk: unstable ? '稳定性风险：历史在职周期偏短' : undefined
      })
    }
  })
  // 排序：分数高的靠前
  return out.sort((a, b) => b.score - a.score)
}

export const CANDIDATES: Candidate[] = gen()

export function candidatesByJob(jobId: string): Candidate[] {
  return CANDIDATES.filter((c) => c.jobId === jobId)
}
export function candidateById(id: string): Candidate | undefined {
  return CANDIDATES.find((c) => c.id === id)
}
export function jobById(id: string): Job | undefined {
  return JOBS.find((j) => j.id === id)
}

// ---- 工作台统计 ----
export const STATS = {
  openJobs: JOBS.length,
  totalApplicants: CANDIDATES.length,
  newToday: CANDIDATES.filter((c) => c.appliedDaysAgo === 0).length,
  qualified: CANDIDATES.filter((c) => c.score >= 80).length,
  interviewToday: 3,
  hired: CANDIDATES.filter((c) => c.status === 'hired').length
}

// 招聘漏斗
export const FUNNEL = [
  { label: '简历投递', value: CANDIDATES.length },
  { label: '初筛通过', value: CANDIDATES.filter((c) => c.status !== 'new').length },
  { label: '进入面试', value: CANDIDATES.filter((c) => ['interview', 'offer', 'hired'].includes(c.status)).length },
  { label: '发出 Offer', value: CANDIDATES.filter((c) => ['offer', 'hired'].includes(c.status)).length },
  { label: '成功入职', value: CANDIDATES.filter((c) => c.status === 'hired').length }
]

// 来源分布
export const SOURCE_DIST = (() => {
  const m: Record<string, number> = {}
  CANDIDATES.forEach((c) => (m[c.source] = (m[c.source] || 0) + 1))
  return Object.entries(m)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
})()

// ---- 本周日历 ----
export interface SchedEvent {
  id: string
  day: number // 0=周一
  hour: number
  title: string
  candidateId?: string
  kind: 'interview' | 'task' | 'followup'
}
export const WEEK_DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
export const SCHEDULE: SchedEvent[] = (() => {
  const interviewees = CANDIDATES.filter((c) => c.status === 'interview').slice(0, 7)
  const slots = [10, 14, 16]
  const evs: SchedEvent[] = interviewees.map((c, i) => ({
    id: 'ev' + i,
    day: i % 5,
    hour: slots[i % slots.length],
    title: `面试 ${c.name}`,
    candidateId: c.id,
    kind: 'interview'
  }))
  evs.push({ id: 'task1', day: new Date().getDay() === 0 ? 6 : new Date().getDay() - 1, hour: 11, title: '跟进 Offer 候选人入职意向', kind: 'task' })
  evs.push({ id: 'task2', day: new Date().getDay() === 0 ? 6 : new Date().getDay() - 1, hour: 17, title: '刷新智联/BOSS 职位，处理新简历', kind: 'followup' })
  return evs
})()

export const TODAY_INDEX = (() => {
  const d = new Date().getDay()
  return d === 0 ? 6 : d - 1
})()
