import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, List, Columns3, LayoutGrid } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { CANDIDATES } from '../data/mock'
import { STATUS_META, STATUS_ORDER } from '../data/constants'
import { Avatar } from '../ui/kit'
import { useCandidatePanel } from '../shell/CandidatePanel'

type View = 'table' | 'board' | 'gallery'

export default function DataHub(): JSX.Element {
  const panel = useCandidatePanel()
  const [view, setView] = useState<View>('table')
  const rows = [...CANDIDATES].sort((a, b) => b.score - a.score)

  return (
    <Page wide>
      <PageHeader
        title="数据中枢"
        sub="一切皆多维表 · 表格 / 看板 / 画廊"
        right={
          <div className="flex gap-1">
            {(
              [
                ['table', List],
                ['board', Columns3],
                ['gallery', LayoutGrid]
              ] as [View, typeof List][]
            ).map(([v, Ic]) => (
              <button key={v} onClick={() => setView(v)} className={`grid h-8 w-8 place-items-center rounded-lg border ${view === v ? 'border-brand-300 bg-brand-50 text-brand-600' : 'border-ink-200 text-ink-400'}`}>
                <Ic size={15} />
              </button>
            ))}
          </div>
        }
      />

      <div className="flex items-center gap-2 text-xs text-ink-400">
        <Database size={14} className="text-brand-600" /> 候选人多维表 · {rows.length} 行
      </div>

      {view === 'table' && (
        <div className="card overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-ink-50 text-ink-500">
                {['姓名', '岗位', '经验', '城市', '匹配分', '状态'].map((h) => (
                  <th key={h} className="whitespace-nowrap p-2 text-left font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} onClick={() => panel.open(c.id)} className="cursor-pointer border-t border-ink-100 hover:bg-brand-50/40">
                  <td className="whitespace-nowrap p-2 font-medium text-ink-800">{c.name}</td>
                  <td className="whitespace-nowrap p-2 text-ink-600">{c.jobTitle}</td>
                  <td className="p-2 text-ink-600">{c.years}年</td>
                  <td className="p-2 text-ink-600">{c.city}</td>
                  <td className="p-2 font-semibold text-brand-600">{c.score}</td>
                  <td className="whitespace-nowrap p-2">
                    <span className={`rounded px-1.5 py-0.5 ${STATUS_META[c.status].bg} ${STATUS_META[c.status].text}`}>{STATUS_META[c.status].label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'board' && (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          {STATUS_ORDER.map((s) => {
            const col = rows.filter((c) => c.status === s)
            return (
              <div key={s} className="w-52 shrink-0">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: STATUS_META[s].dot }} /> {STATUS_META[s].label} <span className="text-ink-400">{col.length}</span>
                </div>
                <div className="space-y-2">
                  {col.map((c) => (
                    <button key={c.id} onClick={() => panel.open(c.id)} className="card w-full p-2 text-left hover:border-brand-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-ink-800">{c.name}</span>
                        <span className="text-sm font-bold text-brand-600">{c.score}</span>
                      </div>
                      <div className="truncate text-[10px] text-ink-400">{c.jobTitle}</div>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {view === 'gallery' && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {rows.map((c) => (
            <motion.button key={c.id} onClick={() => panel.open(c.id)} className="card p-3 text-center hover:border-brand-200">
              <div className="mx-auto">
                <Avatar name={c.name} color={c.avatarColor} size={44} />
              </div>
              <div className="mt-2 truncate text-sm font-medium text-ink-800">{c.name}</div>
              <div className="truncate text-[11px] text-ink-400">{c.jobTitle}</div>
              <div className="mt-1 text-lg font-bold text-brand-600">{c.score}</div>
            </motion.button>
          ))}
        </div>
      )}
    </Page>
  )
}
