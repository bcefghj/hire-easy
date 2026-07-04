import { type ReactNode } from 'react'

// 统一页面容器：内部滚动，居中限宽（wide 时放宽给桌面工作区用）
export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }): JSX.Element {
  return (
    <div className="h-full overflow-y-auto no-scrollbar thin-scroll">
      <div className={`mx-auto w-full ${wide ? 'max-w-6xl' : 'max-w-3xl'} p-4 pb-8 space-y-4`}>{children}</div>
    </div>
  )
}

export function PageHeader({ title, sub, right }: { title: string; sub?: string; right?: ReactNode }): JSX.Element {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h1 className="text-lg font-bold text-ink-900">{title}</h1>
        {sub && <p className="mt-0.5 text-xs text-ink-400">{sub}</p>}
      </div>
      {right}
    </div>
  )
}
