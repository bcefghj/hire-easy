import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, FileQuestion, Code2, Search, Sparkles, Upload } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { KB_DOCS, KB_ANSWER } from '../data/mock'
import { TypingText } from '../ui/kit'

type Tab = 'doc' | 'quiz' | 'code'

export default function Knowledge(): JSX.Element {
  const [tab, setTab] = useState<Tab>('doc')
  const [asked, setAsked] = useState(false)
  const docs = KB_DOCS.filter((d) => d.type === tab)

  return (
    <Page wide>
      <PageHeader title="企业知识库" sub="文档 / 题库 / 代码库 · RAG 检索问答" />

      {/* RAG 问答 */}
      <div className="card p-3">
        <div className="flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 focus-within:border-brand-400">
          <Sparkles size={15} className="text-brand-600" />
          <input
            defaultValue="Java 后端「专业能力」L4 的锚点是什么？"
            className="flex-1 text-sm outline-none"
            onKeyDown={(e) => e.key === 'Enter' && setAsked(true)}
          />
          <button onClick={() => setAsked(true)} className="text-ink-400">
            <Search size={15} />
          </button>
        </div>
        {asked && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-lg bg-brand-50/60 p-3 text-xs leading-relaxed text-ink-700">
            <div className="mb-1 flex items-center gap-1 text-[11px] font-medium text-brand-700">
              <Sparkles size={11} /> 基于知识库检索
            </div>
            <TypingText text={KB_ANSWER} speed={12} />
          </motion.div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-ink-100 p-1">
        {(
          [
            ['doc', '文档库', BookOpen],
            ['quiz', '题库', FileQuestion],
            ['code', '代码库', Code2]
          ] as [Tab, string, typeof Code2][]
        ).map(([k, label, Ic]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`relative flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${tab === k ? 'text-brand-700' : 'text-ink-500'}`}
          >
            {tab === k && <motion.span layoutId="kb-tab" className="absolute inset-0 rounded-lg bg-white shadow-soft" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative flex items-center gap-1">
              <Ic size={13} /> {label}
            </span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border-2 border-dashed border-ink-200 p-4 text-center text-xs text-ink-400">
        <Upload size={18} className="mx-auto mb-1 text-ink-300" /> 拖拽上传文档 / 题库 / 代码，自动向量化入库
      </div>

      <div className="space-y-2">
        {docs.map((d, i) => (
          <motion.div key={d.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card flex items-center gap-3 p-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
              {tab === 'doc' ? <BookOpen size={18} /> : tab === 'quiz' ? <FileQuestion size={18} /> : <Code2 size={18} />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-ink-800">{d.title}</div>
              <div className="truncate text-[11px] text-ink-400">{d.meta}</div>
            </div>
            <span className="chip bg-emerald-100 text-emerald-700">{d.tag}</span>
          </motion.div>
        ))}
      </div>
    </Page>
  )
}
