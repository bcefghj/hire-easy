// 预置演示脚本：驱动"点一下就流畅"的动画。全部为前端预演，不调后端。

export interface AgentStep {
  label: string
  ms: number // 该步"运行"时长
}

export interface ChatScript {
  key: string
  chip: string // 指令快捷标签
  user: string // 用户消息
  steps: AgentStep[] // 多 Agent 步骤链
  reply: string // 最终回复
  cta?: { label: string; path: string } // 完成后引导跳转
}

export const CHAT_SCRIPTS: ChatScript[] = [
  {
    key: 'hire',
    chip: '招个新岗位',
    user: '帮我招一个新媒体运营，预算 8k-14k',
    steps: [
      { label: 'Planner 拆解目标：建岗 → 生成 JD → 多渠道搜人 → 打分入库', ms: 900 },
      { label: 'JD Agent 结合企业知识库生成岗位 JD', ms: 1100 },
      { label: 'Sourcing Agent 操控浏览器在智联检索候选人', ms: 1300 },
      { label: 'Screening Agent 对 42 份简历做多维 BARS 打分', ms: 1200 },
      { label: '写入人才库并按匹配分排序', ms: 700 }
    ],
    reply:
      '已为「新媒体运营」建岗并生成 JD，从智联采集 42 位候选人、完成多维打分并入库。其中 8 人匹配度 ≥ 80 分，已按分排序放进人才库，Top1 匹配 92 分。要现在看候选人吗？',
    cta: { label: '查看人才库', path: '/pool' }
  },
  {
    key: 'recommend',
    chip: '推荐候选人',
    user: '今天有什么值得我看的候选人',
    steps: [
      { label: '读取记忆中枢：你偏好独立做起账号、数据驱动', ms: 900 },
      { label: '在 208 人中按用人偏好重排', ms: 1000 },
      { label: '生成主动推荐理由', ms: 700 }
    ],
    reply:
      '主动推荐 3 位：①「新媒体运营」林某（92 分）有独立从 0 做起小红书账号经历，最契合你的偏好；②「Java」王某（90 分）高并发项目完整；③「前端」张某（88 分）React 深度好。要点开第一位看多维打分吗？',
    cta: { label: '看 Top 候选人', path: '/pool' }
  },
  {
    key: 'remind',
    chip: '今天安排',
    user: '今天有什么安排',
    steps: [
      { label: '读取日历与待办', ms: 700 },
      { label: '汇总今日面试 4 场 + 3 项待办', ms: 700 }
    ],
    reply:
      '今天 4 场面试：11:00、14:00、15:30、17:00；另有 3 项待办（处理新入库简历、跟进 Offer 候选人背调、催办待回复候选人）。最近一场 11:00 面试的资料包我已经备好，要打开吗？',
    cta: { label: '打开面试资料包', path: '/interview' }
  },
  {
    key: 'report',
    chip: '做份周报',
    user: '做一份本周招聘进度汇报 PPT',
    steps: [
      { label: '汇总本周漏斗、面试、Offer、记忆洞察数据', ms: 1000 },
      { label: 'Office Agent 生成 PPT 6 页', ms: 1200 },
      { label: '同步生成 Word 人才分析报告与 Excel 明细', ms: 900 }
    ],
    reply:
      '已生成本周《招聘进度汇报》三件套：PPT（6 页：封面/KPI/漏斗/Top 候选人/记忆洞察/下一步）、Word 人才分析报告、Excel 候选人明细，均可在页面内微调后导出。要现在预览吗？',
    cta: { label: '查看汇报三件套', path: '/report' }
  },
  {
    key: 'offer',
    chip: '发份 Offer',
    user: '给林晓生成一份录用通知书',
    steps: [
      { label: '读取候选人与岗位薪资带宽', ms: 800 },
      { label: '套用录用通知书模板生成 Word', ms: 900 }
    ],
    reply:
      '已为林晓生成《录用通知书》：岗位「新媒体运营」、薪资 12k、报到日期为下周一，落款聘易科技公司 HR。可在办公文档里微调后一键导出 PDF 发送。'
  }
]

// AI 浏览器采集（USP）分步脚本
export interface CollectStep {
  label: string
  detail: string
  ms: number
}
export const COLLECT_STEPS: CollectStep[] = [
  { label: '打开智联招聘', detail: '小聘接管浏览器，访问 zhaopin.com', ms: 1000 },
  { label: '按 JD 检索', detail: '输入「新媒体运营 · 8k-14k · 3 年」并筛选', ms: 1100 },
  { label: '识别候选人卡片', detail: '页面解析到 42 份候选简历', ms: 1000 },
  { label: '逐份抓取简历', detail: '提取姓名/经验/技能/期望薪资', ms: 1300 },
  { label: '入库 + 自动打分', detail: '写入人才库并做多维 BARS 打分', ms: 1200 }
]

// JD 逐字重写目标文本（用于打字动画）
export const JD_REWRITE_RESULT = `我们正在寻找一位「有网感、能扛结果」的新媒体运营伙伴：

你将主理小红书 / 抖音账号，从选题、脚本到数据复盘完整负责，用一个个爆款把品牌声量做起来。我们相信"内容 × 数据"，也相信独立从 0 到 1 做起账号的人。

如果你做过让自己骄傲的账号、对流量有直觉、对结果有执念——这里有预算、有信任、有成长空间，等你来。`

// 汇报生成步骤
export const REPORT_STEPS: AgentStep[] = [
  { label: '汇总本周招聘数据（漏斗 / 面试 / Offer）', ms: 900 },
  { label: '调取记忆中枢的用人洞察', ms: 800 },
  { label: '生成 PPT（6 页）', ms: 1000 },
  { label: '生成 Word 人才分析报告', ms: 800 },
  { label: '生成 Excel 候选人明细', ms: 700 }
]

// 面试评估：录音转写要点（假流式）
export const TRANSCRIPT_LINES = [
  { t: '00:03', who: '面试官', text: '先简单介绍一下你最有成就感的一个项目吧。' },
  { t: '00:12', who: '候选人', text: '我独立从 0 做起了公司的小红书账号，半年做到 5 万粉…' },
  { t: '01:20', who: '面试官', text: '爆款的选题方法论能具体说说吗？' },
  { t: '01:33', who: '候选人', text: '我会先拆解对标账号的爆款结构，再结合搜索词做选题库…' },
  { t: '03:10', who: '面试官', text: '遇到数据下滑你怎么复盘？' },
  { t: '03:24', who: '候选人', text: '分维度看完播、互动、涨粉，定位到脚本前 3 秒的问题…' }
]
