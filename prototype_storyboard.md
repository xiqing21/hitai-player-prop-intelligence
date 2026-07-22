# HitAI · 产品原型分镜脚本 v4.0

> 更新: 2026-07-22 · 品牌升级: HitAI = AI-Powered Player Prop Intelligence
> 新增: Mike's Story 场景驱动叙事 + 完整前后对比 + 产品功能矩阵
> 前一版: Signal-First 私域分发 → 升级为 AI-First 决策引擎

---

## 00 · Mike's Story — 场景驱动的产品故事

### 核心叙事线

一个叫 Mike 的体育博彩者，每天早上花 45 分钟在 Props.cash、DraftKings、Twitter 之间切换筛选球员道具。直到有一天他发现 HitAI，同样的决策只需要 2 分钟。咖啡再也不凉了。

详细故事 HTML 见 `hitai_story.html`，本章节概述关键场景：

| 章节 | 场景 | 核心信息 |
|------|------|----------|
| Ch.1 早上7:23 | Mike 的日常：3个标签页、27行数据、45分钟 | 数据过载 + 工具割裂的痛点 |
| Ch.2 不是一个人 | 1.87亿博彩者、3000万道具投注者 | 四大通病：过载/时间/认知/割裂 |
| Ch.3 另一台电脑 | 工程师团队构建 HitAI | SportsDataIO 面粉 → Signal Engine → AI 评分引擎 |
| Ch.4 Before/After | 45分钟 vs 2分钟对比 | 5/5 AI背书 vs 2/5凭直觉 |
| Ch.5 幕后四层 | 面粉 → 信号引擎 → AI评分 → 多端分发 | 每层解决什么问题 |
| Ch.6 5秒决策 | 傻瓜模式 vs 进阶模式 | 双模式覆盖所有人 |
| Ch.7 完整愿景 | 社区跟单/资金模拟器/自然语言交互/早报 | 不止工具，是决策生态 |

### 差异化一句话

**Props.cash = 数据放大镜（让你自己找） → HitAI = AI 推荐师（直接告诉你）**

---

## 01 · Hero — 首页 / 傻瓜模式

**用户意图:** "打开 App，5 秒内知道今天该投什么"

**UI 元素:**
- 顶部品牌栏: HITAI logo + 日期 + Simple/Pro 切换按钮
- AI 对话栏: "Ask AI: high value Total Bases today?" 输入框
- 统计概览行: 今日预期 + 昨日战绩 + 30天胜率/ROI
- **Top 5 推荐大卡片**（核心）:
  - 每条: 排名(★1-5) + 球员名 + 球队 + 道具类型 + AI Score(0-100) + 自然语言理由
  - 价值标签: "+12% vs Market"
  - 风险标签: Low/Medium/High
  - "Why This Pick?" 展开详情按钮
  - "Copy to Sportsbook" 一键复制按钮
- 底部会员层级展示: Free → Basic $14.99 → Pro $29.99 → Elite $79.99

**设计原则:**
- 绿色 = 推荐, 红色 = 避开, 黄色 = 中性
- 所有专业数据默认收起，点"查看详细"才展开
- 傻瓜模式不需要用户懂 H2H/DvP/EDGE 等术语

---

## 02 · SignalBoard — 进阶模式

**用户意图:** "我要看完整的分析数据，自己做判断"

**UI 元素:**
- 运动 Tab: NBA / MLB / NFL / NHL / 足球 / MMA / 网球 等
- Prop Pills: Points / Rebounds / Assists / 3PM / Hits / Total Bases / HR / RBI
- **SignalBoard 数据表**（核心，对标 Props.cash）:
  - 列: Player | Team | Prop | Line | Odds | L5 | L10 | L20 | H2H | DvP | PROJ | DIFF | EDGE | **AI Score** | Confidence
  - AI Score 列: 显示 A+/A/B+/B/C 等级 + 0-100 分数
  - 每行可点击展开 AI 理由详情
- 筛选器: 按 EDGE 排序 / 按 AI Score 排序 / 按置信度排序
- 搜索: 输入球员名快速定位

**设计原则:**
- 完整对标 Props.cash 的数据表，但增加 AI Score 列作为差异化
- 保留所有专业术语，面向深度用户
- 支持多运动、多 Prop 类型同时筛选

---

## 03 · Context Panel — 侧边栏分析

**用户意图:** "选中一个信号后，深入了解为什么推荐"

**AI Signal Context 面板内容:**
- 球员画像: 名字 + 球队 + 位置 + 照片占位
- 当前盘口: Over/Under + Line + Best Odds + 最佳博彩公司
- Sharp Money 检测: 聪明钱流向指示器
- Situational Edge 细分:
  - L5 / L10 / L20 命中率趋势
  - H2H 对战历史
  - DvP 对手弱点分析
  - Home/Away 主客场对比
  - B2B 背靠背影响
- 30天历史回测条: 同类信号的过去表现
- AI 推荐理由: 完整自然语言解释
- 风险提示: "样本量较小 n=8, 建议小注" / "高置信度 · 样本充足"

---

## 04 · 分发渠道 — 多端触达

**分发矩阵:**

| 渠道 | 内容 | 定价层 | 用户意图 |
|------|------|--------|----------|
| Web Dashboard | 完整界面, 傻瓜+进阶双模式 | All | 桌面深度使用 |
| Discord Bot | 实时信号推送 + AI 理由 | Basic+ | 社区互动 + 即时通知 |
| Telegram Bot | 信号推送 + 订阅管理 | Basic+ | 移动端轻量触达 |
| 每日早报 7AM ET | Top 5 推荐 + 昨日战绩 | Free | 邮件/推送获客 |
| REST API | 原始信号数据接入 | Elite | 机构/专业用户 |

**社区功能 (Phase 3):**
- 跟单: 一键复制他人/专家的推荐
- 排行榜: 30天/90天/全历史公开战绩
- 投注记录: 记录跟了哪些推荐，自动算盈亏

---

## 05 · 用户心智模型

### Before HitAI (Mike 的 45 分钟)

```
7:00 打开 Props.cash，27行数据，开始筛选
7:12 切换到 H2H 视图，对比 8 个球员
7:25 查 DraftKings 赔率，手工计算 EDGE
7:33 刷 Twitter 看伤病更新
7:40 回 Props.cash 重新筛选
7:43 犹豫: Jazz Chisholm 还是 Tommy Edman?
7:45 终于下注 5 个。3 个基于数据，2 个凭直觉。
```

### After HitAI (Mike 的 2 分钟)

```
7:00 打开 HitAI
7:01 首页 Top 5 推荐: AI Score 95 / 89 / 83 / 78 / 76
7:01 每条有自然语言理由 + 风险提示
7:02 点击 "Copy to Sportsbook" → 跳转下注
7:02 完成。5 个推荐全跟。
7:03 咖啡还是热的。
```

---

## 06 · 产品功能矩阵 (按优先级)

### Phase 1 · MVP (4-6 周)

| 优先级 | 功能 | 说明 |
|--------|------|------|
| P0 | NBA Player Props 数据管道 | SportsDataIO API 接入 |
| P0 | 基础命中率计算 | L10 / H2H / DvP / Season |
| P0 | PROJ / DIFF / EDGE 模型 | 对标 Props.cash |
| P0 | AI 评分引擎 v1 | 综合评分 + 自然语言理由生成 |
| P0 | 傻瓜模式 Web Dashboard | Top 5 卡片 |
| P1 | Discord Bot 信号推送 | 含 AI 理由 |
| P1 | Stripe 订阅集成 | 四层定价 |
| P1 | 战绩追踪页面 | 透明度建设 |

### Phase 2 · 扩展 (6-10 周)

| 优先级 | 功能 | 说明 |
|--------|------|------|
| P0 | MLB / NFL 扩展 | 全运动覆盖 |
| P0 | 进阶 SignalBoard 视图 | 完整表格 + Context Panel |
| P1 | Sharp Money / Public % | 聪明钱分析 |
| P1 | 自然语言搜索 + 语音 | "high value Total Bases?" |
| P1 | Polymarket 套利信号 | 跨市场套利 |
| P2 | 每日早报推送 7AM ET | 自动化获客 |
| P2 | Telegram Bot | 多端分发 |

### Phase 3 · 生态 (10-16 周)

| 优先级 | 功能 | 说明 |
|--------|------|------|
| P1 | 社区跟单 + 排行榜 | 社交裂变 |
| P1 | AI 个性化学习 | 用户偏好记忆 |
| P2 | 资金模拟器 | 最优分配规划 |
| P2 | API 接入 Elite 层 | 机构用户 |
| P2 | ML 模型替换 | 提升预测精度 |
| P3 | 移动端 App | iOS + Android |

---

## 07 · 竞品差异化 — HitAI vs Props.cash

| 维度 | Props.cash | HitAI |
|------|-----------|-------|
| 定位 | 数据可视化工具 | AI 决策引擎 |
| 核心能力 | 命中率表格 | AI 综合评分 0-100 + 自然语言理由 |
| 用户门槛 | 需要懂数据分析 | 5 秒决策，小白友好 |
| 推荐方式 | 自己筛选判断 | Top 5 直接推荐 |
| 下注流程 | 看数据 → 切平台 → 手动下注 | 一键 Copy to Sportsbook |
| 社区 | 无 | Discord/Telegram + 跟单 + 排行榜 |
| 个性化 | 无 | AI 记住偏好，定制推荐 |
| 分发 | Web + App | Web + Discord + Telegram + 早报 + API |
| 定价 | $19.99/月 | Free → $14.99 → $29.99 → $79.99 |
| 独特功能 | - | AI理由/对比价值/风险提示/资金模拟器/自然语言搜索 |

---

## 08 · AI 评分引擎 — 技术核心

### AI Score 计算公式

```
AI_Score =
  HitRate_Composite × 40   (L10×0.5 + Season×0.3 + H2H×0.2)
+ Edge_Value × 25          (min(edge/0.25, 1.0) × 25)
+ Confidence_Bonus × 15    (min(sample_size/50, 1.0) × 15)
+ Sharp_Signal × 10        (sharp_indicator × 10)
+ Market_Value × 10        (ai_value_advantage 归一化 × 10)
```

### AI 理由生成模板

```
"{player} 近 L10 命中率 {hr_l10}%, {hit_rate_context}。
 对手 {pitcher} 对 {handedness} 打者打击率 {opponent_ba}, {opponent_context}。
 {sharp_money_context} {value_context} {risk_context}"
```

### 风险等级判定

| 条件 | 等级 | 提示 |
|------|------|------|
| sample ≥ 50 AND L10 ≥ 80% | Low | "高置信度 · 样本充足" |
| sample ≥ 20 AND L10 ≥ 60% | Medium | "中等风险 · 建议标准注" |
| sample < 15 OR L10 < 50% | High | "样本量较小(n={n})，建议小注" |

---

## 09 · 数据架构 (核心表)

详见 `signal_model_schema.md` v2.0。

关键新增字段（AI 推荐引擎层）:
- `ai_score` INT 0-100 — AI 综合评分
- `ai_reasoning` TEXT — AI 自然语言推荐理由
- `ai_value_advantage` DECIMAL — 比市场赔率价值高 X%
- `ai_risk_level` VARCHAR — low/medium/high
- `ai_risk_note` TEXT — 风险提示文本
- `ai_rank` INT — 当日 Top 排名
- `ai_backtest_30d_wins / _total` — 30天回测

---

## 10 · 技术栈

| 层 | 技术 |
|----|------|
| 数据源 | SportsDataIO API (12+ 运动) |
| 数据库 | PostgreSQL + TimescaleDB |
| 后端 | Node.js / Python |
| AI/ML | OpenAI API / Claude API / 自研模型 |
| 前端 | React / Next.js |
| 分发 | Discord.js / Telegraf / REST API |
| 支付 | Stripe |
| 部署 | Vercel / Railway / Supabase |

---

## 11 · 文件索引

| 文件 | 说明 |
|------|------|
| `hitai_story.html` | Mike's Story 场景故事页面 |
| `hitai_image_prompts.md` | 图片生成提示词 英文版 v1.0（绿+深蓝配色） |
| `hitai_image_prompts_cn.md` | 图片生成提示词 中文版 v2.0（石墨+琥珀金） |
| `hitai_chatgpt_prompts.md` | 纯中文 ChatGPT 专用版 · 8张必须原型图 · 直接粘贴即用 |
| `prototype_storyboard.md` | 本文档 — 分镜脚本 v5.0 |
| `prototype_signal_dashboard.html` | Web Dashboard 交互原型 |
| `ppt_sports_data_model.html` | 13 页 PPT 演示文稿 |
| `signal_model_schema.md` | 数据库 Schema + AI 引擎设计 |
| `research_report_props_sportsdataio.md` | 技术调研报告 |
