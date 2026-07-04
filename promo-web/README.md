# 聘易 HireEasy · 宣传网页（B 交付物）

> 路径：`03_交付物/B_宣传网页/promo-web/`
> 技术栈：React 19 + Vite 8 + TypeScript + Tailwind CSS 3
> 上次重做：2026-07-05

---

## 一、这是什么

这是「聘易 HireEasy」参赛作品的**宣传首页**，用于评委扫码后的第一落点。

- 对外访问地址：**http://182.92.209.253**（阿里云 ECS，部署见 `../G_部署/`）
- 本地开发：`npm run dev`（需 Node v20，端口默认 5173）
- 构建产物：`npm run build` → `dist/`

路由分两条：
| 路径 | 内容 |
|------|------|
| `/`（HashRouter `#/`） | 宣传首页 Landing — **本次重做的核心** |
| `/demo/*`（`#/demo/*`） | 可点击 Demo 体验（9 个界面，已有雏形，未动） |

---

## 二、宣传首页结构（Landing.tsx）

`src/landing/Landing.tsx` 是主文件，**2026-07-05 整个重写**（旧版已废弃），共 15 个章节，自上而下：

| # | 章节 | 要点 |
|---|------|------|
| 1 | sticky 顶栏 | 玻璃拟态，滚动时加阴影收缩 |
| 2 | Hero | aurora 渐变背景 + 打字机轮播 Pitch + 三标签徽章 + 浏览器边框内嵌工作台截图（浮动 + 鼠标视差） |
| 3 | **四大入口** | Demo 体验 / 技术报告 / 创意方案 / 说明文档，目前均为**占位态（即将上线）** |
| 4 | 数据条 | count-up 动画数字（10+ 模块 / 6 类 Agent / 6 维打分 / 31 次决策） |
| 5 | 痛点 → 解法 | 3 张卡，每张下方标注聘易的解法 |
| 6 | 一句话招人 · 多 Agent | 对话气泡 + Planner→Executor→Specialist 时序链逐条浮现 |
| 7 | **招聘全流程闭环（交互）** | 8 节点流水线，滚入视口自动播放，可手动点击节点，联动切换真实截图 + 进度条 |
| 8 | 五大差异化 | 交替左右布局 + SVG 雷达图生长 / 招聘漏斗生长 / 记忆权重自校准动画 |
| 9 | 十大功能模块墙 | 5 列网格，点击可 lightbox 放大 |
| 10 | 多维表数据中枢 | 三 Tab 切换（Hub / 看板 / 简历墙） |
| 11 | 多 Agent 架构 | Planner → Executor → 6 Specialist 节点图 |
| 12 | 开放生态 | AI 技能中心 + 外接微信/飞书/邮箱/渠道 |
| 13 | 截图画廊 | 双行无限横向 marquee，点击 lightbox 全屏 |
| 14 | 结尾 CTA | 体验二维码 + 地址 http://182.92.209.253 |
| 15 | Footer | 作者信息（逐字照抄，见下方） |

---

## 三、四大入口的替换方法（关键）

Landing 顶部有一个配置数组 `ENTRIES`（`src/landing/Landing.tsx` 第 12–17 行左右）：

```ts
const ENTRIES = [
  { key: 'demo',  href: '#', ready: false, ... },  // ← 把 href 填上、ready 改 true 即上线
  { key: 'tech',  href: '#', ready: false, ... },
  { key: 'idea',  href: '#', ready: false, ... },
  { key: 'doc',   href: '#', ready: false, ... },
]
```

- `ready: false` → 渲染「即将上线」徽章 + 禁用点击
- `ready: true`  → 正常链接，可跳转
- Demo 入口建议填 `http://182.92.209.253/demo` 或内部路由 `/demo`
- PDF 类入口建议先把文件上传到服务器或放 `dist/downloads/` 再填路径

---

## 四、素材说明

| 目录 | 内容 |
|------|------|
| `public/img/shots/` | **38 张真机截图**（从 `02_素材库/_assets_png/` 拷入，sips 压缩至 1400px 宽，约 400KB/张） |
| `public/img/qr.png` | 体验二维码（扫码直达 http://182.92.209.253） |
| `public/img/hero-*.png` | 旧版 hero 图（已不再使用，可保留备用） |

> 截图命名规则见 `02_素材库/截图_全量/00_截图索引.md`。

---

## 五、动画与样式说明

- **tailwind.config.js**：补充了 `aurora / marquee / marqueeRev / shimmer / flowDash / blink / glow / spinSlow` 等关键帧
- **src/index.css**：补充了滚动浮现工具类（`[data-reveal]`、`.rv-d1~5`）、`text-gradient`、`marquee-track:hover` 暂停、`prefers-reduced-motion` 全面降级
- 组件内 `<style>` 块：雷达图 `radar-poly` 生长、漏斗 `fbar` scaleX 展开（依赖 `[data-reveal].in` 触发）

---

## 六、构建与部署

```bash
# 安装（Node v20）
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
npm install

# 本地开发
npm run dev

# 生产构建 → dist/
npm run build
# 产物大小：JS ~312KB gzip 97KB，CSS ~30KB gzip 6.5KB

# 本地预览构建产物
npm run preview
```

部署：把 `dist/` 上传到阿里云 ECS，nginx 配置见 `../G_部署/pinyi.nginx.conf`。

---

## 七、品牌信息（Footer 逐字照抄，不要改）

| 字段 | 值 |
|------|----|
| 参赛者 | 戴尚好 |
| 学校 | 中国科学技术大学 |
| GitHub | github.com/bcefghj/hire-easy |
| 邮箱 | bcefghj@163.com |
| 微信 | bcefghj |
| 小红书 | bcefghj |
| 体验地址 | http://182.92.209.253 |

---

## 八、未完成 / 后续任务

| 项目 | 说明 |
|------|------|
| Demo 路由 `/demo/*` | 9 个界面的骨架已在，但内容较简单，见 `src/demo/`，对应 C 交付物 |
| 四大入口激活 | 等 D/E 交付物 PDF 产出后填入 `ENTRIES[].href` 并置 `ready:true` |
| 部署上线 | `npm run build` 后用 `../G_部署/rput.exp` 脚本上传到阿里云 |
