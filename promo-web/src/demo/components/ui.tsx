import type { ReactNode } from 'react'
import { STATUS_COLOR, STATUS_LABEL, type CandidateStatus } from '../../data/mock'

export function Avatar({ name, hue, size = 40 }: { name: string; hue: number; size?: number }) {
  const ch = name.slice(0, 1)
  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold text-white shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        background: `linear-gradient(135deg, hsl(${hue},65%,55%), hsl(${(hue + 40) % 360},70%,45%))`
      }}
    >
      {ch}
    </div>
  )
}

export function StatusPill({ status }: { status: CandidateStatus }) {
  const c = STATUS_COLOR[status]
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[11px] font-medium"
      style={{ color: c, background: c + '1A' }}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}

export function ScoreBadge({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const color = score >= 85 ? '#10B981' : score >= 70 ? '#2E5BFF' : score >= 55 ? '#F59E0B' : '#EF4444'
  const dim = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-xs' : 'text-base'
  return (
    <span className={`font-bold ${dim}`} style={{ color }}>
      {score}
      <span className="text-[10px] font-normal opacity-60">分</span>
    </span>
  )
}

export function Tag({ children, tone = 'soft' }: { children: ReactNode; tone?: 'soft' | 'brand' | 'ok' }) {
  const map = {
    soft: 'bg-slate-100 text-slate-600',
    brand: 'bg-brand-soft text-brand',
    ok: 'bg-emerald-50 text-emerald-600'
  }
  return <span className={`px-2 py-0.5 rounded text-[11px] ${map[tone]}`}>{children}</span>
}

export function Bar({ value, max = 100, color = '#2E5BFF' }: { value: number; max?: number; color?: string }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(value / max) * 100}%`, background: color }} />
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white shadow-card ${className}`}>{children}</div>
}

// ---- 雷达图 ----
export function Radar({ dims, size = 220 }: { dims: { dimension: string; score: number }[]; size?: number }) {
  const cx = size / 2
  const cy = size / 2
  const R = size * 0.36
  const n = dims.length
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2
  const point = (i: number, r: number) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r]
  const rings = [0.25, 0.5, 0.75, 1]
  const dataPts = dims.map((d, i) => point(i, (d.score / 100) * R))
  const poly = dataPts.map((p) => p.join(',')).join(' ')
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
      {rings.map((rr, ri) => (
        <polygon
          key={ri}
          points={dims.map((_, i) => point(i, R * rr).join(',')).join(' ')}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={1}
        />
      ))}
      {dims.map((_, i) => {
        const [x, y] = point(i, R)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#E2E8F0" strokeWidth={1} />
      })}
      <polygon points={poly} fill="rgba(46,91,255,0.18)" stroke="#2E5BFF" strokeWidth={2} />
      {dataPts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="#2E5BFF" />
      ))}
      {dims.map((d, i) => {
        const [x, y] = point(i, R + 18)
        return (
          <text
            key={i}
            x={x}
            y={y}
            fontSize={11}
            fill="#475569"
            textAnchor={Math.abs(x - cx) < 6 ? 'middle' : x > cx ? 'start' : 'end'}
            dominantBaseline="middle"
          >
            {d.dimension}
          </text>
        )
      })}
    </svg>
  )
}

// ---- 漏斗图 ----
export function Funnel({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="space-y-2">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100
        const hue = 220 - i * 8
        return (
          <div key={i} className="flex items-center gap-3">
            <span className="w-16 text-[11px] text-slate-500 shrink-0">{d.label}</span>
            <div className="flex-1 h-7 rounded-md bg-slate-50 relative overflow-hidden">
              <div
                className="h-full rounded-md flex items-center justify-end pr-2 transition-all duration-700"
                style={{ width: `${Math.max(pct, 14)}%`, background: `hsl(${hue},80%,55%)` }}
              >
                <span className="text-white text-xs font-semibold">{d.value}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ---- 环形图 ----
export function Donut({ data, size = 130 }: { data: { label: string; value: number }[]; size?: number }) {
  const total = data.reduce((a, d) => a + d.value, 0) || 1
  const R = size / 2 - 14
  const cx = size / 2
  const cy = size / 2
  const colors = ['#2E5BFF', '#13C2C2', '#F59E0B', '#8B5CF6', '#10B981', '#EF4444', '#64748B']
  let acc = 0
  const arcs = data.map((d, i) => {
    const frac = d.value / total
    const a0 = acc * Math.PI * 2 - Math.PI / 2
    acc += frac
    const a1 = acc * Math.PI * 2 - Math.PI / 2
    const large = frac > 0.5 ? 1 : 0
    const x0 = cx + Math.cos(a0) * R
    const y0 = cy + Math.sin(a0) * R
    const x1 = cx + Math.cos(a1) * R
    const y1 = cy + Math.sin(a1) * R
    return { d: `M ${x0} ${y0} A ${R} ${R} 0 ${large} 1 ${x1} ${y1}`, color: colors[i % colors.length], label: d.label, value: d.value }
  })
  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size}>
        {arcs.map((a, i) => (
          <path key={i} d={a.d} fill="none" stroke={a.color} strokeWidth={14} strokeLinecap="round" />
        ))}
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize={20} fontWeight={700} fill="#0B1F3A">
          {total}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize={10} fill="#94A3B8">
          总投递
        </text>
      </svg>
      <div className="space-y-1">
        {arcs.map((a, i) => (
          <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-600">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: a.color }} />
            {a.label} <span className="text-slate-400">{Math.round((a.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
