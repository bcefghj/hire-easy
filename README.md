# 聘易 HireEasy

> 把"会自己招聘的 AI"装进浏览器：一句话下达目标，AI 招聘官「小聘」自动搜人、打分、办公、跟进，越用越懂你。

**智联招聘 AI 创新大赛 · 总决赛作品** ｜ 作者：戴尚好（中国科学技术大学）

- 在线体验（宣传网页）：http://182.92.209.253
- Demo 体验（可点来点去）：http://182.92.209.253/demo/

---

## 这是什么

聘易 HireEasy 是一款面向中小企业老板 / HR 的 **AI-Native 桌面招聘工作台**。区别于传统 ATS，它的核心差异化是：

1. **AI 操控浏览器一切** —— 对话即可驱动内嵌浏览器搜人、抓简历、回消息
2. **越用越懂你** —— 结构化记忆中枢 + 数据飞轮，按录用结果自动校准打分权重
3. **内化自研办公三件套** —— Word / PPT / 多维表格页面内即时生成
4. **多维可解释打分** —— 基于 BARS（行为锚定评分量表），每个分数都有证据
5. **主动陪伴** —— 每日早报、到期提醒、待回复汇总，AI 主动推进

多 Agent 架构：**Planner**（拆任务）→ **Executor**（并发/串行调度）→ **6 类 Specialist**（Sourcing / JD / Screening / Office / Scheduling / Knowledge）。

技术栈：Electron + Vite + React + TypeScript + 本地 SQLite + MiniMax API。

---

## 仓库结构

```
hire-easy/
├── promo-web/          宣传网页（React + Vite + Tailwind），部署在 http://182.92.209.253
├── demo-web/           可点击体验 Demo（双模式：电脑版 / 手机版），部署在 /demo/
└── deliverables/       对外交付物
    ├── 产品技术报告.pdf
    ├── 创意方案.pdf
    ├── 作品说明书_30页.pdf
    ├── 决赛路演PPT.pdf
    ├── 宣传片_16x9.mp4
    └── screenshots/    真实产品界面截图（39 张）
```

---

## 快速开始

两个站点都是纯静态 SPA，Node 20：

```bash
# 宣传网页
cd promo-web
npm install
npm run dev        # 本地开发
npm run build      # 产出 dist/

# 体验 Demo
cd ../demo-web
npm install
npm run dev
npm run build
```

部署：`npm run build` 后把 `dist/` 上传到服务器静态目录（nginx `root /var/www/pinyi`，Demo 在 `/var/www/pinyi/demo/`）。

---

## 宣传网页四大入口

宣传网页（`promo-web`）首屏下方提供四个入口，均已接线上资源：

| 入口 | 指向 |
|------|------|
| Demo 网页体验 | http://182.92.209.253/demo/ |
| 产品技术报告 | `deliverables/产品技术报告.pdf` |
| 创意方案 | `deliverables/创意方案.pdf` |
| 说明文档 | `deliverables/作品说明书_30页.pdf` |

首屏还内嵌了完整**宣传片**（`deliverables/宣传片_16x9.mp4`）。

---

## 招聘全流程闭环

企业知识库 → 岗位 JD → 多渠道搜人 → 简历入库 → 多维打分 → 面试笔试 → Offer 入职 → 进展汇报
（结果回流记忆，越用越进化）

---

## 联系方式

| | |
|------|------|
| 参赛者 | 戴尚好 |
| 学校 | 中国科学技术大学 |
| 邮箱 | bcefghj@163.com |
| 微信 | bcefghj |
| 小红书 | bcefghj |

© 2026 聘易 HireEasy · Built by 戴尚好
