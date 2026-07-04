import { useEffect, useRef, useState } from 'react'

const GITHUB = 'https://github.com/bcefghj/hire-easy'
const EXPERIENCE_URL = 'http://182.92.209.253'

// 4 大入口：href 已接线上资源；download 项会以中文名下载
const ENTRIES = [
  { key: 'demo', title: 'Demo 网页体验', desc: '手机上点来点去，走一遍真实招聘流程', icon: '▶', href: '/demo/', ready: true, newTab: true, accent: 'from-brand to-cyan2' },
  { key: 'tech', title: '产品技术报告', desc: '架构 · 多 Agent · 数据模型全解析', icon: '📄', href: 'downloads/tech-report.pdf', ready: true, newTab: true, download: '聘易HireEasy_产品技术报告.pdf', accent: 'from-[#7C5CFF] to-brand' },
  { key: 'idea', title: '创意方案', desc: '商业潜力 · 创新性 · 落地路径', icon: '💡', href: 'downloads/idea-proposal.pdf', ready: true, newTab: true, download: '聘易HireEasy_创意方案.pdf', accent: 'from-amber2 to-[#F97316]' },
  { key: 'doc', title: '说明文档', desc: '30 页作品说明书，功能与上手全解', icon: '📘', href: 'downloads/manual.pdf', ready: true, newTab: true, download: '聘易HireEasy_作品说明书.pdf', accent: 'from-emerald2 to-cyan2' },
] as const

const shot = (n: string) => `img/shots/${n}.png`

const PHRASES = ['自动搜人入库', '多维可解释打分', '一键生成办公三件套', '主动提醒并跟进', '越用越懂你']

const FLOW = [
  { k: '企业知识库', icon: '📚', img: 'knowledge', desc: '生产级 RAG 沉淀岗位标准与用人偏好，JD 生成与打分自动引用' },
  { k: '岗位 JD', icon: '📝', img: 'job_detail', desc: '结合知识库一键生成 JD，可重写、可编辑，并自动出招聘海报' },
  { k: '多渠道搜人', icon: '🌐', img: 'browser_ai', desc: 'AI 直接操控内嵌浏览器，打开招聘渠道、批量抓取简历' },
  { k: '简历入库', icon: '📥', img: 'resume_repo', desc: '自动解析、分类归档，微信 / 邮箱来的简历也自动入库' },
  { k: '多维打分', icon: '🎯', img: 'score_radar', desc: 'BARS 行为锚定 5–6 维打分，每个分数都溯源到证据原文' },
  { k: '面试笔试', icon: '🎤', img: 'interview_kit', desc: '面试资料包、笔试自动出题阅卷、录音转写多维评估报告' },
  { k: 'Offer 入职', icon: '✅', img: 'offer', desc: '候选人流程时间线，Offer、入职一目了然' },
  { k: '进展汇报', icon: '📊', img: 'ppt_cover', desc: '一句话生成 Word / PPT / Excel 三件套，结果回流记忆' },
]

const DIFFS = [
  {
    tag: 'AI 招聘浏览器', title: 'AI 操控浏览器一切', color: 'text-brand',
    points: ['对话即可驱动内嵌浏览器：打开渠道、翻页、点击、填表', '批量抓取简历并自动解析入库、即时打分', '不止浏览器——内部所有工具都由 AI 调用'],
    imgs: ['browser_ai', 'browser'],
  },
  {
    tag: '多维可解释打分', title: '每一分都有证据，绝非黑箱', color: 'text-cyan2',
    points: ['BARS 行为锚定评分量表，5–6 个维度逐项打分', '每个维度都给出候选人原文证据 + 岗位 JD 引用', '淘汰有"红线可解释"，为什么拒也说得清'],
    imgs: ['score_radar', 'knockout'], radar: true,
  },
  {
    tag: 'AI 一键办公', title: '自研办公三件套，内化不外跳', color: 'text-[#7C5CFF]',
    points: ['自研 Word / PPT / 多维表格引擎，页面内即时生成', '一句话出招聘汇报、面试资料包、人才分析报告', '生成后可对话微调、一键导出'],
    imgs: ['ppt_cover', 'word_report'], funnel: true,
  },
  {
    tag: 'AI 记忆进化', title: '越用越懂你，自动校准打分', color: 'text-amber2',
    points: ['结构化记忆中枢，沉淀公司偏好与用人画像', '录用结果反馈 → 自动校准评分权重（数据飞轮）', '决策可溯源：为什么给这个分、为什么推荐这个人'],
    imgs: ['memory', 'ppt_memory'], memory: true,
  },
  {
    tag: '主动陪伴', title: 'AI 主动推进，而非被动等待', color: 'text-emerald2',
    points: ['每日主动早报：今日面试、待跟进、待回复一目了然', '到期候选人自动提醒，面试到点一键打印问题', '微信 / 飞书 / 邮箱消息主动汇总与回复'],
    imgs: ['chat_recommend', 'chat_remind'],
  },
]

const MODULES = [
  { t: '工作台', d: '今日数据看板，可点击下钻', img: 'dash' },
  { t: '岗位管理', d: 'JD 生成 · 招聘海报 · 岗位多维表', img: 'jobs' },
  { t: '人才库 · AI 筛选', d: '一句话筛选命中，按匹配分排序', img: 'pool_filter' },
  { t: '简历仓库', d: '拖拽上传，AI 解析分类归档', img: 'resume_repo' },
  { t: '企业知识库', d: '混合检索 + 重排的生产级 RAG', img: 'knowledge' },
  { t: '面试套件', d: '资料包 · 录音评估 · 多维厚报告', img: 'interview_eval' },
  { t: '笔试系统', d: 'AI 自动出题、在线作答、自动阅卷', img: 'exam' },
  { t: '日历排期', d: '月 / 周视图，面试排期与提醒', img: 'calendar' },
  { t: '进展汇报', d: 'Word + PPT + Excel 三件套', img: 'report_hub' },
  { t: 'AI 技能中心', d: '技能卡装载 · MCP 外接工具', img: 'skill' },
]

const AGENT_STEPS = [
  { a: 'Planner', d: '把"招个 3 年经验的 React 工程师"拆成结构化任务' },
  { a: 'JD Agent', d: '结合知识库生成岗位 JD' },
  { a: 'Sourcing Agent', d: '操控浏览器搜人、抓简历入库' },
  { a: 'Screening Agent', d: '按 JD 多维打分并给出证据' },
  { a: 'Office Agent', d: '汇总生成招聘进度汇报' },
]

const MDT_TABS = [
  { t: '多维表 Hub', d: '一切皆多维表，字段可配、视图可切', img: 'mdt_hub' },
  { t: '看板视图', d: '按招聘状态分组，拖拽流转', img: 'mdt_kanban' },
  { t: '简历墙', d: '画廊视图，快速浏览候选人', img: 'mdt_gallery' },
]

const GALLERY_A = ['dash', 'browser_ai', 'chat_multiagent', 'score_radar', 'match_report', 'knockout', 'offer', 'ppt_cover', 'word_report']
const GALLERY_B = ['jobs', 'job_detail', 'pool_filter', 'pool_kanban', 'resume_repo', 'poster', 'interview_kit', 'exam', 'calendar', 'mdt_gallery', 'memory', 'connect']

const STATS = [
  { v: 10, suf: '+', l: '核心功能模块' },
  { v: 6, suf: '', l: '类 Specialist Agent' },
  { v: 6, suf: '', l: '维可解释打分' },
  { v: 31, suf: '', l: '次决策已学习' },
]

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    )
    const els = document.querySelectorAll('[data-reveal]')
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function CountUp({ to, suffix = '', duration = 1500 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const done = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true
            const start = performance.now()
            const tick = (now: number) => {
              const p = Math.min(1, (now - start) / duration)
              const eased = 1 - Math.pow(1 - p, 3)
              setVal(Math.round(to * eased))
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
        })
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  )
}

function Frame({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-float border border-white/10 bg-[#0d1526]">
      <div className="h-8 flex items-center gap-1.5 px-3 bg-[#131c30] border-b border-white/5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[10px] text-white/40 truncate">聘易 HireEasy · {alt}</span>
      </div>
      <img
        src={src}
        alt={alt}
        className="w-full h-auto block"
        loading={priority ? 'eager' : 'lazy'}
        // @ts-expect-error fetchpriority 为标准属性但类型未含
        fetchpriority={priority ? 'high' : undefined}
      />
    </div>
  )
}

function EntryCard({ e }: { e: (typeof ENTRIES)[number] }) {
  const inner = (
    <div className="group relative h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-white/25 to-white/5 shadow-card transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative h-full rounded-2xl bg-white/[0.06] backdrop-blur px-5 py-6 overflow-hidden">
        <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full bg-gradient-to-br ${e.accent} opacity-25 blur-2xl group-hover:opacity-50 transition`} />
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${e.accent} text-white flex items-center justify-center text-xl shadow-float`}>{e.icon}</div>
        <div className="mt-4 flex items-center gap-2">
          <div className="font-bold text-white text-[17px]">{e.title}</div>
          {!e.ready && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber2/20 text-amber2 border border-amber2/30">即将上线</span>}
        </div>
        <div className="text-[13px] text-white/55 mt-1.5 leading-relaxed">{e.desc}</div>
        <div className="mt-4 flex items-center gap-1 text-[13px] font-medium text-white/80">
          {!e.ready ? '敬请期待' : 'download' in e && e.download ? '下载 PDF' : '立即进入'}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </div>
  )
  if (!e.ready) {
    return (
      <div className="cursor-not-allowed opacity-90" aria-disabled title="即将上线">
        {inner}
      </div>
    )
  }
  const nt = 'newTab' in e && e.newTab
  const dl = 'download' in e ? e.download : undefined
  return (
    <a href={e.href} className="block h-full" {...(nt ? { target: '_blank', rel: 'noreferrer' } : {})} {...(dl ? { download: dl } : {})}>
      {inner}
    </a>
  )
}

function Radar() {
  const axes = ['技能匹配', '经验深度', '稳定性', '项目质量', '教育背景', '文化匹配']
  const vals = [0.95, 0.82, 0.7, 0.88, 0.75, 0.8]
  const cx = 130
  const cy = 130
  const R = 92
  const pt = (i: number, r: number) => {
    const ang = (Math.PI * 2 * i) / axes.length - Math.PI / 2
    return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r]
  }
  const poly = vals.map((v, i) => pt(i, R * v).join(',')).join(' ')
  const grid = [0.25, 0.5, 0.75, 1].map((g) => axes.map((_, i) => pt(i, R * g).join(',')).join(' '))
  return (
    <svg viewBox="0 0 260 260" className="w-full max-w-[280px] mx-auto">
      {grid.map((g, i) => (
        <polygon key={i} points={g} fill="none" stroke="rgba(19,194,194,.18)" strokeWidth="1" />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, R)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(19,194,194,.18)" strokeWidth="1" />
      })}
      <polygon className="radar-poly" points={poly} fill="rgba(46,91,255,.28)" stroke="#2E5BFF" strokeWidth="2" />
      {vals.map((v, i) => {
        const [x, y] = pt(i, R * v)
        return <circle key={i} className="radar-dot" cx={x} cy={y} r="3.5" fill="#13C2C2" />
      })}
      {axes.map((a, i) => {
        const [x, y] = pt(i, R + 22)
        return (
          <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="11" fill="rgba(255,255,255,.7)">
            {a}
          </text>
        )
      })}
    </svg>
  )
}

function Funnel() {
  const bars = [
    { l: '简历投递', v: 100, c: '#2E5BFF' },
    { l: 'AI 初筛', v: 62, c: '#4F7BFF' },
    { l: '进入面试', v: 28, c: '#13C2C2' },
    { l: 'Offer', v: 11, c: '#10B981' },
  ]
  return (
    <div className="space-y-3">
      {bars.map((b, i) => (
        <div key={i}>
          <div className="flex justify-between text-[12px] text-white/60 mb-1">
            <span>{b.l}</span>
            <span>{b.v}%</span>
          </div>
          <div className="h-5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="fbar h-full rounded-full"
              style={{ width: `${b.v}%`, background: `linear-gradient(90deg, ${b.c}, ${b.c}aa)`, transitionDelay: `${i * 0.14}s` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function MemoryBars() {
  const bars = [
    { l: '技能匹配权重', from: 30, to: 42 },
    { l: '稳定性权重', from: 15, to: 26 },
    { l: '学历权重', from: 25, to: 14 },
  ]
  return (
    <div className="space-y-4">
      {bars.map((b, i) => (
        <div key={i}>
          <div className="flex justify-between text-[12px] text-white/60 mb-1">
            <span>{b.l}</span>
            <span className="text-cyan2">
              {b.from}% → {b.to}%
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/5 overflow-hidden relative">
            <div className="h-full rounded-full bg-white/15" style={{ width: `${b.from}%` }} />
            <div className="fbar absolute inset-y-0 left-0 h-full rounded-full bg-gradient-to-r from-amber2 to-emerald2" style={{ width: `${b.to}%`, transitionDelay: `${i * 0.15}s` }} />
          </div>
        </div>
      ))}
      <div className="text-[12px] text-white/45 pt-1">根据 31 次录用结果自动校准 —— 越用越懂你</div>
    </div>
  )
}

function Reveal({ children, className = '', delay, x }: { children: React.ReactNode; className?: string; delay?: 1 | 2 | 3 | 4 | 5; x?: 'l' | 'r' }) {
  return (
    <div data-reveal {...(x ? { 'data-reveal-x': x } : {})} className={`${delay ? `rv-d${delay}` : ''} ${className}`}>
      {children}
    </div>
  )
}

export default function Landing() {
  useReveal()
  const [scrolled, setScrolled] = useState(false)
  const [txt, setTxt] = useState('')
  const [pi, setPi] = useState(0)
  const [del, setDel] = useState(false)
  const [fi, setFi] = useState(0)
  const [flowOn, setFlowOn] = useState(false)
  const [mdt, setMdt] = useState(0)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const flowRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const full = PHRASES[pi]
    let to: ReturnType<typeof setTimeout>
    if (!del && txt.length < full.length) to = setTimeout(() => setTxt(full.slice(0, txt.length + 1)), 85)
    else if (!del && txt.length === full.length) to = setTimeout(() => setDel(true), 1300)
    else if (del && txt.length > 0) to = setTimeout(() => setTxt(full.slice(0, txt.length - 1)), 38)
    else {
      setDel(false)
      setPi((p) => (p + 1) % PHRASES.length)
    }
    return () => clearTimeout(to)
  }, [txt, del, pi])

  useEffect(() => {
    const el = flowRef.current
    if (!el) return
    const io = new IntersectionObserver((es) => es.forEach((e) => setFlowOn(e.isIntersecting)), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!flowOn) return
    const t = setInterval(() => setFi((p) => (p + 1) % FLOW.length), 2300)
    return () => clearInterval(t)
  }, [flowOn])

  const onHeroMove = (ev: React.MouseEvent) => {
    const el = heroImgRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = (ev.clientX - r.left - r.width / 2) / r.width
    const dy = (ev.clientY - r.top - r.height / 2) / r.height
    el.style.transform = `perspective(1000px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg)`
  }
  const onHeroLeave = () => {
    if (heroImgRef.current) heroImgRef.current.style.transform = ''
  }

  const scrollToEntries = () => document.getElementById('entries')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="w-full overflow-x-hidden text-ink bg-[#F5F7FB]">
      <style>{`
        .radar-poly,.radar-dot{transform:scale(.04);transform-origin:130px 130px;opacity:0;transition:transform 1.1s cubic-bezier(.2,.8,.2,1),opacity .8s ease}
        [data-reveal].in .radar-poly,[data-reveal].in .radar-dot{transform:scale(1);opacity:1}
        .fbar{transform:scaleX(0);transform-origin:left;transition:transform 1s cubic-bezier(.2,.8,.2,1)}
        [data-reveal].in .fbar{transform:scaleX(1)}
        .flow-seg{stroke-dasharray:6 6}
      `}</style>

      {/* 顶栏 */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-card py-0' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className={`flex items-center gap-2 font-bold transition-colors ${scrolled ? 'text-ink' : 'text-white'}`}>
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-cyan2 text-white flex items-center justify-center shadow-float">聘</span>
            聘易 HireEasy
          </div>
          <button onClick={scrollToEntries} className="text-sm px-4 py-1.5 rounded-full bg-brand text-white font-medium shadow-card active:scale-95 transition">
            立即体验
          </button>
        </div>
      </nav>

      {/* Hero */}
      <header
        className="relative pt-28 pb-20 px-5 bg-gradient-to-br from-[#081428] via-[#122c57] to-[#1E3FB3] text-white overflow-hidden"
        onMouseMove={onHeroMove}
        onMouseLeave={onHeroLeave}
      >
        <div className="pointer-events-none absolute -top-32 -left-24 w-[42rem] h-[42rem] rounded-full bg-brand/40 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 w-[40rem] h-[40rem] rounded-full bg-cyan2/30 blur-3xl animate-aurora" style={{ animationDelay: '-6s' }} />
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)', backgroundSize: '44px 44px' }} />

        <div className="relative max-w-5xl mx-auto text-center">
          <Reveal className="inline-block">
            <span className="px-3 py-1 rounded-full bg-white/10 text-[12px] border border-white/15">智联招聘 AI 创新大赛 · 总决赛作品</span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="text-4xl sm:text-6xl font-black leading-[1.1] mt-6">
              把"会自己招聘的 AI"
              <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-cyan2 to-white bg-clip-text text-transparent">装进浏览器</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-lg sm:text-2xl mt-5 font-medium text-white/90 min-h-[2.2em]">
              一句话下达目标，小聘自动
              <span className="text-cyan2 font-bold border-b-2 border-cyan2/60 pb-0.5">{txt}</span>
              <span className="inline-block w-[2px] h-[1em] align-middle bg-cyan2 ml-0.5 animate-blink" />
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {['AI 招聘浏览器', 'AI 一键办公', 'AI 记忆进化'].map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[13px]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
              <button onClick={scrollToEntries} className="px-6 py-3 rounded-full bg-white text-ink font-semibold shadow-float active:scale-95 transition hover:shadow-[0_10px_40px_rgba(255,255,255,.3)]">
                📱 进入体验入口
              </button>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-white/10 border border-white/20 font-medium hover:bg-white/20 transition">
                GitHub 源码
              </a>
            </div>
          </Reveal>
          <Reveal delay={4} className="mt-12 max-w-3xl mx-auto">
            <div ref={heroImgRef} className="transition-transform duration-200 ease-out animate-floaty2 will-change-transform">
              <Frame src={shot('dash')} alt="工作台总览" priority />
            </div>
          </Reveal>
        </div>
      </header>

      {/* 4 大入口 */}
      <section id="entries" className="relative scroll-mt-16 px-5 py-16 bg-gradient-to-b from-[#0b1f3a] to-[#122c57] text-white">
        <div className="max-w-6xl mx-auto">
          <SectionHead light title="四大入口，一站直达" sub="Demo 体验、技术报告、创意方案、说明文档" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {ENTRIES.map((e, i) => (
              <Reveal key={e.key} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <EntryCard e={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 宣传片 */}
      <section id="video" className="relative scroll-mt-16 px-5 py-16 bg-gradient-to-b from-[#122c57] to-[#0b1f3a] text-white overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 w-[36rem] h-[36rem] rounded-full bg-brand/25 blur-3xl animate-aurora" />
        <div className="relative max-w-4xl mx-auto">
          <SectionHead light title="一分钟，看懂聘易" sub="完整宣传片 · 建议开声观看" />
          <Reveal>
            <div className="relative rounded-2xl overflow-hidden shadow-float border border-white/15 bg-black">
              <video
                ref={videoRef}
                className="w-full h-auto block aspect-video bg-black"
                controls
                playsInline
                preload="metadata"
                poster={shot('dash')}
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
              >
                <source src="video/promo.mp4" type="video/mp4" />
                你的浏览器不支持视频播放，可
                <a href="video/promo.mp4" className="underline">
                  点此下载观看
                </a>
                。
              </video>
              {!videoPlaying && (
                <button
                  onClick={() => videoRef.current?.play()}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition group"
                  aria-label="播放宣传片"
                >
                  <span className="w-20 h-20 rounded-full bg-white/95 text-brand flex items-center justify-center shadow-float group-hover:scale-110 transition-transform">
                    <span className="text-3xl ml-1">▶</span>
                  </span>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 数据条 */}
      <section className="bg-white py-10 px-5 border-b border-slate-100">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {STATS.map((s, i) => (
            <Reveal key={i} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="text-3xl sm:text-4xl font-black text-brand">
                <CountUp to={s.v} suffix={s.suf} />
              </div>
              <div className="text-[12px] text-slate-500 mt-1">{s.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 痛点 → 解法 */}
      <Section>
        <SectionHead title="中小团队招聘，为什么这么累？" sub="没有专职 HR，招聘又慢又主观又乱" />
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            ['🗂️', '简历筛不过来', '渠道分散、质量参差，人工初筛耗时耗力', 'AI 操控浏览器批量搜人抓简历，自动解析入库'],
            ['🤔', '凭感觉打分', '没有统一标准，面试评价主观、难复用', 'BARS 多维可解释打分，每分都有证据可追溯'],
            ['📉', '进展追踪难', '候选人状态散落各处，老板看不清全局', '全流程一屏掌控，AI 主动早报 + 汇报三件套'],
          ].map(([icon, t, d, s], i) => (
            <Reveal key={i} delay={((i % 3) + 1) as 1 | 2 | 3} className="h-full">
              <div className="h-full bg-white rounded-2xl p-6 shadow-card hover:shadow-float transition-shadow">
                <div className="text-3xl">{icon}</div>
                <div className="font-bold mt-3 text-lg">{t}</div>
                <div className="text-[13px] text-slate-500 mt-1.5 leading-relaxed">{d}</div>
                <div className="mt-4 pt-3 border-t border-dashed border-slate-200 text-[13px] text-brand font-medium flex gap-1.5">
                  <span className="shrink-0">聘易</span>
                  <span className="text-slate-600 font-normal">{s}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 一句话招人 · 多 Agent */}
      <section className="px-5 py-16 bg-gradient-to-br from-[#0b1f3a] to-[#16335c] text-white">
        <div className="max-w-6xl mx-auto">
          <SectionHead light title="一句话招人，多 Agent 替你干活" sub="Planner 拆解 → Executor 调度 → Specialist 执行" />
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <Reveal x="l">
              <Frame src={shot('chat_multiagent')} alt="一句话招人 · 多 Agent" />
            </Reveal>
            <div className="space-y-3">
              <Reveal>
                <div className="glass-dark rounded-2xl px-4 py-3 border border-white/10">
                  <div className="text-[12px] text-cyan2 mb-1">你说</div>
                  <div className="text-white/90">"帮我招一个 3 年经验的 React 前端，月薪 25-35k。"</div>
                </div>
              </Reveal>
              {AGENT_STEPS.map((s, i) => (
                <Reveal key={i} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
                  <div className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <div className="mt-0.5 w-7 h-7 shrink-0 rounded-lg bg-gradient-to-br from-brand to-cyan2 flex items-center justify-center text-[12px] font-bold">{i + 1}</div>
                    <div>
                      <div className="font-semibold text-white flex items-center gap-2">
                        {s.a}
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald2 animate-glow" />
                      </div>
                      <div className="text-[13px] text-white/60 mt-0.5">{s.d}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 全流程闭环 交互 */}
      <Section>
        <SectionHead title="招聘全流程闭环，一目了然" sub="点击 / 自动播放，看 AI 如何一站式跑完招聘" />
        <div ref={flowRef} className="bg-white rounded-3xl shadow-card p-5 sm:p-8">
          {/* 节点条 */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
            {FLOW.map((f, i) => {
              const active = i === fi
              return (
                <button
                  key={f.k}
                  onClick={() => setFi(i)}
                  className={`shrink-0 flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${active ? 'bg-brand text-white shadow-float scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  <span className="text-lg">{f.icon}</span>
                  <span className="text-[12px] font-medium whitespace-nowrap">{f.k}</span>
                </button>
              )
            })}
          </div>
          {/* 进度线 */}
          <div className="relative h-1 my-4 rounded-full bg-slate-100 overflow-hidden">
            <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-cyan2 transition-all duration-500" style={{ width: `${((fi + 1) / FLOW.length) * 100}%` }} />
          </div>
          {/* 详情 */}
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="order-2 md:order-1">
              <div className="text-[12px] text-brand font-semibold">
                第 {fi + 1} / {FLOW.length} 步
              </div>
              <div className="text-2xl font-black mt-1 flex items-center gap-2">
                <span>{FLOW[fi].icon}</span>
                {FLOW[fi].k}
              </div>
              <p className="text-slate-600 mt-3 leading-relaxed">{FLOW[fi].desc}</p>
              <div className="mt-5 flex items-center gap-2 text-[12px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald2 animate-glow" />
                结果自动回流记忆中枢，越用越进化 —— 形成闭环
              </div>
            </div>
            <div className="order-1 md:order-2" key={fi}>
              <div className="animate-fadeUp">
                <Frame src={shot(FLOW[fi].img)} alt={FLOW[fi].k} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 五大差异化 */}
      <section className="px-5 py-16 bg-gradient-to-br from-[#0b1f3a] to-[#16335c] text-white">
        <div className="max-w-6xl mx-auto">
          <SectionHead light title="五大差异化，凭什么是聘易" sub="不是又一个 ATS，而是会自己干活的 AI 招聘官" />
          <div className="space-y-14">
            {DIFFS.map((d, i) => {
              const flip = i % 2 === 1
              return (
                <div key={d.tag} className="grid lg:grid-cols-2 gap-8 items-center">
                  <Reveal x={flip ? 'r' : 'l'} className={flip ? 'lg:order-2' : ''}>
                    <div className="space-y-4">
                      <Frame src={shot(d.imgs[0])} alt={d.title} />
                      {d.radar && (
                        <Reveal className="bg-white/5 border border-white/10 rounded-2xl p-4">
                          <Radar />
                        </Reveal>
                      )}
                      {d.funnel && (
                        <Reveal className="bg-white/5 border border-white/10 rounded-2xl p-5">
                          <div className="text-[12px] text-white/50 mb-3">AI 自动生成的招聘漏斗</div>
                          <Funnel />
                        </Reveal>
                      )}
                      {d.memory && (
                        <Reveal className="bg-white/5 border border-white/10 rounded-2xl p-5">
                          <div className="text-[12px] text-white/50 mb-3">评分权重自校准</div>
                          <MemoryBars />
                        </Reveal>
                      )}
                    </div>
                  </Reveal>
                  <Reveal x={flip ? 'l' : 'r'} className={flip ? 'lg:order-1' : ''}>
                    <span className={`text-[13px] font-bold ${d.color}`}>{d.tag}</span>
                    <h3 className="text-2xl sm:text-3xl font-black mt-2 leading-snug">{d.title}</h3>
                    <ul className="mt-5 space-y-3">
                      {d.points.map((p, j) => (
                        <li key={j} className="flex items-start gap-3 text-white/75">
                          <span className={`mt-1 w-5 h-5 shrink-0 rounded-full bg-white/10 flex items-center justify-center text-[11px] ${d.color}`}>✓</span>
                          <span className="leading-relaxed">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 十大模块特色墙 */}
      <Section>
        <SectionHead title="十大功能模块，一款替代多套 SaaS" sub="从发布 JD 到入职跟进，招聘要用的都在这里" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {MODULES.map((m, i) => (
            <Reveal key={m.t} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5} className="h-full">
              <button onClick={() => setLightbox(shot(m.img))} className="group h-full w-full text-left bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-float hover:-translate-y-1 transition-all">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img src={shot(m.img)} alt={m.t} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3.5">
                  <div className="font-bold text-[15px]">{m.t}</div>
                  <div className="text-[12px] text-slate-500 mt-1 leading-relaxed">{m.d}</div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 多维表数据中枢 */}
      <section className="px-5 py-16 bg-[#eef2fb]">
        <div className="max-w-5xl mx-auto">
          <SectionHead title="一切皆多维表" sub="候选人 / 岗位 / 日程统一底座，多视图自由切换" />
          <div className="flex justify-center gap-2 mb-6">
            {MDT_TABS.map((t, i) => (
              <button key={t.t} onClick={() => setMdt(i)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${mdt === i ? 'bg-brand text-white shadow-card' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
                {t.t}
              </button>
            ))}
          </div>
          <Reveal>
            <div key={mdt} className="animate-fadeUp">
              <Frame src={shot(MDT_TABS[mdt].img)} alt={MDT_TABS[mdt].t} />
              <div className="text-center text-slate-500 text-sm mt-4">{MDT_TABS[mdt].d}</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 多 Agent 架构 */}
      <section className="px-5 py-16 bg-gradient-to-br from-[#0b1f3a] to-[#122c57] text-white">
        <div className="max-w-4xl mx-auto">
          <SectionHead light title="多 Agent 编排架构" sub="共用 queryLoop 内核，工具子集不同、上下文隔离" />
          <div className="flex flex-col items-center gap-4">
            <Reveal>
              <ArchNode title="Planner" desc="把复杂目标拆成结构化任务" cls="from-brand to-brand-dark" />
            </Reveal>
            <div className="w-px h-6 bg-white/20" />
            <Reveal>
              <ArchNode title="Executor" desc="读操作并发 · 写操作串行 · 关键动作人工确认" cls="from-cyan2 to-brand" />
            </Reveal>
            <div className="w-px h-6 bg-white/20" />
            <Reveal className="w-full">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Sourcing', 'JD', 'Screening', 'Office', 'Scheduling', 'Knowledge'].map((s) => (
                  <div key={s} className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-center hover:bg-white/10 transition">
                    <div className="font-semibold">{s}</div>
                    <div className="text-[11px] text-white/45 mt-0.5">Specialist</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 生态接入 */}
      <Section>
        <SectionHead title="开放生态，越接越强" sub="AI 技能中心开箱即用，外接工具无缝联动" />
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <Reveal x="l">
            <Frame src={shot('skill')} alt="AI 技能中心" />
          </Reveal>
          <Reveal x="r">
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <div className="font-bold text-lg">接入外部渠道与工具</div>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">微信、飞书、邮箱、招聘渠道消息统一汇入；MCP 外部工具即插即用，技能市场持续扩展。</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['微信', '飞书', '邮箱', '招聘渠道', 'MCP 工具', '技能市场'].map((c) => (
                  <span key={c} className="px-3 py-1.5 rounded-full bg-brand-soft text-brand text-[13px] font-medium">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-4">
                <Frame src={shot('connect')} alt="接入外部渠道" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 截图画廊 marquee */}
      <section className="py-16 bg-gradient-to-b from-[#eef2fb] to-white overflow-hidden">
        <div className="px-5">
          <SectionHead title="产品实拍一览" sub="全部为真实产品界面截图，非效果图" />
        </div>
        <div className="space-y-4">
          <MarqueeRow imgs={GALLERY_A} dir="normal" onClick={setLightbox} />
          <MarqueeRow imgs={GALLERY_B} dir="rev" onClick={setLightbox} />
        </div>
      </section>

      {/* 结尾 CTA + 二维码 */}
      <section className="relative px-5 py-20 bg-gradient-to-br from-brand to-[#1E3FB3] text-white text-center overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-10 w-96 h-96 rounded-full bg-cyan2/30 blur-3xl animate-aurora" />
        <div className="relative max-w-xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-black">扫码 / 点击，立即上手体验</h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-white/70 mt-3 text-sm">手机端可点来点去，走一遍真实数据的招聘全流程</p>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-8 flex flex-col items-center gap-5">
              <button onClick={scrollToEntries} className="px-8 py-4 rounded-full bg-white text-ink font-bold text-lg shadow-float active:scale-95 transition">
                📱 查看四大入口
              </button>
              <div className="bg-white rounded-2xl p-3 shadow-float">
                <img src="img/qr.png" alt="体验二维码" className="w-32 h-32" />
              </div>
              <div className="text-[12px] text-white/70">
                扫码体验 · 地址 {EXPERIENCE_URL}
                <br />
                建议用系统浏览器打开
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-5 py-12 bg-ink text-white/80">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 text-xl font-bold text-white">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-cyan2 flex items-center justify-center">聘</span>
              聘易 HireEasy
            </div>
            <div className="text-[12px] text-white/50 mt-2">智联招聘 AI 创新大赛 · 总决赛作品</div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto text-sm">
            {[
              ['参赛者', '戴尚好'],
              ['学校', '中国科学技术大学'],
              ['GitHub', 'github.com/bcefghj/hire-easy'],
              ['邮箱', 'bcefghj@163.com'],
              ['微信', 'bcefghj'],
              ['小红书', 'bcefghj'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between bg-white/5 rounded-lg px-4 py-2.5">
                <span className="text-white/50">{k}</span>
                <span className="text-white">{v}</span>
              </div>
            ))}
          </div>
          <div className="text-center text-[12px] text-white/30 mt-8">© 2026 聘易 HireEasy · Built by 戴尚好</div>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur flex items-center justify-center p-4 animate-fadeUp" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="预览" className="max-w-full max-h-full rounded-xl shadow-float" />
          <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white text-xl" onClick={() => setLightbox(null)}>
            ✕
          </button>
        </div>
      )}
    </div>
  )
}

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="px-5 py-16 bg-[#F5F7FB]">
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  )
}

function SectionHead({ title, sub, light }: { title: string; sub?: string; light?: boolean }) {
  return (
    <div className="text-center mb-10">
      <Reveal>
        <h2 className={`text-2xl sm:text-4xl font-black ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={1}>
          <p className={`mt-3 text-sm sm:text-base ${light ? 'text-white/60' : 'text-slate-500'}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  )
}

function ArchNode({ title, desc, cls }: { title: string; desc: string; cls: string }) {
  return (
    <div className={`w-full max-w-md rounded-2xl px-6 py-4 bg-gradient-to-br ${cls} text-center shadow-float`}>
      <div className="font-bold text-lg">{title}</div>
      <div className="text-[13px] text-white/80 mt-1">{desc}</div>
    </div>
  )
}

function MarqueeRow({ imgs, dir, onClick }: { imgs: string[]; dir: 'normal' | 'rev'; onClick: (s: string) => void }) {
  const doubled = [...imgs, ...imgs]
  return (
    <div className="relative">
      <div className={`marquee-track flex gap-4 w-max ${dir === 'rev' ? 'animate-marqueeRev' : 'animate-marquee'}`}>
        {doubled.map((n, i) => (
          <button key={i} onClick={() => onClick(shot(n))} className="shrink-0 w-[260px] sm:w-[320px] rounded-xl overflow-hidden shadow-card border border-slate-200 bg-white hover:shadow-float transition">
            <img src={shot(n)} alt={n} loading="lazy" className="w-full h-auto block" />
          </button>
        ))}
      </div>
    </div>
  )
}
