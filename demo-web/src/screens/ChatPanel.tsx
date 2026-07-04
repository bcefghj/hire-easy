import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Send, Wand2, ArrowRight, Loader2 } from 'lucide-react'
import { CHAT_SCRIPTS, type ChatScript } from '../data/scripts'
import { AgentSteps, TypingText, type StepState } from '../ui/kit'

interface Msg {
  id: number
  role: 'user' | 'ai'
  content?: string
  steps?: StepState[]
  replyText?: string
  typing?: boolean
  revealed?: boolean
  cta?: ChatScript['cta']
}

let seq = 0
export function ChatPanel({ variant }: { variant: 'sidebar' | 'full' }): JSX.Element {
  const nav = useNavigate()
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: ++seq,
      role: 'ai',
      content: '你好，我是小聘 · AI 招聘官。一句话把招聘的活交给我——建岗、搜人、打分、办公、跟进都能干。点下面的指令试试 👇',
      revealed: true
    }
  ])
  const [busy, setBusy] = useState(false)
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function trigger(script: ChatScript): void {
    if (busy) return
    setBusy(true)
    const userId = ++seq
    const aiId = ++seq
    setMessages((m) => [
      ...m,
      { id: userId, role: 'user', content: script.user, revealed: true },
      {
        id: aiId,
        role: 'ai',
        steps: script.steps.map((s, i) => ({ label: s.label, status: i === 0 ? 'running' : 'pending' })),
        replyText: script.reply,
        cta: script.cta,
        typing: false,
        revealed: false
      }
    ])

    let elapsed = 0
    script.steps.forEach((s, i) => {
      elapsed += s.ms
      timers.current.push(
        setTimeout(() => {
          setMessages((m) =>
            m.map((msg) =>
              msg.id === aiId
                ? {
                    ...msg,
                    steps: msg.steps?.map((st, j) =>
                      j === i ? { ...st, status: 'done' } : j === i + 1 ? { ...st, status: 'running' } : st
                    )
                  }
                : msg
            )
          )
          if (i === script.steps.length - 1) {
            setMessages((m) => m.map((msg) => (msg.id === aiId ? { ...msg, typing: true, revealed: true } : msg)))
          }
        }, elapsed)
      )
    })
  }

  const isSidebar = variant === 'sidebar'

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* 头部：品牌渐变（对齐电脑版小聘头部） */}
      <div className="flex items-center gap-2 border-b border-ink-100 bg-gradient-to-r from-brand-600 to-brand-500 px-3 py-2.5 text-white">
        <div className="grid h-6 w-6 place-items-center rounded-md bg-white/20 text-xs font-bold">聘</div>
        <span className="text-sm font-semibold">小聘 · AI 招聘官</span>
        <span className="ml-auto text-[11px] text-white/75">一句话，活我来干</span>
      </div>

      {/* 消息区 */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-ink-50/40 p-3 no-scrollbar">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                m.role === 'user' ? 'bg-brand-600 text-white' : 'bg-white text-ink-800 shadow-soft'
              }`}
            >
              {m.steps && (
                <div className="mb-2 border-b border-ink-100 pb-2">
                  <AgentSteps steps={m.steps} />
                </div>
              )}
              {m.content && m.content}
              {m.replyText &&
                (m.typing ? (
                  <TypingText
                    text={m.replyText}
                    speed={18}
                    onDone={() => setBusy(false)}
                  />
                ) : null)}
              {m.cta && m.typing && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => nav(m.cta!.path)}
                  className="mt-2 flex items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100"
                >
                  {m.cta.label} <ArrowRight size={12} />
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs text-ink-500 shadow-soft">
              <Loader2 size={13} className="animate-spin" /> 小聘正在处理…
            </div>
          </div>
        )}
      </div>

      {/* 指令快捷 chip */}
      <div className={`flex flex-wrap gap-1.5 border-t border-ink-100 bg-white px-3 pt-2 ${isSidebar ? '' : ''}`}>
        {CHAT_SCRIPTS.map((s) => (
          <button
            key={s.key}
            onClick={() => trigger(s)}
            disabled={busy}
            className="chip transition-colors hover:bg-brand-50 hover:text-brand-700 disabled:opacity-50"
          >
            <Wand2 size={10} className="mr-1 text-brand-500" />
            {s.chip}
          </button>
        ))}
      </div>

      {/* 输入框（演示：引导点上方指令） */}
      <div className="flex items-end gap-2 bg-white p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && input.trim() && !busy) {
              trigger(CHAT_SCRIPTS[0])
              setInput('')
            }
          }}
          placeholder="把招聘的活交给小聘…（点上方指令试试）"
          className="max-h-32 flex-1 resize-none rounded-xl border border-ink-200 px-3 py-2 text-sm outline-none focus:border-brand-400"
        />
        <button
          className="btn-primary h-9 px-3"
          onClick={() => {
            if (input.trim() && !busy) {
              trigger(CHAT_SCRIPTS[0])
              setInput('')
            }
          }}
          disabled={busy}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
