import { useState } from 'react'
import { Screen } from '../DemoShell'
import { Card, Radar, Bar, Tag } from '../components/ui'

const QUESTIONS = {
  行为题: [
    { q: '请讲一个你主导并从 0 到 1 落地的项目，你的具体职责与最终结果？', point: '考察主人翁意识、闭环能力与量化结果' },
    { q: '遇到跨部门协作受阻时，你是怎么推进的？举一个例子。', point: '考察沟通协作与推动力' }
  ],
  技术题: [
    { q: 'React 中如何定位并优化一次明显的列表渲染性能问题？', point: '虚拟列表 / memo / key / 重渲染分析' },
    { q: '谈谈你对 TypeScript 类型体操的理解与边界。', point: '类型设计能力与工程取舍' }
  ],
  情景题: [{ q: '若需求临近上线却发现关键缺陷，你会如何决策？', point: '风险判断、优先级与责任心' }]
}

const REPORT_DIMS = [
  { dimension: '专业能力', score: 88 },
  { dimension: '项目深度', score: 84 },
  { dimension: '沟通表达', score: 90 },
  { dimension: '逻辑思维', score: 82 },
  { dimension: '稳定性', score: 76 },
  { dimension: '文化匹配', score: 85 }
]

export default function Interview() {
  const [tab, setTab] = useState<'kit' | 'record' | 'report'>('kit')
  return (
    <Screen title="面试工作台" back>
      <div className="flex gap-2 text-sm">
        {(
          [
            ['kit', '面试题包'],
            ['record', '录音评估'],
            ['report', '多维报告']
          ] as const
        ).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-full ${tab === k ? 'bg-brand text-white' : 'bg-white text-slate-500'}`}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'kit' && (
        <div className="mt-3 space-y-3">
          <div className="text-[11px] text-emerald-600 bg-emerald-50 rounded-lg px-3 py-2">AI 依据候选人简历亮点 + 岗位要求自动出题，含考察点与评分锚点，可一键打印。</div>
          {Object.entries(QUESTIONS).map(([cat, qs]) => (
            <Card key={cat} className="p-4">
              <div className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Tag tone="brand">{cat}</Tag>
                <span className="text-[11px] text-slate-400">{qs.length} 题</span>
              </div>
              <div className="space-y-3">
                {qs.map((item, i) => (
                  <div key={i}>
                    <div className="text-sm text-ink leading-relaxed">
                      {i + 1}. {item.q}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">考察点：{item.point}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
          <button className="w-full py-2.5 rounded-xl bg-brand text-white text-sm font-medium">下载面试题 + 评分表 PDF</button>
        </div>
      )}

      {tab === 'record' && (
        <div className="mt-3 space-y-3">
          <Card className="p-5 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-brand/10 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-brand flex items-center justify-center text-white text-2xl animate-pulse2">🎙️</div>
            </div>
            <div className="text-sm font-medium mt-3">面试录音中… 12:36</div>
            <div className="flex items-end gap-0.5 h-8 mt-2">
              {[6, 12, 20, 14, 24, 10, 18, 26, 12, 8, 22, 16].map((h, i) => (
                <span key={i} className="w-1 rounded-full bg-brand animate-pulse2" style={{ height: h, animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
            <div className="text-[11px] text-slate-400 mt-3 text-center leading-relaxed">
              支持「应用内一键录音 / 上传录音文件 / 粘贴文字纪要」三种方式，
              <br />
              ASR 自动转写后由 AI 提取证据并打分
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-sm font-semibold mb-2">实时转写（节选）</div>
            <div className="text-[12px] text-slate-600 space-y-2 leading-relaxed">
              <p>
                <b className="text-brand">面试官：</b>讲一个你主导的项目？
              </p>
              <p>
                <b className="text-ink">候选人：</b>我在上家公司负责前端性能专项，首屏从 4.2s 优化到 1.1s，通过路由分包、虚拟列表和图片懒加载……
              </p>
              <p className="text-emerald-600">💡 AI 标注：命中「项目深度」「专业能力」证据点</p>
            </div>
          </Card>
          <button onClick={() => setTab('report')} className="w-full py-2.5 rounded-xl bg-brand text-white text-sm font-medium">
            结束并生成多维面试报告
          </button>
        </div>
      )}

      {tab === 'report' && (
        <div className="mt-3 space-y-3">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">多维面试报告</div>
                <div className="text-[11px] text-slate-400">前端开发工程师 · 第 1 轮 · AI 初评</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-600">84</div>
                <div className="text-[10px] text-slate-400">综合得分</div>
              </div>
            </div>
            <div className="flex justify-center mt-1">
              <Radar dims={REPORT_DIMS} size={230} />
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-sm font-semibold mb-2">维度得分</div>
            <div className="space-y-2.5">
              {REPORT_DIMS.map((d) => (
                <div key={d.dimension}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span className="text-slate-600">{d.dimension}</span>
                    <span className="font-medium">{d.score}</span>
                  </div>
                  <Bar value={d.score} color={d.score >= 85 ? '#10B981' : '#2E5BFF'} />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 text-[12px] leading-relaxed">
            <div className="text-sm font-semibold mb-2">证据与结论</div>
            <p className="text-slate-600">
              <b className="text-ink">亮点：</b>主导前端性能专项，首屏 4.2s→1.1s，量化结果清晰（证据：录音 03:12）；对 React 渲染机制理解到位。
            </p>
            <p className="text-slate-600 mt-1.5">
              <b className="text-ink">风险：</b>近两年有一次较短在职经历，建议复盘离职原因（稳定性 76）。
            </p>
            <p className="text-slate-600 mt-1.5">
              <b className="text-ink">追问建议：</b>深入考察大型项目协作中的技术决策权重与取舍。
            </p>
            <div className="mt-2 bg-brand-soft rounded-lg px-3 py-2 text-slate-600">
              <b className="text-brand">对比历史画像：</b>与已入职「优秀前端」画像相似度 81%，高于岗位平均。
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-sm font-semibold mb-2">人工终审</div>
            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium">推进下一轮</button>
              <button className="flex-1 py-2 rounded-xl bg-white text-slate-600 text-sm border border-slate-200">放入备选</button>
              <button className="flex-1 py-2 rounded-xl bg-white text-red-500 text-sm border border-slate-200">不合适</button>
            </div>
            <div className="text-[11px] text-slate-400 mt-2">AI 给建议，最终决策由你确认；结果将回流校准小聘的评分偏好。</div>
          </Card>
        </div>
      )}
    </Screen>
  )
}
