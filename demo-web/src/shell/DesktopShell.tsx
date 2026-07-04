import { useState, type ReactNode } from 'react'
import { PanelRightClose, PanelRightOpen, MessageSquare } from 'lucide-react'
import { FlowNav } from './FlowNav'
import { ChatPanel } from '../screens/ChatPanel'

// 严格复刻电脑版 Electron 三栏：顶栏 + 左导航 + 中工作区 + 右小聘
export function DesktopShell({ children }: { children: ReactNode }): JSX.Element {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="h-full w-full overflow-auto bg-ink-100">
      <div className="flex h-full min-h-0 min-w-[1080px] flex-col bg-ink-50">
        {/* 顶栏 */}
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-ink-100 bg-white/80 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <div className="grid h-6 w-6 place-items-center rounded-md bg-brand-600 text-xs font-bold text-white">聘</div>
            <span className="text-sm font-semibold text-ink-900">聘易</span>
            <span className="chip ml-1">AI 招聘工作台</span>
          </div>
          <div className="text-xs text-ink-400">本地运行 · 数据不出设备</div>
        </div>

        {/* 三栏 */}
        <div className="flex min-h-0 flex-1">
          <FlowNav />
          <main className="min-w-0 flex-1 overflow-hidden bg-ink-50">{children}</main>
          {collapsed ? (
            <div className="flex w-11 shrink-0 flex-col items-center gap-2 border-l border-ink-100 bg-white py-3">
              <button
                onClick={() => setCollapsed(false)}
                className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white hover:bg-brand-700"
                title="展开小聘"
              >
                <PanelRightOpen size={16} />
              </button>
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <MessageSquare size={15} />
              </div>
              <span className="mt-1 text-[10px] text-ink-400" style={{ writingMode: 'vertical-rl' }}>
                小聘
              </span>
            </div>
          ) : (
            <aside className="relative w-[380px] shrink-0 border-l border-ink-100">
              <button
                onClick={() => setCollapsed(true)}
                className="absolute right-2 top-2.5 z-10 rounded p-1 text-white/80 hover:bg-white/20"
                title="收起"
              >
                <PanelRightClose size={15} />
              </button>
              <ChatPanel variant="sidebar" />
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}
