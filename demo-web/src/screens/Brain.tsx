import { motion } from 'framer-motion'
import { BrainCircuit, TrendingUp } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { MEMORY_PREFS, LEARNED_DECISIONS } from '../data/mock'
import { ScoreBar } from '../ui/kit'

export default function Brain(): JSX.Element {
  return (
    <Page>
      <PageHeader title="小聘记忆中枢" sub="记录你的用人偏好，越用越懂你" />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 p-4 text-white">
        <div className="flex items-center gap-2">
          <BrainCircuit size={20} />
          <span className="text-sm font-semibold">企业用人画像</span>
        </div>
        <p className="mt-1.5 text-2xl font-bold">
          已从 {LEARNED_DECISIONS} 个决策中学习
        </p>
        <p className="text-xs text-white/80">每一次通过 / 录用 / 拒绝，都会校准打分权重，让推荐越来越准。</p>
      </motion.div>

      <div className="card p-3">
        <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <TrendingUp size={15} className="text-emerald-500" /> 已学到的用人偏好
        </div>
        <div className="space-y-3">
          {MEMORY_PREFS.map((m, i) => (
            <motion.div key={m.text} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
              <div className="mb-1 flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                <span className="text-sm text-ink-700">{m.text}</span>
              </div>
              <div className="ml-3.5 flex items-center gap-3">
                <div className="flex-1">
                  <div className="mb-0.5 flex justify-between text-[10px] text-ink-400">
                    <span>强度</span>
                    <span>{m.strength}%</span>
                  </div>
                  <ScoreBar value={m.strength} color="#1f62f0" delay={i * 0.05} />
                </div>
                <div className="flex-1">
                  <div className="mb-0.5 flex justify-between text-[10px] text-ink-400">
                    <span>置信度</span>
                    <span>{m.confidence}%</span>
                  </div>
                  <ScoreBar value={m.confidence} color="#10b981" delay={i * 0.05} />
                </div>
                <span className="w-16 text-right text-[10px] text-ink-400">学自 {m.learnedFrom} 例</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Page>
  )
}
