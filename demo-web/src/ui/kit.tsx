import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { Loader2, Check } from 'lucide-react'
import type { CandidateStatus, EvidenceItem } from '../data/types'
import { STATUS_META } from '../data/constants'

/* ---------- 头像 ---------- */
export function Avatar({ name, color, size = 40 }: { name: string; color: string; size?: number }): JSX.Element {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}
    >
      {name.slice(0, 1)}
    </div>
  )
}

/* ---------- 阶段标签 ---------- */
export function StatusTag({ status }: { status: CandidateStatus }): JSX.Element {
  const m = STATUS_META[status]
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${m.bg} ${m.text}`}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.dot }} />
      {m.label}
    </span>
  )
}

/* ---------- 数字滚动 ---------- */
export function CountUp({ to, duration = 1.1, className }: { to: number; duration?: number; className?: string }): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })
  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = Number.isInteger(to) ? String(Math.round(v)) : v.toFixed(1)
      }
    })
    return () => controls.stop()
  }, [inView, to, duration])
  return <span ref={ref} className={className}>0</span>
}

/* ---------- 评分进度条 ---------- */
export function ScoreBar({ value, color = '#1f62f0', delay = 0 }: { value: number; color?: string; delay?: number }): JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={inView ? { width: `${value}%` } : {}}
        transition={{ duration: 0.9, delay, ease: 'easeOut' }}
      />
    </div>
  )
}

/* ---------- 胜任力雷达（绘制动画） ---------- */
export function Radar({ evidence, size = 240 }: { evidence: EvidenceItem[]; size?: number }): JSX.Element {
  const dims = evidence.slice(0, 6)
  const n = Math.max(3, dims.length)
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 40
  const angle = (i: number): number => (Math.PI * 2 * i) / n - Math.PI / 2
  const ptFor = (frac: number, i: number): [number, number] => [cx + Math.cos(angle(i)) * r * frac, cy + Math.sin(angle(i)) * r * frac]
  const ring = (frac: number): string => Array.from({ length: n }, (_, i) => ptFor(frac, i).join(',')).join(' ')
  const dataPts = dims.map((e, i) => ptFor(Math.max(0.06, Math.min(1, e.score / 100)), i).join(',')).join(' ')

  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={ring(f)} fill="none" stroke="#e2e8f0" strokeWidth="1" />
      ))}
      {dims.map((_, i) => {
        const [x, y] = ptFor(1, i)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e2e8f0" strokeWidth="1" />
      })}
      <motion.polygon
        points={dataPts}
        fill="rgba(31,98,240,0.18)"
        stroke="#1f62f0"
        strokeWidth="2"
        initial={{ opacity: 0, scale: 0.2 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      />
      {dims.map((e, i) => {
        const [x, y] = ptFor(1.001, i)
        const lx = cx + (x - cx) * 1.18
        const ly = cy + (y - cy) * 1.18
        return (
          <text key={i} x={lx} y={ly} fontSize="10" fill="#65748c" textAnchor="middle" dominantBaseline="middle">
            {e.dimension.length > 6 ? e.dimension.slice(0, 5) + '…' : e.dimension}
          </text>
        )
      })}
    </svg>
  )
}

/* ---------- 漏斗 ---------- */
export function Funnel({ data }: { data: { stage: string; count: number }[] }): JSX.Element {
  const max = Math.max(...data.map((d) => d.count))
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="space-y-2">
      {data.map((d, i) => (
        <div key={d.stage} className="flex items-center gap-3">
          <span className="w-10 shrink-0 text-xs text-ink-500">{d.stage}</span>
          <div className="h-6 flex-1 overflow-hidden rounded-md bg-ink-100">
            <motion.div
              className="flex h-full items-center justify-end rounded-md bg-gradient-to-r from-brand-500 to-brand-600 pr-2 text-[11px] font-semibold text-white"
              initial={{ width: 0 }}
              animate={inView ? { width: `${(d.count / max) * 100}%` } : {}}
              transition={{ duration: 0.8, delay: i * 0.12, ease: 'easeOut' }}
            >
              {d.count}
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- 环形图 ---------- */
export function Donut({ data, size = 130 }: { data: { name: string; value: number; color: string }[]; size?: number }): JSX.Element {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = size / 2 - 12
  const c = 2 * Math.PI * r
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true })
  let acc = 0
  return (
    <div className="flex items-center gap-4">
      <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eceef2" strokeWidth="12" />
        {data.map((d) => {
          const frac = d.value / total
          const seg = (
            <motion.circle
              key={d.name}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${c * frac} ${c}`}
              strokeDashoffset={-acc * c}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: acc * 0.6 }}
            />
          )
          acc += frac
          return seg
        })}
        <text x="50%" y="47%" textAnchor="middle" fontSize="20" fontWeight="700" fill="#343a45">
          {total}
        </text>
        <text x="50%" y="62%" textAnchor="middle" fontSize="10" fill="#8593a8">
          来源占比
        </text>
      </svg>
      <div className="space-y-1.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
            <span className="text-ink-600">{d.name}</span>
            <span className="ml-auto font-semibold text-ink-800">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- 打字流 ---------- */
export function TypingText({
  text,
  speed = 24,
  onDone,
  className
}: {
  text: string
  speed?: number
  onDone?: () => void
  className?: string
}): JSX.Element {
  const [shown, setShown] = useState('')
  useEffect(() => {
    setShown('')
    let i = 0
    const timer = setInterval(() => {
      i++
      setShown(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(timer)
        onDone?.()
      }
    }, speed)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])
  return <span className={className}>{shown}</span>
}

/* ---------- 多 Agent 步骤链 ---------- */
export interface StepState {
  label: string
  status: 'pending' | 'running' | 'done'
}
export function AgentSteps({ steps }: { steps: StepState[] }): JSX.Element {
  return (
    <div className="space-y-1.5">
      {steps.map((st, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: st.status === 'pending' ? 0.4 : 1, x: 0 }}
          className="flex items-center gap-2 text-xs text-ink-600"
        >
          {st.status === 'running' ? (
            <Loader2 size={13} className="shrink-0 animate-spin text-brand-600" />
          ) : st.status === 'done' ? (
            <Check size={13} className="shrink-0 text-emerald-500" />
          ) : (
            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink-300" />
          )}
          <span className={st.status === 'done' ? 'text-ink-500' : ''}>{st.label}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- 区块标题 ---------- */
export function SectionTitle({ title, extra }: { title: string; extra?: React.ReactNode }): JSX.Element {
  return (
    <div className="mb-2 flex items-center justify-between">
      <h3 className="text-sm font-semibold text-ink-900">{title}</h3>
      {extra}
    </div>
  )
}

/* ---------- 骨架块 ---------- */
export function Skeleton({ className }: { className?: string }): JSX.Element {
  return <div className={`skeleton rounded-md ${className ?? ''}`} />
}
