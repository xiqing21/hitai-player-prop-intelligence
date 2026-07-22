# HitAI · 产品原型图片生成提示词 · 中文版

> 版本: v2.0 · 2026-07-22 · 品牌视觉全面升级
> 用途: 直接复制到 Midjourney / DALL-E / Stable Diffusion 生成产品原型截图
> 品牌方向: 石墨黑 + 暖琥珀金 + 极简无衬线 — 硅谷精英工具质感，非加密交易风格

---

## 品牌视觉升级说明

旧版（绿+深蓝）→ 新版（石墨+琥珀金）：

| 维度 | 旧版 v1.0 | 新版 v2.0 |
|------|-----------|-----------|
| 主背景 | 纯黑 #080c10 | 石墨黑 #0f1117，带极细微纹理 |
| 强调色 | 荧光绿 #00e6a0 | 暖琥珀金 #f0a020 + 钛白 #e8e6e1 |
| 卡片 | 半透明深蓝 | 微抬升石墨卡片，1px 暖灰边框 |
| 字体气质 | DM Sans，加密风 | Inter/Noto Sans SC，精英工具风 |
| 整体感受 | Bloomberg Terminal | Linear + Vercel + Raycast |
| 关键隐喻 | 交易终端 | AI 研究助手 |

**色彩体系:**

- 主背景: `#0f1117` 石墨黑（非纯黑，有微妙的暖底）
- 表面卡片: `#161820` 暖石墨
- 文字主色: `#e8e6e1` 钛白（非纯白，偏暖）
- 文字辅助: `#8b8a85` 暖灰
- **强调色**: `#f0a020` 暖琥珀金（关键数据、评分、CTA 按钮）
- 上涨/利好: `#f0a020` 琥珀金
- 下跌/风险: `#c04040` 暗砖红
- AI 品牌色: `#a078ff` 暖紫（仅用于 AI 标识、评分光环）
- 边框: `rgba(255,255,255,0.06)` 极细暖白边框

---

## 全局前缀（每张图生效）

所有 prompt 均以此开头。后续 Frame 不再重复列出。

```
Ultra-premium dark mode web application dashboard UI, graphite black background (#0f1117) with subtle warm undertone, warm amber gold accent (#f0a020), titanium white text (#e8e6e1), Inter font family, clean Swiss minimalist design, elevated card panels with 1px warm gray borders and micro-shadow, generous whitespace, rounded corners 10px, soft warm ambient glow, 8k resolution, product screenshot mockup, no human figures, no hands, no people, purely UI interface, elite Silicon Valley tool aesthetic like Linear app and Vercel dashboard, no crypto trading terminal vibes, sophisticated and restrained
```

---

## Frame 01 · 首页 Hero — AI 对话入口

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode web application dashboard UI, graphite black background (#0f1117) with subtle warm undertone, warm amber gold accent (#f0a020), titanium white text (#e8e6e1), Inter font family, clean Swiss minimalist design, elevated card panels with 1px warm gray borders and micro-shadow, generous whitespace, rounded corners 10px, soft warm ambient glow, 8k resolution, product screenshot mockup, no people, purely UI interface, elite Silicon Valley tool aesthetic, sophisticated and restrained --ar 16:9 --style raw

A sports AI intelligence platform hero screen. Top navigation: left side "HitAI" logo in warm amber-to-violet gradient text, center search bar "试试问 AI：今天 MLB 最有价值的总垒打推荐？" with violet send button. Right side: Simple / Pro toggle pill switch with amber active state. Three summary stat pills below nav: "今日精选 5 条" with amber number, "预计 +1.8u" with warm white, "30日胜率 73.2%" with muted warm gray. Main content: 5 vertically stacked AI recommendation cards, each with warm graphite surface, 1px warm gray border. First card (Top Pick) has subtle amber-violet gradient left border glow and "★1" badge. Each card shows: player name "Jordan Walker" in titanium white, team "STL" tag, bet type pill "Over 0.5 Hits" in monospace, odds "-220", large amber "95" AI Score number with warm glow, AI reasoning text "连击11场 · 近10场命中率100% · King对右打者打击率.320" in warm gray text with subtle violet left border. "低风险" badge in muted amber. Sports tab row at top with "MLB" highlighted in amber. The interface breathes with generous spacing, feels like a premium research tool not a trading terminal.
```

**DALL-E 简化版:**
```
A dark graphite-themed sports AI dashboard. "HitAI" logo in amber-violet gradient. AI chat input bar. Five recommendation cards with player names, warm amber confidence scores (95, 89, 83), bet types, odds, and short AI reasoning text. Three stat summary pills at top. Clean Swiss design, warm amber on graphite black, premium SaaS aesthetic, no green, no crypto vibes. 16:9.
```

---

## Frame 02 · Simple Mode — Top 5 推荐卡片展开详情

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode web application dashboard UI, graphite black background, warm amber gold accent, titanium white text, Inter font, clean Swiss minimalist, elevated card panels with 1px warm gray borders, generous whitespace, rounded corners, warm ambient glow, 8k resolution, product screenshot, no people, elite tool aesthetic --ar 4:3 --style raw

Close-up of an AI sports recommendation card detail view. Top header "今日精选推荐" with a violet "AI 实时" status indicator. Filter pills: "全部推荐" (active amber), "高价值", "规避" (muted brick red). Main expanded card with subtle amber-violet gradient border glow, "★1" rank badge. Card header: "Jordan Walker" large titanium white text, "STL · 右打 · RF · 第3棒 vs RHP Michael King (SD)" subtitles in warm gray. Prop tag "Over 0.5 安打" in monospace warm gray, odds "-220", amber badge "+12% 优于市场". Right side: large "95" in glowing warm amber with "AI 综合评分" label beneath. Below: AI 分析理由 panel with violet left border containing structured Chinese text about 11-game hitting streak and matchup analysis. "高置信度" risk badge in muted amber. Two CTA buttons: "查看分析依据" in outline, "一键复制到博彩平台" filled amber. Expanded detail section shows a clean data table: "命中率分解" with columns L5/L10/L20/H2H/DvP showing percentages, "预测安打 0.92", "AI 优势分 0.65 (A+)". 30日回测: 8 green success dots and 2 red fail dots labeled "8胜2负". Everything in Chinese, no English UI text.
```

---

## Frame 03 · SignalBoard Pro 模式 — 专业数据表格

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode data table UI, graphite black background, warm amber gold accent, titanium white text, Inter and monospace font, clean Swiss minimalist, elevated table with subtle borders, generous spacing, rounded corners, 8k resolution, product screenshot, no people, wide layout --ar 16:9 --style raw

A professional sports AI signal data table. Top: sport tabs "MLB" highlighted in warm amber, "NBA", "NFL", "NHL", "WNBA", "足球" in muted warm gray. Below: prop type filter pills "全部" (amber active), "安打", "三振", "本垒打", "总垒打", "得分", "打点", "保送", "盗垒", "梦幻积分". Dropdowns for "比赛场次" and "赔率范围". Time window pills: "2025赛季", "对阵历史", "投打对决", "近5场", "近10场" (amber active), "近20场". View toggle: "命中率表格" | "趋势图表". Main data table with columns: 球员, 盘口线, 赔率, AI评分, 2026赛季, 对阵, DvP, 近5, 近10, 近20, 预测值, 差值, 优势分, 命中率%. Five rows: Jordan Walker (95 A+ amber badge), Tommy Edman (89 A warm badge), Chase DeLauter (83 B+ muted amber), Junior Caminero (78 A- warm badge), Ernie Clement (76 B+ muted amber). Hit rate cells colored warm amber (high) to muted gray (low). 6th row blurred with "升级解锁剩余 18 条信号" overlay in warm amber. Right sidebar: "AI 信号上下文" panel with 2x2 metric grid and Chinese natural language analysis. Sophisticated data-dense but breathable layout. All UI text in Chinese.
```

---

## Frame 04 · AI 上下文面板 — 右侧分析详情

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode side panel UI, graphite black background, warm amber gold accent, titanium white text, Inter font, clean Swiss minimalist, elevated panel with subtle border, generous whitespace, rounded corners, 8k resolution, product screenshot, no people, portrait --ar 3:4 --style raw

A detailed AI analysis side panel. Header: "AI 信号上下文" with violet "A+" live status badge. Player info: "Jordan Walker · STL · Over 0.5 安打". A 2x2 metric grid: "近10场命中率 100%" (amber number), "预测安打 0.92" (titanium white), "最优赔率 -220" (warm gray), "AI 评分 95" (violet number with subtle glow). Below: Chinese natural language analysis paragraphs — "聪明钱检测: 赔率从-180逆向移动至-220，64%公众资金押注Under方向，机构资金推动赔率上行。情境优势: Jordan Walker近10场面对右投9场有安打，King所在牛棚排名倒数15位。AI估值: 当前赔率隐含概率68.8%，AI模型预测命中概率75.0%，存在6.2%的价值优势。" Below: 30-day backtest bar showing 8 warm amber dots and 2 brick red dots, labeled "8胜 2负". Clean, information-dense but highly readable, like a premium equity research note. All text in Chinese.
```

---

## Frame 05 · 定价 / 订阅层级

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode pricing page UI, graphite black background, warm amber gold accent, titanium white text, Inter font, clean Swiss minimalist, elevated card panels, generous whitespace, rounded corners, 8k resolution, product screenshot, no people --ar 4:3 --style raw

A premium SaaS pricing page. Header "会员方案" with "限时开放" badge in warm amber. Four horizontal tier cards with ascending feature density. Card 1: "免费版 · ¥0/月" with "每日3条AI推荐(延迟) · 1项运动" in muted warm gray. Card 2: "基础版 · ¥99/月" with "每日15条AI推荐 · NBA+MLB · Discord社群". Card 3 highlighted with warm amber border and subtle amber glow: "专业版 · ¥199/月" with "无限推荐 · 全运动覆盖 · AI对话 · 套利信号" in warm amber text. Card 4: "精英版 · ¥499/月" with "API接入 · 自定义信号 · 资金模拟器 · 优先支持". Below pricing: "多端分发" section showing distribution channels — Discord机器人 (violet D icon), Telegram频道 (amber T icon), 每日早报7:00推送 (warm white M icon), REST API (violet A icon with special highlight). Premium SaaS pricing aesthetic, warm and refined.
```

---

## Frame 06 · Discord 机器人信号推送

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode Discord chat interface, graphite black background, warm amber gold accent, titanium white text, Inter font, elevated message cards with subtle borders, rounded corners, 8k resolution, product screenshot, no people, purely UI --ar 9:16 --style raw

A Discord bot channel for AI sports betting signals. Discord sidebar on left. Chat area shows messages from "HitAI 智能助手" with violet bot badge. Bot messages in elevated dark cards with warm amber left border. First message: "⚾ MLB 信号 · 上午 8:42" header. Embedded card showing "Jordan Walker (STL) · Over 0.5 安打 · -220 · AI评分: 95/100 · 置信度: A+". Below card: AI reasoning in Chinese "11场连续安打，近10场100%命中率，King对右打者打击率.320". Risk tag: "低风险" in muted amber. Action buttons: "查看详情" and "一键复制". Second message for Tommy Edman AI Score 89 with "高价值" badge. Third message for Junior Caminero AI Score 83 with "+18% 市场优势" badge. User messages show "/今日推荐 mlb" command. The chat feels like a premium financial research group, not a crypto signals channel. All text in Chinese.
```

---

## Frame 07 · Telegram 频道 + 移动端推送

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode Telegram mobile chat interface, graphite black background, warm amber gold accent, titanium white text, smartphone screen mockup, product screenshot style, no hands, purely UI, portrait --ar 9:19.5 --style raw

A Telegram channel on a phone screen: "HitAI 信号推送". Channel header with violet verified badge and "2,847 位订阅者". Pinned message: "今日 MLB 五大精选推荐". Bot messages in elevated dark cards with warm amber left border. Each card shows player name in titanium white, team tag, bet type, odds, warm amber AI Score badge. Card 1: "Jordan Walker STL · Over 0.5 安打 · -220 · 评分: 95". Card 2: "Tommy Edman LAD · Over 0.5 总垒打 · -164 · 评分: 89". Card 3: "Junior Caminero TB · Over 1.5 总垒打 · +120 · 评分: 83 · +18% 市场优势". Bottom: "订阅完整版解锁全部信号" amber CTA button and "网页版" link. Phone frame with iPhone notch and rounded corners visible. Premium channel aesthetic, warm graphite tones, no green anywhere.
```

---

## Frame 08 · 每日早报 — 7:00 推送

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode email newsletter mockup, graphite black email body background, warm amber gold accent headers, titanium white text, Inter font, elevated content cards, generous whitespace, rounded corners, product screenshot style, no people --ar 4:5 --style raw

A daily AI sports intelligence briefing email template. Header: "HitAI" in amber-violet gradient logo, "每日简报 · 2026年7月22日 星期三 · 上午7:00" in titanium white. Stats summary row: "昨日战绩: 4/5 (80%)" warm amber, "30日胜率: 73.2%" warm amber, "30日ROI: +18.7%" warm amber. Main section "今日 MLB 五大精选推荐" with 5 featured pick cards. Each card: rank number, player name + team, bet type, AI Score in warm amber circle, one-line AI reasoning in Chinese, risk level. Cards vertically stacked with subtle warm gray separators. Bottom: "您的订阅: 专业版 · ¥199/月" and footer links "浏览器查看" "管理订阅". Warm graphite backdrop with amber for key metrics, premium financial newsletter aesthetic.
```

---

## Frame 09 · Before vs After — 分屏对比

**Midjourney 完整 Prompt:**

```
Split screen comparison UI mockup, left half and right half showing two different sports betting workflows. Left side labeled "使用前 · 45 分钟" in brick red text, with muted red-tinted overlay: showing a cluttered desktop with three browser tabs — a dense Props.cash data table with 27 rows of green text, a DraftKings odds page with white-on-blue, and a Twitter feed. Cramped layout, scattered windows, overwhelming data. Right side labeled "使用后 · 2 分钟" in warm amber text, with warm amber-tinted overlay: showing a clean single-window HitAI dashboard with graphite black background, 5 elevated recommendation cards each with AI Score in warm amber, Chinese reasoning text, and "一键复制" button. Open spacious layout. Center divider shows clock icon with "45分钟 → 2分钟" label. Below left: "5投3靠数据 2投凭直觉" in brick red. Below right: "5投全AI支撑 咖啡还是热的" in warm amber. Modern infographic comparison design, premium product marketing mockup. All Chinese text --ar 16:9 --style raw
```

---

## Frame 10 · 四层引擎产品架构

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode technology architecture infographic, graphite black background, warm amber gold and violet accent, four horizontal layers stacked vertically with connecting upward arrows, Inter and monospace font, clean Swiss minimalist, 8k resolution, product diagram --ar 16:9 --style raw

A four-layer AI platform technology stack infographic. Layer 1 (bottom): "SportsDataIO · 原始数据层" with icons for real-time APIs, player stats, odds feeds, 12+ sports, labeled "面粉". Connected by upward arrow to Layer 2: "信号引擎 · 命中率计算" with grid of H2H/DvP/L5/L10/L20 metrics, PROJ/DIFF/EDGE calculations, labeled "面包房". Connected to Layer 3 (highlighted with warm amber + violet dual glow border): "AI 评分引擎 · 0-100 综合评分" showing the formula (命中率×40 + 优势分×25 + 置信度×15 + 聪明钱×10 + 市场×10), natural language generation icon, risk assessment icon, labeled "私厨". Connected to Layer 4 (top): "多渠道分发" showing Web Dashboard, Discord, Telegram, Email, REST API icons radiating outward. Each layer is a distinct horizontal band, the third layer illuminated with warm amber-violet gradient border. Data flow arrows from bottom to top. Clean enterprise architecture aesthetic, premium and warm.
```

---

## Frame 11 · 移动端 App 概念

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode mobile sports AI app UI on smartphone screen, graphite black background, warm amber gold accent, titanium white text, Inter font, elevated rounded cards, generous spacing, product screenshot, no hands, portrait --ar 9:19.5 --style raw

An AI sports intelligence app on iPhone. Top: "HitAI" amber-violet gradient logo, date "7月22日", Simple/Pro toggle pill with warm amber active. Stat row: "今日5条精选 · 昨日4/5 · 30日ROI +18.7%" compact format. Main scrollable content: vertically stacked AI recommendation cards, each showing: rank badge (1-5), player headshot placeholder (warm graphite circle), player name in titanium white, team abbreviation tag, bet type pill in monospace, odds, large warm amber AI Score number, short Chinese reasoning text. First card has warm amber-violet gradient glow border (Top Pick). Card 2-5 have subtle warm gray borders. Bottom navigation bar with 4 icons: 首页 (active amber), 信号 (table icon), AI对话 (chat bubble), 我的 (person icon). Touch-friendly card sizes, clean spacing, minimal chrome. Premium fintech app aesthetic, no green, no crypto vibes.
```

---

## Frame 12 · 社区跟单 + 排行榜

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode community leaderboard UI, graphite black background, warm amber gold accent for rankings, violet for AI indicators, titanium white text, Inter font, elevated cards, generous whitespace, rounded corners, 8k resolution, product screenshot, no people --ar 16:9 --style raw

A sports AI community copytrading leaderboard. Top section "30日收益排行榜" with tabs: "收益率", "胜率", "跟单人数". Three top trader columns in elevated cards. Column 1: "🥇 量化老王" with "ROI: +34.2%", "胜率: 76%", "跟单人数: 1,247", "5条活跃信号" in warm amber-gold toned card. Column 2: "🥈 数据猎人" with "ROI: +28.7%", "胜率: 72%", "跟单人数: 890", silver-warm gray toned. Column 3: "🥉 价值捕手" with "ROI: +22.1%", "胜率: 68%", "跟单人数: 654", warm bronze toned. Below: "当前热门信号" section showing 4 active signals with "跟单" amber CTA buttons, showing trader name, pick details, AI Score in violet. Right side: "我的战绩" personal stats panel with performance chart. Warm, community-driven design with subtle social proof elements. All Chinese UI text.
```

---

## Frame 13 · 数据管线技术架构

**Midjourney 完整 Prompt:**

```
Ultra-premium dark mode data pipeline architecture diagram, graphite black background, warm amber gold and violet accent, technical flowchart style, Inter and monospace font, clean Swiss minimalist, 8k resolution, technical diagram --ar 16:9 --style raw

A technical data pipeline architecture diagram. Left: "SportsDataIO API" box with streaming data icon in warm amber. Arrow flowing to "PostgreSQL + TimescaleDB" database icon showing tables: 联赛, 球队, 球员, 比赛, 球员数据, 投注事件, 信号, 信号回测. Arrow to "信号引擎 (Node.js/Python)" processing box showing hit rate calculations, edge computation, projection formulas. Arrow to "AI 引擎 (OpenAI/Claude API)" box highlighted in violet with warm amber accent, showing score calculation, Chinese reasoning generation, risk assessment. Arrow to "Redis 缓存" for real-time delivery. Branching to four distribution endpoints: "Web 控制台 (React/Next.js)", "Discord 机器人 (Discord.js)", "Telegram 机器人 (Telegraf)", "REST API". "Stripe 支付" icon connected to Web. "Vercel / Railway / Supabase" deployment icons at bottom. Clean enterprise architecture diagram with clear data flow arrows. All labels in Chinese.
```

---

## 使用说明

### Midjourney 使用方式

1. 复制完整 prompt，粘贴到 Midjourney
2. **关键参数**: `--style raw --ar 16:9`（raw 降低 MJ 艺术化倾向）
3. 追加 `--stylize 150` 让画面更贴近 UI 而非艺术画
4. 确保负向条件生效: 所有 prompt 已内置 `no people, no hands`

### DALL-E 使用方式

1. 使用每帧附带的简化版 prompt（DALL-E 对超长 prompt 处理不佳）
2. DALL-E 的 UI 截图还原度低于 Midjourney，但生成速度更快

### Stable Diffusion 使用方式

1. 推荐 SDXL 或 SD3 模型
2. 统一负向 prompt: `text, watermark, people, hands, face, blurry, distorted, low quality, photograph, realistic photo, 3d render, green neon, crypto, trading terminal`
3. 采样步数建议 30+，CFG scale 7-9

### 比例速查

| 帧 | 内容 | 比例 | 关键词 |
|----|------|------|--------|
| 01 | 首页 Hero | 16:9 | 搜索框、推荐卡片、AI对话 |
| 02 | Top 5 展开详情 | 4:3 | 卡片特写、数据表格、理由面板 |
| 03 | SignalBoard 数据表 | 16:9 | 专业表格、筛选器、侧边栏 |
| 04 | AI 上下文面板 | 3:4 | 指标网格、中文分析、回测 |
| 05 | 定价页 | 4:3 | 四层卡片、分发渠道 |
| 06 | Discord 机器人 | 9:16 | 聊天界面、嵌入卡片 |
| 07 | Telegram 移动端 | 9:19.5 | 手机截图、频道消息 |
| 08 | 每日早报 | 4:5 | 邮件模板、精选推荐 |
| 09 | Before/After 对比 | 16:9 | 分屏、45分钟vs2分钟 |
| 10 | 四层引擎架构 | 16:9 | 技术栈、数据流 |
| 11 | 移动端 App | 9:19.5 | iPhone 截图、底部导航 |
| 12 | 社区排行榜 | 16:9 | 三列排名、跟单信号 |
| 13 | 数据管线架构 | 16:9 | 技术流程图、端点分发 |

### 生成后处理建议

- Figma 叠加真实中文文本，覆盖 AI 生成的伪文字
- 统一裁剪边缘，所有截图保持一致的 padding
- 在 PPT/Keynote 中按帧序排列即成分镜故事板
- 每帧可单独作为产品官网的 feature section 配图
