import { useState } from 'react'
import { Screen } from '../DemoShell'
import { Card, Tag } from '../components/ui'

const DOCS = [
  { title: '公司介绍与发展历程', cat: '公司', chunks: 12 },
  { title: '各岗位能力模型 v2', cat: '岗位', chunks: 28 },
  { title: '薪酬福利与职级体系', cat: '薪酬', chunks: 9 },
  { title: '企业文化与价值观', cat: '文化', chunks: 7 },
  { title: '面试评估标准（BARS 锚点库）', cat: '面试', chunks: 24 },
  { title: '历史录用画像与复盘', cat: '复盘', chunks: 15 }
]

const HITS = [
  { doc: '各岗位能力模型 v2', text: '前端工程师核心能力：精通 React 及生态、TypeScript、工程化与性能优化；具备良好的体验意识…', score: 0.92 },
  { doc: '面试评估标准（BARS）', text: '「项目深度」L4 锚点：能独立主导完整项目，关键指标有量化结果，并能复盘改进…', score: 0.88 },
  { doc: '历史录用画像与复盘', text: '已入职优秀前端共同特征：有完整性能优化经验、稳定性较好、主动沟通…', score: 0.85 }
]

export default function Knowledge() {
  const [q, setQ] = useState('前端核心能力')
  const [searched, setSearched] = useState(true)
  return (
    <Screen title="企业知识库" back>
      <div className="flex items-center gap-2 bg-white rounded-full px-3 py-2 shadow-card">
        <input value={q} onChange={(e) => setQ(e.target.value)} className="flex-1 text-sm outline-none" placeholder="检索知识库…" />
        <button onClick={() => setSearched(true)} className="text-[12px] px-3 py-1 rounded-full bg-brand text-white">
          检索
        </button>
      </div>

      {searched && (
        <div className="mt-3">
          <div className="text-sm font-semibold mb-2 flex items-center gap-2">
            混合检索结果
            <Tag tone="brand">向量 + BM25 + RRF</Tag>
          </div>
          <div className="space-y-2">
            {HITS.map((h, i) => (
              <Card key={i} className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] text-brand">📄 {h.doc}</span>
                  <span className="text-[11px] text-emerald-600">相关度 {Math.round(h.score * 100)}%</span>
                </div>
                <div className="text-[12px] text-slate-600 leading-relaxed">{h.text}</div>
              </Card>
            ))}
          </div>
          <div className="text-[11px] text-slate-400 mt-2 bg-white rounded-xl p-3 leading-relaxed">
            <b className="text-slate-600">小聘：</b>JD 生成、候选人打分、面试出题都会自动调用知识库，并标注引用来源，保证「有据可依」。
          </div>
        </div>
      )}

      <div className="mt-4">
        <div className="text-sm font-semibold mb-2">知识文档（{DOCS.length}）</div>
        <div className="space-y-2">
          {DOCS.map((d) => (
            <Card key={d.title} className="p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-soft flex items-center justify-center">📚</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{d.title}</div>
                <div className="text-[11px] text-slate-400">
                  {d.cat} · {d.chunks} 个知识块
                </div>
              </div>
              <Tag>已向量化</Tag>
            </Card>
          ))}
        </div>
        <button className="w-full mt-3 py-2.5 rounded-xl bg-white text-brand text-sm font-medium border border-dashed border-brand/30">+ 拖拽上传 / 同步文档</button>
      </div>
    </Screen>
  )
}
