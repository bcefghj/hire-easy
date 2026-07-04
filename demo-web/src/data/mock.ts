import type {
  Candidate,
  CalendarEvent,
  CandidateStatus,
  EvidenceItem,
  Evaluation,
  Job,
  KbDoc,
  MemoryPref,
  PipelineStep
} from './types'

// 确定性随机（mulberry32），保证每次构建/刷新看到同一套"像模像样"的数据
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rng = mulberry32(20260705)
const rand = <T,>(a: T[]): T => a[Math.floor(rng() * a.length)]
const randInt = (min: number, max: number): number => Math.floor(rng() * (max - min + 1)) + min
function pick<T>(a: T[], n: number): T[] {
  const c = [...a]
  const out: T[] = []
  for (let i = 0; i < n && c.length; i++) out.push(c.splice(Math.floor(rng() * c.length), 1)[0])
  return out
}

export const COMPANY = '聘易科技公司'

const SURNAME = '李王张刘陈杨黄赵周吴徐孙马朱胡郭何高林罗郑梁谢宋唐许韩冯邓曹彭曾肖田'.split('')
const GIVEN = '伟芳娜敏静秀丽强磊军洋勇艳杰娟涛明超霞平刚桂英华建文辉力俊峰玲兰宇浩然子轩梓涵欣怡雨'.split('')
const SCHOOLS = ['浙江大学', '武汉大学', '华中科技大学', '电子科技大学', '南京大学', '中山大学', '四川大学', '某双一流高校', '某 211 院校']
const COMPANIES = ['某头部大厂', '某上市公司', '某独角兽', '某成长期 SaaS 公司', '某互联网创业公司', '某 MCN 机构', '某科技公司']
const CITIES = ['北京', '上海', '杭州', '深圳', '广州', '成都', '武汉', '南京']
const EDU = ['大专', '本科', '本科', '本科', '硕士', '硕士']
const AVATAR_COLORS = ['#1f62f0', '#3380fb', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#ef4444']

interface Track {
  key: string
  jobTitle: string
  dept: string
  salary: string
  headcount: number
  titles: string[]
  skills: string[]
  must: string[]
  nice: string[]
  jdDuty: string[]
  jdReq: string[]
}

const TRACKS: Track[] = [
  {
    key: 'ops',
    jobTitle: '新媒体运营',
    dept: '市场部',
    salary: '8k-14k',
    headcount: 2,
    titles: ['新媒体运营', '内容运营', '社群运营', '增长运营'],
    skills: ['运营', '小红书', '抖音', '增长', '投放', 'SEO', '社群', '新媒体', '数据分析', '文案'],
    must: ['运营', '小红书', '抖音'],
    nice: ['增长', '投放', '数据分析'],
    jdDuty: [
      '负责公司小红书/抖音等新媒体账号的内容策划与日常运营',
      '通过选题、爆款拆解与数据复盘持续提升粉丝增长与转化',
      '策划并执行线上活动，配合投放提升 ROI'
    ],
    jdReq: [
      '1-3 年新媒体运营经验，有独立做起账号的经历',
      '熟悉小红书/抖音平台机制与内容方法论',
      '数据敏感、执行力强、能扛结果'
    ]
  },
  {
    key: 'java',
    jobTitle: 'Java 后端开发工程师',
    dept: '研发中心',
    salary: '20k-35k',
    headcount: 1,
    titles: ['Java 开发工程师', '后端工程师', '高级 Java 工程师'],
    skills: ['Java', 'Spring', 'MySQL', 'Redis', 'Kafka', '微服务', 'Docker', 'Kubernetes', '分布式'],
    must: ['Java', 'Spring', 'MySQL'],
    nice: ['Redis', '微服务', 'Kubernetes'],
    jdDuty: ['负责核心业务系统的后端设计与开发', '保障服务的高可用、高性能与可扩展', '参与技术方案评审与线上问题排查'],
    jdReq: ['3-5 年 Java 后端经验，扎实的 Spring/MySQL 功底', '熟悉分布式、缓存、消息队列等中间件', '有良好的工程素养与协作能力']
  },
  {
    key: 'fe',
    jobTitle: '前端开发工程师',
    dept: '研发中心',
    salary: '18k-30k',
    headcount: 1,
    titles: ['前端工程师', '高级前端', 'Web 前端', 'React 工程师'],
    skills: ['JavaScript', 'TypeScript', 'React', 'Vue', 'Node', 'Webpack', 'CSS', '性能优化'],
    must: ['JavaScript', 'React'],
    nice: ['TypeScript', 'Node', '性能优化'],
    jdDuty: ['负责 Web 端产品的前端架构与开发', '与设计/后端协作，交付高质量交互体验', '推动前端工程化与性能优化'],
    jdReq: ['3 年以上前端经验，精通 React 及其生态', '熟悉 TypeScript、工程化与性能优化', '对体验与细节有追求']
  },
  {
    key: 'pm',
    jobTitle: '产品经理（B端 SaaS）',
    dept: '产品部',
    salary: '15k-28k',
    headcount: 1,
    titles: ['产品经理', '高级产品经理', 'B端产品'],
    skills: ['产品设计', '需求分析', 'Axure', '数据分析', '项目管理', 'SQL', '用户研究'],
    must: ['产品设计', '需求分析'],
    nice: ['数据分析', '项目管理'],
    jdDuty: ['负责 SaaS 产品线的需求分析、方案设计与迭代', '深入业务场景，输出 PRD 并推动落地', '通过数据驱动持续优化产品'],
    jdReq: ['3 年以上 B 端产品经验', '结构化思考强，能独立负责模块', '懂技术、会沟通、拿结果']
  },
  {
    key: 'ui',
    jobTitle: 'UI 设计师',
    dept: '设计部',
    salary: '12k-20k',
    headcount: 1,
    titles: ['UI 设计师', '视觉设计师', '交互设计师'],
    skills: ['UI', 'Figma', 'Sketch', 'Photoshop', '交互', '设计规范', '插画'],
    must: ['UI', 'Figma'],
    nice: ['交互', '插画'],
    jdDuty: ['负责产品界面视觉与交互设计', '沉淀并维护设计规范与组件库', '配合市场产出运营物料'],
    jdReq: ['3 年以上 UI 设计经验，作品集优秀', '精通 Figma，懂交互与设计规范', '审美在线、能独立交付']
  }
]

const STATUS_WEIGHTS: [CandidateStatus, number][] = [
  ['new', 0.2],
  ['screening', 0.18],
  ['shortlisted', 0.16],
  ['interview', 0.2],
  ['offer', 0.1],
  ['hired', 0.08],
  ['rejected', 0.08]
]
function rollStatus(): CandidateStatus {
  const r = rng()
  let acc = 0
  for (const [s, w] of STATUS_WEIGHTS) {
    acc += w
    if (r < acc) return s
  }
  return 'new'
}

function matchScore(skills: string[], years: number, t: Track): number {
  const hitMust = t.must.filter((m) => skills.some((s) => s.toLowerCase().includes(m.toLowerCase())))
  const hitNice = t.nice.filter((m) => skills.some((s) => s.toLowerCase().includes(m.toLowerCase())))
  const skill = (hitMust.length / t.must.length) * 60 + (hitNice.length / Math.max(1, t.nice.length)) * 20
  const expBonus = years >= 3 && years <= 8 ? 20 : years >= 1 ? 12 : 6
  return Math.min(98, Math.round(skill + expBonus))
}

function buildEvidence(skills: string[], years: number, edu: string, city: string, status: CandidateStatus, t: Track): EvidenceItem[] {
  const hitMust = t.must.filter((m) => skills.some((s) => s.toLowerCase().includes(m.toLowerCase())))
  const skillScore = Math.round((hitMust.length / t.must.length) * 100)
  const expScore = years >= 3 && years <= 8 ? randInt(82, 96) : years >= 1 ? randInt(58, 74) : randInt(35, 50)
  const eduScore = edu === '硕士' ? randInt(88, 96) : edu === '本科' ? randInt(74, 86) : randInt(45, 60)
  const stable = status !== 'rejected' ? randInt(70, 94) : randInt(30, 50)
  const prefCity = ['北京', '上海', '深圳', '杭州'].includes(city)
  const prefScore = prefCity ? randInt(80, 95) : randInt(58, 72)
  const projScore = randInt(62, 92)

  const items: EvidenceItem[] = [
    {
      dimension: '技能匹配',
      score: skillScore,
      level: Math.max(1, Math.round(skillScore / 20)),
      anchor: skillScore >= 66 ? 'L4 · 命中多数硬性要求' : skillScore >= 33 ? 'L2 · 部分命中' : 'L1 · 硬技能缺口大',
      reason: `硬性要求命中 ${hitMust.length}/${t.must.length}：${hitMust.join('、') || '无'}`,
      jdRef: `JD 要求：${t.must.join('、')}`,
      negative: skillScore < 34
    },
    {
      dimension: '经验年限',
      score: expScore,
      level: Math.max(1, Math.round(expScore / 20)),
      anchor: years >= 3 && years <= 8 ? 'L4 · 落在 3-5 年黄金区间' : 'L2 · 经验偏离偏好区间',
      reason: `${years} 年相关经验`,
      jdRef: '偏好：3-5 年匹配度最高'
    },
    {
      dimension: '项目深度',
      score: projScore,
      level: Math.max(1, Math.round(projScore / 20)),
      anchor: projScore >= 80 ? 'L4 · 有从 0 到 1 完整经历' : 'L3 · 参与过核心项目',
      reason: `熟练 ${skills.slice(0, 3).join('、')}，沉淀了可复用方法论`
    },
    {
      dimension: '稳定性',
      score: stable,
      level: Math.max(1, Math.round(stable / 20)),
      anchor: stable >= 70 ? 'L4 · 履历稳定' : 'L2 · 近两年有多次变动',
      reason: stable >= 70 ? '在职期间稳定，深度参与多个项目' : '近两年有过 2 次跳槽，平均在职约 10 个月',
      jdRef: '偏好：规避近两年多次短期跳槽',
      negative: stable < 55
    },
    {
      dimension: '偏好契合',
      score: prefScore,
      level: Math.max(1, Math.round(prefScore / 20)),
      anchor: prefScore >= 78 ? 'L4 · 高度契合已学到的用人偏好' : 'L3 · 部分契合',
      reason: `${prefCity ? '一线/新一线城市，到岗稳定性更好' : '所在城市偏离偏好'}；数据驱动、主动性强`,
      jdRef: '记忆中枢：偏好独立做起项目 / 数据驱动'
    },
    {
      dimension: '教育背景',
      score: eduScore,
      level: Math.max(1, Math.round(eduScore / 20)),
      anchor: edu === '硕士' ? 'L5 · 硕士' : edu === '本科' ? 'L4 · 本科' : 'L2 · 大专',
      reason: `${edu}学历`,
      jdRef: '偏好：本科及以上'
    }
  ]
  return items
}

const ITV_DIMS = ['专业能力', '沟通表达', '项目深度', '逻辑思维', '文化匹配']
function buildEvaluation(round: string, t: Track): Evaluation {
  const dims = ITV_DIMS.map((name) => ({ name, level: randInt(3, 5) }))
  const total = dims.reduce((s, d) => s + d.level, 0)
  const score = Math.round((total / (ITV_DIMS.length * 5)) * 100)
  const highlight = rand([
    `对 ${rand(t.skills)} 理解到位，能讲清取舍`,
    `${rand(t.skills)} 项目从 0 到 1 经历完整，数据意识强`,
    '临场追问反应快，结构化表达清晰',
    '业务理解贴合岗位，落地思路具体'
  ])
  const concern = rand([
    `${rand(t.nice)} 深度略欠，建议下一轮重点核实`,
    '跨部门协作案例偏少，需进一步确认',
    '稳定性有待观察（近两年变动）',
    '薪资预期偏高，需 HR 谈判'
  ])
  return {
    round,
    interviewer: rand(['张总（用人经理）', 'HRBP 小林', '技术负责人 王工', '总监 陈总']),
    score,
    dims,
    highlight,
    concern,
    conclusion: total >= 20 ? '建议推进下一轮 / 发 Offer' : '可作为备选，暂缓'
  }
}

function buildPipeline(status: CandidateStatus, appliedDaysAgo: number, t: Track): { pipeline: PipelineStep[]; evaluations: Evaluation[] } {
  const pipeline: PipelineStep[] = [{ stage: '投递', daysAgo: appliedDaysAgo }]
  const evaluations: Evaluation[] = []
  const at = (offset: number) => Math.max(0, appliedDaysAgo - offset)
  if (status === 'new') return { pipeline, evaluations }
  pipeline.push({ stage: '初筛', daysAgo: at(0.5), note: 'HR 初筛通过' })
  if (status === 'screening') return { pipeline, evaluations }
  if (status === 'rejected') {
    pipeline.push({ stage: '淘汰', daysAgo: at(1), note: '与岗位匹配度不足' })
    return { pipeline, evaluations }
  }
  if (status === 'shortlisted') return { pipeline, evaluations }
  pipeline.push({ stage: '面试', daysAgo: at(2), note: '初面（用人经理）' })
  evaluations.push(buildEvaluation('初面（用人经理）', t))
  if (status === 'interview') return { pipeline, evaluations }
  pipeline.push({ stage: '终面', daysAgo: at(3), note: '技术终面 / 总监终面' })
  evaluations.push(buildEvaluation('技术终面', t))
  if (status === 'offer') {
    pipeline.push({ stage: 'Offer', daysAgo: at(4), note: '已发 Offer，待回复' })
    return { pipeline, evaluations }
  }
  pipeline.push({ stage: 'Offer', daysAgo: at(4), note: '已发 Offer' })
  pipeline.push({ stage: '入职', daysAgo: at(6), note: '已入职' })
  return { pipeline, evaluations }
}

function buildResume(name: string, t: Track, years: number, edu: string, title: string, company: string, skills: string[], stable: boolean): string {
  return [
    `姓名：${name}    意向岗位：${t.jobTitle}`,
    `工作经验：${years} 年    学历：${edu}`,
    '',
    '【工作经历】',
    `${company}　${title}　（${Math.max(1, years - 1)} 年）`,
    `· ${rand(['主导', '负责', '独立完成', '从 0 到 1 搭建'])}${rand(t.skills)}相关核心工作，关键指标提升 ${randInt(15, 60)}%；`,
    `· 熟练使用 ${skills.slice(0, 3).join('、')}，沉淀了一套可复用方法论。`,
    stable ? '· 在职期间稳定，深度参与多个核心项目。' : '· 期间有过两次跳槽，平均在职约 10 个月。',
    '',
    '【项目经验】',
    `· ${rand(['用户增长', '内容矩阵', '系统重构', '数据看板', '私域运营'])}项目：主导并交付，获团队认可。`,
    '',
    '【教育背景】',
    `${rand(SCHOOLS)}　${edu}　${rand(['计算机', '软件工程', '市场营销', '设计', '新闻传播'])}`,
    '',
    '【自我评价】',
    `${rand(['学习能力强', '责任心强', '主动性高', '沟通顺畅'])}，${rand(['擅长跨部门协作', '结果导向', '善于复盘'])}。`
  ].join('\n')
}

// 岗位
export const JOBS: Job[] = TRACKS.map((t, i) => ({
  id: `job_${t.key}`,
  key: t.key,
  title: t.jobTitle,
  department: t.dept,
  salaryRange: t.salary,
  headcount: t.headcount,
  status: 'open',
  mustHave: t.must,
  niceToHave: t.nice,
  jdDuty: t.jdDuty,
  jdReq: t.jdReq,
  applied: randInt(28, 52),
  qualified: randInt(8, 20),
  createdDaysAgo: 10 + i
}))

export function jobJDText(job: Job): string {
  return [
    `${job.title}（${COMPANY} · ${job.department}）`,
    `薪资：${job.salaryRange} · 招聘名额：${job.headcount} 人`,
    '',
    '一、岗位职责',
    ...job.jdDuty.map((d, i) => `${i + 1}. ${d}；`),
    '',
    '二、任职要求',
    ...job.jdReq.map((r, i) => `${i + 1}. ${r}；`),
    `${job.jdReq.length + 1}. 加分项：${job.niceToHave.join('、')}。`,
    '',
    '三、我们提供',
    '· 五险一金 + 补充商业医疗保险，弹性工作，周末双休；',
    '· 有竞争力的薪资 + 季度绩效奖金，扁平团队、成长空间大；',
    '· 投递邮箱：hr@pinyi.com'
  ].join('\n')
}

// 候选人：每岗 6 人，共 30
const PER = 6
export const CANDIDATES: Candidate[] = []
TRACKS.forEach((t, ti) => {
  for (let i = 0; i < PER; i++) {
    const years = randInt(1, 9)
    const name = rand(SURNAME) + rand(GIVEN) + (rng() > 0.5 ? rand(GIVEN) : '')
    const edu = rand(EDU)
    const title = rand(t.titles)
    const company = rand(COMPANIES)
    const skills = pick(t.skills, randInt(3, 5))
    const stable = rng() > 0.18
    // 让每岗前两人是高分优选，保证 Demo 首屏好看
    const status: CandidateStatus = i === 0 ? 'offer' : i === 1 ? 'interview' : rollStatus()
    const city = rand(CITIES)
    const appliedDaysAgo = i < 2 ? randInt(3, 8) : randInt(0, 25)
    const { pipeline, evaluations } = buildPipeline(status, appliedDaysAgo, t)
    let score = matchScore(skills, years, t)
    if (i === 0) score = randInt(90, 96)
    if (i === 1) score = randInt(84, 90)
    const evidence = buildEvidence(skills, years, edu, city, status, t)
    const hitMust = t.must.filter((m) => skills.some((s) => s.toLowerCase().includes(m.toLowerCase())))
    const matchReport =
      status === 'rejected' && hitMust.length === 0
        ? `匹配 ${score} 分。淘汰红线：硬性技能命中 0/${t.must.length}（${t.must.join('、')}），核心能力缺口明显，不建议推进。`
        : `简历×JD 匹配 ${score} 分。硬性要求命中 ${hitMust.length}/${t.must.length}；${years} 年经验${years >= 3 && years <= 8 ? '落在偏好黄金区间' : '略偏离偏好区间'}；综合建议${score >= 80 ? '优先推进面试' : score >= 65 ? '可安排初面' : '作为备选'}。`

    CANDIDATES.push({
      id: `c_${t.key}_${i}`,
      name,
      avatarColor: AVATAR_COLORS[(ti * PER + i) % AVATAR_COLORS.length],
      initials: name.slice(0, 1),
      phone: '1' + rand(['3', '5', '7', '8', '9']) + String(randInt(100000000, 999999999)),
      email: `${Math.random().toString(36).slice(2, 8)}@${rand(['163.com', 'qq.com', 'gmail.com', '126.com'])}`,
      city,
      education: edu,
      years,
      currentTitle: title,
      currentCompany: company,
      expectedSalary: `${8 + years}k-${14 + years * 2}k`,
      skills,
      source: rand(['智联', '智联', '智联', '邮箱', '微信', '内推']),
      jobId: `job_${t.key}`,
      jobTitle: t.jobTitle,
      status,
      score,
      evidence,
      matchReport,
      evaluations,
      pipeline,
      appliedDaysAgo,
      resume: buildResume(name, t, years, edu, title, company, skills, stable),
      starred: i === 0
    })
  }
  void ti
})

// 漏斗 & 来源
export const FUNNEL = [
  { stage: '投递', count: CANDIDATES.length + 178 },
  { stage: '初筛', count: 132 },
  { stage: '面试', count: 58 },
  { stage: 'Offer', count: 19 },
  { stage: '入职', count: 11 }
]
export const SOURCES = [
  { name: '智联招聘', value: 62, color: '#1f62f0' },
  { name: '邮箱投递', value: 18, color: '#10b981' },
  { name: '微信', value: 12, color: '#f59e0b' },
  { name: '内推', value: 8, color: '#8b5cf6' }
]

export const KPIS = [
  { label: '在招岗位', value: JOBS.length, unit: '个', sub: '5 部门' },
  { label: '人才库', value: 208, unit: '人', sub: '本周 +37' },
  { label: '本周面试', value: 18, unit: '场', sub: '今日 4 场' },
  { label: '待发 Offer', value: 6, unit: '人', sub: '3 待回复' }
]

// 日历
const ROUNDS = ['初面（HR）', '专业面（用人经理）', '技术终面', '交叉面', '总监终面']
export const CALENDAR: CalendarEvent[] = []
{
  let idx = 0
  const ivCands = CANDIDATES.filter((c) => c.status === 'interview' || c.status === 'shortlisted' || c.status === 'offer')
  const addIv = (dayOffset: number, hour: number, done = false) => {
    const c = ivCands[idx % ivCands.length]
    idx++
    CALENDAR.push({
      id: `ev_iv_${dayOffset}_${hour}`,
      kind: 'interview',
      title: `面试 ${c.name}`,
      candidateName: c.name,
      dayOffset,
      hour: Math.floor(hour),
      minute: Math.round((hour % 1) * 60),
      durationMin: 60,
      note: `${c.jobTitle} · ${rand(ROUNDS)} · ${rand(['腾讯会议', '现场面试', '线上视频'])}`,
      done: done || undefined
    })
  }
  for (let d = -3; d < 0; d++) [10, 14, 16].forEach((h) => addIv(d, h, true))
  ;[11, 14, 15.5, 17].forEach((h) => addIv(0, h))
  for (let d = 1; d <= 6; d++) (d % 6 === 0 ? [11] : [10, 14, 16]).forEach((h) => addIv(d, h))

  const tasks: [number, number, CalendarEvent['kind'], string][] = [
    [0, 9, 'followup', '刷新智联职位、处理今日新入库简历'],
    [0, 12, 'task', '跟进 Offer 候选人的入职意向与背调'],
    [1, 9, 'followup', '向通过初筛的候选人批量发面试邀约'],
    [2, 10, 'followup', '催办 3 位待回复候选人'],
    [3, 17, 'task', '生成本周招聘进展周报（PPT / Word / Excel）'],
    [4, 9, 'followup', '与用人部门对齐终面与 Offer 审批'],
    [6, 10, 'task', '复盘转化漏斗、校准打分权重（记忆中枢）']
  ]
  tasks.forEach(([d, h, k, title], i) =>
    CALENDAR.push({ id: `ev_task_${i}`, kind: k, title, dayOffset: d, hour: h, minute: 0, durationMin: 30 })
  )
}

// 记忆中枢
export const MEMORY_PREFS: MemoryPref[] = [
  { text: '学历偏好本科及以上；大专背景需有突出项目亮点方予考虑', strength: 82, confidence: 91, learnedFrom: 24 },
  { text: '经验区间 3-5 年匹配度最高，5 年以上亦可接受', strength: 90, confidence: 88, learnedFrom: 31 },
  { text: '技能看重与 JD 硬性要求的直接命中，加分项作为区分度', strength: 86, confidence: 93, learnedFrom: 28 },
  { text: '稳定性优先，规避近两年内多次短期跳槽者', strength: 78, confidence: 85, learnedFrom: 24 },
  { text: '偏好有独立从 0 到 1 做起项目、数据驱动、主动性强的候选人', strength: 88, confidence: 90, learnedFrom: 22 },
  { text: '薪资预期需落在岗位区间内，超出较多者进入谈判需谨慎', strength: 72, confidence: 80, learnedFrom: 14 },
  { text: '一线/新一线城市候选人的到岗与稳定性通常更好', strength: 70, confidence: 76, learnedFrom: 18 }
]
export const LEARNED_DECISIONS = 31

// 知识库
export const KB_DOCS: KbDoc[] = [
  { id: 'k1', title: '聘易科技 · 公司介绍与人才观', type: 'doc', meta: 'PDF · 12 页 · 已向量化', tag: '公司' },
  { id: 'k2', title: '各岗位胜任力模型（BARS 锚点）', type: 'doc', meta: 'DOCX · 已向量化', tag: '模型' },
  { id: 'k3', title: '2026 校招/社招薪酬带宽', type: 'doc', meta: 'XLSX · 已向量化', tag: '薪酬' },
  { id: 'k4', title: 'Java 后端面试题库（含答案）', type: 'quiz', meta: '86 题 · 5 难度档', tag: '题库' },
  { id: 'k5', title: '新媒体运营笔试卷模板', type: 'quiz', meta: '4 大题 · 74 分', tag: '题库' },
  { id: 'k6', title: '前端编码规范与评审要点', type: 'code', meta: 'Markdown · 已索引', tag: '代码库' },
  { id: 'k7', title: '产品 PRD 模板与评审 checklist', type: 'doc', meta: 'DOCX · 已向量化', tag: '模板' }
]

export const KB_ANSWER =
  '根据《各岗位胜任力模型（BARS 锚点）》与《Java 后端面试题库》：Java 后端「专业能力」维度 L4 的行为锚点为——能独立完成高并发场景的服务设计，熟练运用缓存/消息队列解决实际问题，并能在方案评审中清晰阐述取舍。建议面试重点考察分布式一致性与线上问题排查经验。'

export function candidatesByJob(jobId: string): Candidate[] {
  return CANDIDATES.filter((c) => c.jobId === jobId).sort((a, b) => b.score - a.score)
}
export function topCandidates(n = 5): Candidate[] {
  return [...CANDIDATES].sort((a, b) => b.score - a.score).slice(0, n)
}
export function candidateById(id: string): Candidate | undefined {
  return CANDIDATES.find((c) => c.id === id)
}
