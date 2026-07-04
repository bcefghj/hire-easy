# 给下一个 AI 的技术说明 · C_demo体验网页/demo-web

> 你正在接手「聘易 HireEasy」决赛交付物 C——**双模式可点体验 Demo**。读完这份文件你就能明白这个项目整体是什么、每个文件在干什么、以及如何继续改进它。

---

## 这个东西是什么

这是一个**纯前端静态单页应用**，没有后端，没有数据库，没有登录。

核心思路是：电脑版是 Electron 桌面应用，评委没法装——所以把它的界面和交互**完全在浏览器里重现一遍**，预置好假数据，靠 framer-motion 动画让每一次点击都有即时、流畅的视觉反馈，达到"看起来像真软件在跑"的演示效果。

它同时提供两套界面（同一个应用，右上角一键切换）：

| 模式 | 触发条件 | 外观 |
|------|----------|------|
| **电脑端** | 窗口宽 ≥ 900px（或手动点切换） | 严格复刻 Electron 三栏：左导航 + 中工作区 + 右小聘侧栏 |
| **手机端** | 窗口宽 < 900px（或手动点切换） | 原生 App：顶栏 + 底部 5 Tab + 更多抽屉 |

模式选择：自动按窗口宽度决定；手动切换后写 `localStorage` 记住；打开即进 Demo，无登录。

**在线地址**：http://182.92.209.253/demo/
**部署位置**：服务器 `/var/www/pinyi/demo/`（静态文件，nginx 直接托管）

---

## 技术栈

| 项 | 选型 | 说明 |
|----|------|------|
| 框架 | React 18 + TypeScript | |
| 构建 | Vite 5 | `base: './'` 保证子目录部署相对路径正确 |
| 样式 | Tailwind 3.4 | 色板完全复刻电脑版（见下方"视觉规范"） |
| 路由 | react-router-dom v6 HashRouter | `/#/dashboard` 等，nginx 无需配 SPA fallback |
| 动画 | framer-motion | 页面转场、雷达绘制、步骤链、count-up、打字流等 |
| 图标 | lucide-react | 与电脑版 App 源码同款 |
| 数据 | 全部内联假数据 | `src/data/mock.ts`，mulberry32 确定性随机种子 |

---

## 视觉规范（严格对齐电脑版）

**主色 brand（科技蓝）**
```
brand-600: #1f62f0  ← 主按钮、Logo 底、Tab 激活线、选中态
brand-500: #3380fb  ← 渐变辅色
brand-50:  #eef6ff  ← 选中背景
```

**中性色 ink（灰阶）**
```
ink-50:  #f6f7f9  ← 页面背景
ink-100: #eceef2  ← 边框、骨架屏
ink-400: #8593a8  ← 次要文字
ink-900: #343a45  ← 标题主文字
```

**组件类**（在 `src/index.css` 里定义，对齐电脑版）
- `.card` = 白底 + `rounded-xl` + `border-ink-100` + `shadow-soft`
- `.btn-primary` = `bg-brand-600 text-white hover:bg-brand-700`
- `.btn-soft` = `bg-ink-100 text-ink-700`
- `.chip` = 小标签，`bg-ink-100 text-ink-600 rounded-md text-xs`

**小聘头部**：`bg-gradient-to-r from-brand-600 to-brand-500` 白字——这是电脑版 AISidebar 的特征渐变，务必保留。

---

## 文件结构详解

```
src/
├── main.tsx              # 入口：HashRouter 包裹 App
├── App.tsx               # 顶层路由 + 模式判断（DesktopShell / PhoneShell）
├── index.css             # Tailwind 指令 + 全局组件类 + 骨架屏动画

├── shell/                # 双模式外壳（与具体业务无关的"框架层"）
│   ├── ModeContext.tsx   # 核心：mode 状态、自动检测宽度、localStorage 记忆
│   ├── ModeToggle.tsx    # 右上角悬浮切换按钮
│   ├── DesktopShell.tsx  # 电脑三栏壳：顶栏 + FlowNav + 中工作区 + 右侧小聘
│   ├── PhoneShell.tsx    # 手机壳：顶栏 + 中内容区 + TabBar（大屏时加手机框）
│   ├── FlowNav.tsx       # 左导航（复刻电脑版 FlowNav，含 AI 技能中心/接入外部渠道）
│   ├── TabBar.tsx        # 手机底部 5 Tab（带 framer-motion 滑动指示器）
│   ├── CandidatePanel.tsx # 候选人面板 Context：电脑=右侧 400px 抽屉，手机=全屏底部 Sheet
│   └── PageTransition.tsx # 路由切换时 opacity+y 淡入动画

├── data/                 # 所有假数据（修改这里就能改演示内容）
│   ├── types.ts          # TypeScript 类型（Candidate/Job/EvidenceItem/CalendarEvent 等）
│   ├── mock.ts           # 5 岗位 + 30 候选人 + 日历 + 漏斗 + 来源 + 记忆 + 知识库
│   │                     # 用 mulberry32 确定性种子，每次刷新数据相同
│   ├── scripts.ts        # 演示脚本：小聘对话剧本、AI 采集步骤、汇报生成步骤、面试转写
│   └── constants.ts      # 导航项 NAV_ITEMS、手机 PHONE_TABS、阶段色 STATUS_META

├── ui/                   # 通用动效组件（可在所有屏中复用）
│   ├── kit.tsx           # Avatar、StatusTag、CountUp、ScoreBar、Radar、Funnel、
│   │                     # Donut、TypingText、AgentSteps、SectionTitle、Skeleton
│   ├── useStepRunner.ts  # Hook：驱动"pending→running→done"步骤链动画
│   ├── Toast.tsx         # Toast 提示（Context 模式，useToast() 全局调用）
│   ├── Icon.tsx          # lucide-react 图标名到组件的映射表（给导航配置用）
│   └── Page.tsx          # 页面容器 <Page> + <PageHeader>（统一内边距/滚动）

└── screens/              # 各模块的"内容组件"（双模式共用，外壳不同但内容相同）
    ├── Dashboard.tsx     # 今日工作台：早报卡、KPI count-up、一句话立项、今日面试、漏斗、优选候选人
    ├── Jobs.tsx          # 岗位列表（5 岗卡片 + 投递/达标进度条）
    ├── JobDetail.tsx     # 岗位详情：JD 详情 / 招聘海报 / 候选人列表（三 Tab）
    │                     # 含"AI 重写 JD"按钮 → TypingText 逐字输出新文案
    ├── TalentPool.tsx    # 人才库：AI 自然语言筛选 + 表格/看板/画廊三视图切换
    ├── CandidateDetail.tsx # 候选人详情面板（供 CandidatePanel 调用）
    │                     # BARS 雷达 + 证据链可展开 + 流程时间线 + 面试评价 + 通过/录用/拒绝
    ├── ChatPanel.tsx     # 小聘 AI 对话（电脑侧栏 + 手机全屏共用）
    │                     # 点指令 chip → 触发剧本 → 逐步 Agent 步骤 → TypingText 流式回复
    ├── Browser.tsx       # AI 浏览器操控采集 USP 动画（点击 → 逐步高亮卡片 → 入库打分）
    ├── Interview.tsx     # 面试/笔试：面试资料包 / 笔试考生版·答案版 / 录音评估三 Tab
    ├── Calendar.tsx      # 日历：横向周条 + 当日面试/待办事件列表
    ├── Report.tsx        # 汇报三件套：勾板块 → 生成动画 → PPT/Word/Excel 三卡片 → 弹层预览
    │                     # PPT 有 6 页可翻：封面/KPI/漏斗/Top候选人/记忆洞察/下一步
    ├── Knowledge.tsx     # 企业知识库：文档/题库/代码库 Tab + RAG 问答 TypingText 动画
    ├── Brain.tsx         # 记忆中枢：用人画像渐变卡 + 7 条偏好 ScoreBar 动画
    ├── Poster.tsx        # 招聘海报：选岗位 + 选主题 → 实时预览渐变海报
    ├── DataHub.tsx       # 数据中枢：候选人多维表（表格/看板/画廊三视图，点行开候选人面板）
    ├── Settings.tsx      # 设置：大模型配置 / 企业信息 / 自动回复开关
    └── More.tsx          # 手机端「更多」页：网格展示其余所有模块入口
```

---

## 双模式工作原理

```
App.tsx
  └── ModeProvider (ModeContext)
        ├── ModeToggle (右上角悬浮按钮)
        └── Shell
              ├── mode === 'desktop'
              │     └── DesktopShell
              │           ├── FlowNav (左导航)
              │           ├── <main> → AppRoutes (各屏内容)
              │           └── ChatPanel (右侧小聘侧栏)
              └── mode === 'phone'
                    └── PhoneShell
                          ├── TopBar
                          ├── <main> → AppRoutes (各屏内容)
                          └── TabBar (底部)
```

- **内容组件与模式完全解耦**：`Dashboard.tsx` 等所有屏的组件代码对"当前是电脑模式还是手机模式"完全不知情，由外壳决定布局。
- **候选人面板例外**：`CandidatePanel.tsx` 通过 `useMode()` 感知模式，电脑端渲染成右侧 400px 抽屉，手机端渲染成全屏底部 Sheet——但仍共用同一个内容组件 `CandidateDetailContent`。
- **手机端小聘**：`/chat` 路由在手机模式下全屏显示 `ChatPanel`，在电脑模式下 redirect 到 `/dashboard`（小聘已在右侧侧栏常驻）。

---

## 数据结构说明

### 核心实体（`src/data/types.ts`）

```typescript
Candidate          // 候选人：含 score/evidence/pipeline/evaluations/resume
Job                // 岗位：含 jdDuty/jdReq/mustHave/niceToHave/applied/qualified
EvidenceItem       // BARS 打分维度：dimension/score/level/anchor/reason/jdRef/negative
PipelineStep       // 流程步骤：stage/daysAgo/note
Evaluation         // 面试评价：round/interviewer/score/dims/highlight/concern/conclusion
CalendarEvent      // 日历事件：dayOffset(相对今天)/hour/minute/kind
MemoryPref         // 记忆偏好：text/strength/confidence/learnedFrom
KbDoc              // 知识库文档：title/type(doc|quiz|code)/meta/tag
```

### 假数据规模（`src/data/mock.ts`）

- 5 个岗位（新媒体运营 / Java 后端 / 前端 / 产品经理 / UI 设计师）
- 30 位候选人（每岗 6 人，含完整 BARS 证据、pipeline 时间线、面试评价）
- 日历：昨天 −3 天已完成面试 + 今天 4 场 + 未来 6 天面试 + 7 条待办
- 前两位候选人固定为高分（90+），保证 Demo 首屏好看
- 用 mulberry32 确定性随机，数据每次刷新相同（适合演示）

### 演示脚本（`src/data/scripts.ts`）

5 条小聘对话剧本（`CHAT_SCRIPTS`）、AI 采集分步骤（`COLLECT_STEPS`）、汇报生成步骤（`REPORT_STEPS`）、面试录音转写文本（`TRANSCRIPT_LINES`）、JD 重写目标文本（`JD_REWRITE_RESULT`）。**修改这里就能改演示的话术和故事线**，不需要动组件代码。

---

## 如何继续改进

### 修改演示内容
- 改假数据人名/公司/技能 → 编辑 `src/data/mock.ts` 顶部的 `SURNAME`/`COMPANIES`/`CITIES` 等常量
- 改小聘回复话术 → 编辑 `src/data/scripts.ts` 里对应 `ChatScript.reply`
- 改岗位/JD → 编辑 `mock.ts` 里的 `TRACKS` 数组

### 增加新模块
1. 在 `src/screens/` 新建组件（`export default function Xxx(): JSX.Element`）
2. 在 `src/data/constants.ts` 的 `NAV_ITEMS` 里加导航项
3. 在 `src/App.tsx` 的 `<Route>` 列表里加路由
4. 如需手机端 Tab 入口，在 `constants.ts` 的 `PHONE_TABS` 里加；否则加到 `More.tsx` 的 `MORE_KEYS` 里

### 增强动画
- 所有动画使用 framer-motion，`useStepRunner` hook 驱动步骤链
- 页面进入动画在 `PageTransition.tsx` 统一配置
- 指标滚动用 `<CountUp>`，进度条用 `<ScoreBar>`，雷达用 `<Radar>`（均在 `src/ui/kit.tsx`）

### 重新部署
```bash
cd demo-web
npm run build
COPYFILE_DISABLE=1 tar --no-xattrs -czf /tmp/pinyi_demo.tgz -C dist .
cd ../../G_部署
./rput.exp /tmp/pinyi_demo.tgz /tmp/pinyi_demo.tgz
./rexec.exp "tar -xzf /tmp/pinyi_demo.tgz -C /var/www/pinyi/demo && find /var/www/pinyi/demo -name '._*' -delete; chown -R www-data:www-data /var/www/pinyi/demo && rm -f /tmp/pinyi_demo.tgz"
```

---

## 注意事项

1. **不要使用 AI 生成的假界面图**：项目规则（`00_README_给新AI必读.md` 第七条），产品图一律用 `02_素材库/真实截图/` 里的 real_*.png 或重新启动 App 截图。
2. **不提竞品**：智联主办，物料里不出现 BOSS 直聘等竞争对手名字（电脑版 `seed.ts` 里候选人来源写的是"智联"，demo 已遵守）。
3. **Brand 色不要改**：主色 `#1f62f0`（brand-600）是和电脑版视觉一致的关键，不能换。
4. **HashRouter 不要改 BrowserRouter**：服务器 nginx 没有对 `/demo/dashboard` 等二级路径单独配置 fallback，HashRouter 的 `/#/dashboard` 格式可以直接工作。
5. **Node 版本**：本机 nvm 在 v20.20.2，运行前需 `export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"`。
