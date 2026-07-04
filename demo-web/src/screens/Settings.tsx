import { useState } from 'react'
import { Cpu, Building2, MessageSquareReply } from 'lucide-react'
import { Page, PageHeader } from '../ui/Page'
import { useToast } from '../ui/Toast'
import { COMPANY } from '../data/mock'

export default function Settings(): JSX.Element {
  const toast = useToast()
  const [autoReply, setAutoReply] = useState(true)

  return (
    <Page>
      <PageHeader title="设置" sub="大模型 / 企业信息 / 回复模式" />

      <div className="card p-3">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <Cpu size={15} className="text-brand-600" /> 大模型配置
        </div>
        <div className="space-y-2">
          <Field label="模型" value="MiniMax-M3" />
          <Field label="API Key" value="sk-••••••••••••••••3f2a" />
          <Field label="运行方式" value="本地运行 · 数据不出设备" />
        </div>
      </div>

      <div className="card p-3">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <Building2 size={15} className="text-brand-600" /> 企业信息
        </div>
        <div className="space-y-2">
          <Field label="公司名称" value={COMPANY} />
          <Field label="HR 邮箱" value="hr@pinyi.com" />
          <Field label="在招岗位" value="5 个" />
        </div>
      </div>

      <div className="card p-3">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-900">
          <MessageSquareReply size={15} className="text-brand-600" /> 回复模式
        </div>
        <button onClick={() => setAutoReply((v) => !v)} className="flex w-full items-center justify-between">
          <span className="text-sm text-ink-700">候选人消息自动拟回复</span>
          <span className={`relative h-6 w-11 rounded-full transition-colors ${autoReply ? 'bg-brand-600' : 'bg-ink-300'}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${autoReply ? 'left-[22px]' : 'left-0.5'}`} />
          </span>
        </button>
      </div>

      <button onClick={() => toast('设置已保存')} className="btn-primary w-full py-2.5">
        保存设置
      </button>
    </Page>
  )
}

function Field({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="flex items-center justify-between rounded-lg bg-ink-50 px-3 py-2 text-sm">
      <span className="text-ink-500">{label}</span>
      <span className="font-medium text-ink-800">{value}</span>
    </div>
  )
}
