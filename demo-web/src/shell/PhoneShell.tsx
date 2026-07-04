import { type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { TabBar } from './TabBar'

// 手机端外壳：大屏时居中手机框，小屏时铺满
export function PhoneShell({ children }: { children: ReactNode }): JSX.Element {
  const loc = useLocation()
  // 小聘对话页全屏、无需顶栏标题栏（ChatPanel 自带头部）
  const isChat = loc.pathname.startsWith('/chat')

  return (
    <div className="flex h-full w-full items-center justify-center bg-ink-200/70 sm:py-5">
      <div
        className="relative flex w-full flex-col overflow-hidden bg-ink-50 sm:w-[400px] sm:rounded-[34px] sm:border-[10px] sm:border-ink-900 sm:shadow-float"
        style={{ height: '100dvh', maxHeight: 880 }}
      >
        {!isChat && (
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-ink-100 bg-white/90 px-4 backdrop-blur">
            <div className="flex items-center gap-2">
              <div className="grid h-6 w-6 place-items-center rounded-md bg-brand-600 text-xs font-bold text-white">聘</div>
              <span className="text-sm font-semibold text-ink-900">聘易</span>
              <span className="chip ml-0.5 hidden xs:inline-flex">AI 招聘工作台</span>
            </div>
            <span className="text-[11px] text-ink-400">本地运行</span>
          </div>
        )}
        <main className="min-h-0 flex-1 overflow-y-auto no-scrollbar">{children}</main>
        <TabBar />
      </div>
    </div>
  )
}
