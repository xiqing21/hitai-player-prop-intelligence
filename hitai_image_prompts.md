# HitAI · 产品原型图片生成提示词 · Image Prompt Storyboard

> 版本: v1.0 · 2026-07-22
> 用途: 直接复制到 Midjourney / DALL-E / Stable Diffusion 生成产品原型截图
> 全局风格: 极暗深色 Dashboard UI，绿色(#00e6a0)强调色，DM Sans 字体风格，圆角卡片

---

## 全局前缀（每张图生效）

所有 prompt 均以此开头，确保风格统一。后续 Frame 不再重复列出。

```
Dark theme sports analytics dashboard UI, luxury fintech aesthetic, deep navy-black background (#080c10), neon green accent (#00e6a0), semi-transparent card panels with subtle borders, modern sans-serif typography (DM Sans style), rounded corners 12px, data visualization, soft ambient glow, 8k resolution, product screenshot mockup, no human figures, no hands, no people, purely UI interface, clean minimalist layout, web application
```

---

## Frame 01 · Hero Screen — 首页 + AI 对话

**Midjourney 完整 Prompt:**

```
Dark theme sports analytics dashboard UI, luxury fintech aesthetic, deep navy-black background (#080c10), neon green accent (#00e6a0), semi-transparent card panels with subtle borders, modern sans-serif typography, rounded corners, soft ambient glow, 8k resolution, product screenshot mockup, no people, purely UI interface, clean minimalist layout --ar 16:9 --style raw

A sports betting AI platform hero screen. Top navigation bar with "HitAI" logo in gradient green-to-blue text, "AI-Powered Player Prop Intelligence" subtitle, Simple/Pro mode toggle pill buttons. Below: a large AI chat bar with placeholder text "Ask AI: high value Total Bases today?" and a green send arrow button. Three stat cards in a row below: "5 Picks · Today's Volume" in green, "+1.8u · Projected EV" in blue, "82% · Est. Win Rate" in amber. Main content area shows 5 vertically stacked recommendation cards with dark backgrounds, each showing: player name (Jordan Walker), team (STL), bet type (Over 0.5 Hits), odds (-220), a large "95" AI Score number in glowing green, and a short AI reasoning text in a subtle green left-border box. The first card has a subtle green glow border and a "★1" badge. Sports tabs row at top with "MLB" highlighted in green. The entire interface feels like a Bloomberg terminal redesigned for sports betting.
```

**DALL-E 简化版:**
```
A dark-themed web application dashboard for sports betting AI recommendations. Top bar with "HitAI" logo. Five stacked cards showing AI-powered betting picks with player names, green confidence scores (95, 89, 83, 78, 76), bet types, and odds. Chat input at top. Three stat summary cards. Clean fintech UI, neon green on deep navy. 16:9, product screenshot style.
```

---

## Frame 02 · Simple Mode — Top 5 AI 推荐卡片（含展开详情）

**Midjourney 完整 Prompt:**

```
Dark theme sports analytics dashboard UI, deep navy-black background, neon green accent, semi-transparent card panels with subtle borders, modern sans-serif typography, rounded corners, soft ambient glow, 8k resolution, product screenshot mockup, no people, purely UI interface, clean minimalist --ar 4:3 --style raw

Close-up of a sports betting AI recommendation card system. Top section title "TODAY'S TOP PICKS" with a green "AI LIVE" pulsing badge. Filter pills: "All Picks" (active green), "High Value", "Avoid" (red). Main card with green glowing border, "★1" badge at top-right: displays "Jordan Walker" in large bold text, "STL · RHH · RF · Batting 3rd vs RHP Michael King (SD)" below, a prop tag "Over 0.5 Hits" in monospace font, odds "-220", a green badge "+12% vs Market". Right side shows a large "95" number in glowing green with "AI Score" label. Below: an AI reasoning box with green left border containing text about 11-game hitting streak and 100% L10 hit rate. "High Confidence" risk badge in amber. Two buttons at bottom: "Why This Pick?" and "Copy to Sportsbook" in green. The card is expanded showing detailed breakdown: Hit Rate Breakdown table with L5/L10/L20/H2H/DvP percentages, projected hits 0.92, AI Edge Score 0.65 (A+), and 30-day backtest 8W/2L dots. All data is numeric and cleanly formatted.
```

---

## Frame 03 · SignalBoard Pro 模式 — 数据表格

**Midjourney 完整 Prompt:**

```
Dark theme sports analytics data table UI, deep navy-black background, neon green accent, semi-transparent card panels with subtle borders, modern sans-serif monospace typography, rounded corners, 8k resolution, product screenshot mockup, no people, purely UI interface, wide layout --ar 16:9 --style raw

A professional sports betting signal data table. Top has sport tabs: "MLB" highlighted in green, "NBA", "NFL", "NHL", "WNBA", "Soccer" inactive. Below a filter bar with prop type pills: ALL (green active), HITS, K, HR, TB, H+R+R, RUNS, RBI, BB, SB, FANTASY. Dropdowns for Games and Odds. Time window pills: 2025, H2H, DvP, L5, L10 (active green), L20. View toggle: HIT RATES | CHARTS. Main table with columns: Player, Line, Odds, AI, 2026, H2H, DvP, L5, L10, L20, Proj, Diff, Edge, HH%. Five visible rows with player data: Jordan Walker (95 A+ green badge), Tommy Edman (89 A green badge), Chase DeLauter (83 B+ amber badge), Junior Caminero (78 A- green badge), Ernie Clement (76 B+ amber badge). Each row shows over/under direction, odds, hit rate percentages in green/amber/red colored cells, projected values, and edge scores. A 6th row is blurred with a "UPGRADE TO UNLOCK 18 MORE SIGNALS" overlay. Right sidebar shows an "AI Signal Context" panel with a 2x2 grid of key metrics and natural language analysis text. Dark Bloomberg-terminal aesthetic.
```

---

## Frame 04 · AI Context Panel — 右侧详情面板

**Midjourney 完整 Prompt:**

```
Dark theme sports analytics side panel UI, deep navy-black background, neon green accent, semi-transparent card with subtle border, modern sans-serif font, rounded corners, 8k resolution, product screenshot mockup, no people, purely UI, portrait orientation --ar 3:4 --style raw

A detailed AI analysis side panel for sports betting. Header: "AI Signal Context" with a green "A+" live badge. Below shows "Jordan Walker STL · O 0.5 Hits" player info. A 2x2 grid of context boxes: "100% L10 Hit Rate" (green number), "0.92 Proj Hits" (blue number), "-220 Best Odds" (white), "95 AI Score" (purple number). Below: natural language analysis text in paragraph form describing sharp money detection (reverse line movement from -180 to -220, 64% public on Under), situational edge (hits 9 of last 10 vs RHP, bottom-15 bullpen), and AI value assessment (6.2% edge over market). A 30-day backtest bar showing 8 green dots and 2 red dots representing wins and losses, labeled "8W 2L". Very clean, information-dense but readable design, like a professional trading terminal analysis panel.
```

---

## Frame 05 · 定价 / 订阅层级

**Midjourney 完整 Prompt:**

```
Dark theme subscription pricing UI, deep navy-black background, neon green accent, semi-transparent cards with subtle borders, modern sans-serif typography, rounded corners, 8k resolution, product screenshot mockup, no people, purely UI --ar 4:3 --style raw

A sports AI platform pricing page. Panel header "Membership" with a "PRIVATE" badge. Four vertically stacked tier cards with increasing feature density. First card: "Free · $0/mo" with "3 AI picks/day (delayed) · 1 sport" in dim text. Second card: "Basic · $14.99/mo" with "15 AI picks/day · NBA+MLB · Discord". Third card highlighted with neon green border and subtle green glow background: "Pro · $29.99/mo" with "Unlimited · All sports · AI Chat · Arb signals" in green text. Fourth card: "Elite · $79.99/mo" with "API access · Custom signals · Bankroll simulator". Below the pricing: an "Access" panel showing distribution channels: Discord Bot (green D icon), Telegram Channel (green T icon), Daily Briefing 7AM ET (green M icon), REST API (blue A icon with special highlight). Clean fintech SaaS pricing page aesthetic.
```

---

## Frame 06 · Discord Bot 信号推送

**Midjourney 完整 Prompt:**

```
Dark theme Discord chat interface UI, deep navy-black background, semi-transparent message bubbles, neon green accent for bot messages, modern sans-serif typography, 8k resolution, product screenshot mockup, no people, purely UI interface --ar 9:16 --style raw

A Discord bot channel showing real-time sports betting AI signals. Discord sidebar with server list on left. Main chat area shows messages from "HitAI Bot" with a green bot badge. Bot messages in dark embedded cards with green left border. First message: "MLB Signal | 8:42 AM" header. Embedded card showing "Jordan Walker (STL) · Over 0.5 Hits · -220 · AI Score: 95/100 · Confidence: A+". Below the card: AI reasoning text "11-game hitting streak, L10 100% hit rate, King allows .320 to RHH". Risk tag: "LOW RISK". Action buttons: "View Detail" and "Copy to Sportsbook". Second message similar for Tommy Edman with AI Score 89. Third message for Junior Caminero with AI Score 83 and "+18% vs Market" value badge. User messages in between asking "/signal mlb today" and receiving bot response. The chat feels like a premium crypto trading signals group but for sports betting.
```

---

## Frame 07 · Telegram Bot + 移动端推送

**Midjourney 完整 Prompt:**

```
Dark theme Telegram mobile chat interface, deep navy-black background, green accent, smartphone screen mockup, product screenshot style, no hands, purely UI, portrait orientation --ar 9:19.5 --style raw

A Telegram channel on a phone screen showing "HitAI Signals" channel. Top shows channel name with green verified badge and subscriber count "2,847 subscribers". Pinned message: "Today's Top 5 MLB Props". Below: bot messages with embedded rich cards. Each card displays player name in bold, team, bet type, odds, and a green AI Score badge. First card: "Jordan Walker STL · Over 0.5 Hits · -220 · Score: 95". Second: "Tommy Edman LAD · Over 0.5 Total Bases · -164 · Score: 89". Third: "Junior Caminero TB · Over 1.5 Total Bases · +120 · Score: 83 · +18% vs Market". Bottom of screen shows a "Subscribe for Full Access" button in green and a "View on Web" link. The chat background is dark, message bubbles are subtly rounded, giving a premium trading signals channel feel. The phone frame is visible showing iPhone-style notch and rounded corners.
```

---

## Frame 08 · 每日早报 7AM ET Email / 推送

**Midjourney 完整 Prompt:**

```
Dark theme email newsletter mockup, deep navy-black background in email body, green accent header, modern sans-serif typography, rounded cards, product screenshot style, no people, purely UI --ar 4:5 --style raw

A daily sports betting AI briefing email template. Email header with "HitAI" logo in green gradient and "Daily Briefing · Wednesday, July 22, 2026 · 7:00 AM ET" in white text. A stat summary row: "Yesterday: 4/5 (80%)" in green, "30-Day: 73.2% Win Rate" in green, "30-Day ROI: +18.7%" in green. Main section "TODAY'S TOP 5 MLB PROPS" with 5 featured picks cards. Each card shows rank number, player name and team, bet type, AI Score in a green circle, a one-line AI reasoning, and risk level. Cards are vertically stacked with subtle separators. Bottom section: "Your Subscription: Pro Tier · $29.99/mo" and a footer with "View in Browser" and "Manage Subscription" links. The color palette is dark backdrop with vibrant green for key metrics, clean typography, finance-newsletter aesthetic.
```

---

## Frame 09 · Before vs After — 分屏对比

**Midjourney 完整 Prompt:**

```
Split screen comparison UI mockup, left half and right half showing two different sports betting workflows. Deep navy-black background. Left side labeled "BEFORE · 45 MINUTES" in red text: showing three browser tabs - a cluttered Props.cash data table with 27 rows, a DraftKings odds page, and a Twitter feed. Red-tinted overlay, cramped layout, scattered windows. Right side labeled "AFTER · 2 MINUTES" in neon green text: showing a clean single-window HitAI dashboard with 5 top recommendation cards, each with AI Score, reasoning, and "Copy to Sportsbook" button. Green-tinted overlay, spacious open layout. Center divider shows a clock icon with "45 min → 2 min" text. Below each side: key stats. Left: "3/5 data-driven, 2/5 gut feeling" in red. Right: "5/5 AI-backed, coffee still hot" in green. Modern infographic design, product comparison mockup, 8k resolution --ar 16:9 --style raw
```

---

## Frame 10 · 产品架构四层引擎

**Midjourney 完整 Prompt:**

```
Dark theme technology architecture infographic, deep navy-black background, neon green accent, four horizontal layers stacked vertically with connecting arrows, modern sans-serif typography, 8k resolution, product diagram mockup --ar 16:9 --style raw

A four-layer technology stack infographic for an AI sports betting platform. Layer 1 (bottom): "SportsDataIO · 原始数据" with icons representing API feeds, real-time scores, player stats, odds data, 12+ sports. Connected by upward arrow to Layer 2: "Signal Engine · 命中率计算" with grid of percentage calculations, H2H/DvP/L5/L10/L20 metrics, PROJ/DIFF/EDGE indicators, data transformation pipeline visualization. Connected to Layer 3 (highlighted with green glow): "AI 评分引擎 · 0-100 综合评分" showing the AI Score formula (HitRate × 40 + Edge × 25 + Confidence × 15 + Sharp × 10 + Market × 10), natural language generation icon, risk assessment icon. Connected to Layer 4 (top): "Multi-Channel Distribution" showing Web Dashboard, Discord icon, Telegram icon, Email, REST API icons branching out. Each layer is a distinct horizontal band with subtle borders, the third layer has an illuminated green border. Flowing arrows show data flowing bottom to top. Clean enterprise architecture diagram aesthetic.
```

---

## Frame 11 · 移动端 App 概念

**Midjourney 完整 Prompt:**

```
Dark theme mobile sports app UI mockup on smartphone screen, deep navy-black background, neon green accent, modern sans-serif typography, rounded cards, product screenshot, no hands, portrait orientation --ar 9:19.5 --style raw

A sports betting AI app on an iPhone screen. Top: "HitAI" logo, date "Jul 22", Simple/Pro toggle. Below: stat row "Today: 5 Picks · Yesterday: 4/5 · 30-Day: +18.7% ROI" in compact format. Main content: vertically scrollable AI recommendation cards, each showing: rank badge (1-5), player headshot placeholder (circular silhouette), player name, team abbreviation, bet type pill, odds, a large green AI Score number, and a short reason text. First card has a green gradient glow border indicating Top Pick. Bottom navigation bar with 4 icons: Home (active green), Signals (table icon), Chat (bubble icon), Profile (person icon). The entire interface is mobile-optimized with touch-friendly card sizes, clean spacing, and minimal chrome. Premium fintech app aesthetic.
```

---

## Frame 12 · 社区跟单 + 排行榜

**Midjourney 完整 Prompt:**

```
Dark theme community leaderboard UI, deep navy-black background, neon green accent, gold/amber for rankings, modern sans-serif typography, rounded cards, 8k resolution, product screenshot mockup, no people, purely UI --ar 16:9 --style raw

A sports betting community copytrading leaderboard. Top section "30-DAY LEADERBOARD" with tabs: "Profit", "Win Rate", "Followers". Three columns showing top traders. Column 1: "🥇 cryptobetter.eth" with stats "ROI: +34.2%", "Win Rate: 76%", "Followers: 1.2K", "5 Active Signals" in a glowing gold-toned card. Column 2: "🥈 sharpmlb.pro" with "ROI: +28.7%", "Win Rate: 72%", "Followers: 890", silver-toned. Column 3: "🥉 valuehunter.eth" with "ROI: +22.1%", "Win Rate: 68%", "Followers: 654", bronze-toned. Below: "Top Signals Right Now" section showing 4 active signals with "Copy" buttons next to each, showing the trader name, pick details, and AI Score. Right side: "Your Performance" panel showing personal stats. Subtle green glow on actionable elements. Community-driven design with social proof elements.
```

---

## Frame 13 · 数据管线架构图

**Midjourney 完整 Prompt:**

```
Dark theme data pipeline architecture diagram, deep navy-black background, neon green and blue accent, technical flowchart style, modern sans-serif typography, 8k resolution, technical diagram mockup --ar 16:9 --style raw

A technical data pipeline architecture diagram for an AI sports betting platform. Left side: "SportsDataIO API" box with streaming data icon. Arrow flowing right to "PostgreSQL + TimescaleDB" database icon showing tables for leagues, teams, players, games, player_game_stats, betting_events, signals, signal_results. Arrow flowing to "Signal Engine (Node.js/Python)" processing box showing hit rate calculation logic, edge computation, projection formulas. Arrow flowing to "AI Engine (OpenAI/Claude API)" box highlighted in purple/blue showing score calculation, reasoning generation, risk assessment. Arrow flowing to "Redis Cache" for real-time signal delivery. Finally branching to four distribution endpoints: "Web Dashboard (React/Next.js)", "Discord Bot (Discord.js)", "Telegram Bot (Telegraf)", "REST API". Payment icon "Stripe" connected to Web. "Vercel / Railway / Supabase" deployment icons at bottom. Clean enterprise architecture diagram with clear data flow arrows and component boxes.
```

---

## 使用说明

### Midjourney 使用方式
1. 复制完整 prompt，粘贴到 Midjourney
2. **建议先用 `--style raw --ar 16:9` 参数**
3. 如需更精细控制，追加 `--stylize 200`（降低 MJ 自身的艺术化倾向）
4. 关键参数: `--no people hands humans person face` 确保纯 UI

### DALL-E 使用方式
1. 使用每帧附带的简化版 prompt（更短，DALL-E 对超长 prompt 处理不佳）
2. DALL-E 对 UI 截图的还原度不如 Midjourney，但速度更快

### Stable Diffusion 使用方式
1. 建议使用 SDXL 或 SD3 模型
2. 负向 prompt 统一加: `text, watermark, people, hands, face, blurry, distorted, low quality, photograph, realistic photo, 3d render`
3. 追加 `--ar` 对应参数控制比例

### 比例建议
| 帧 | 内容 | 推荐比例 |
|----|------|----------|
| 01 Hero | 首页 | 16:9 |
| 02 Top 5 Cards | 推荐卡片 | 4:3 |
| 03 SignalBoard | 数据表格 | 16:9 |
| 04 Context Panel | 侧边栏 | 3:4 |
| 05 Pricing | 定价 | 4:3 |
| 06 Discord | 聊天界面 | 9:16 |
| 07 Telegram | 移动端 | 9:19.5 |
| 08 Email | 早报 | 4:5 |
| 09 Before/After | 对比 | 16:9 |
| 10 Architecture | 四层引擎 | 16:9 |
| 11 Mobile App | 手机 App | 9:19.5 |
| 12 Leaderboard | 排行榜 | 16:9 |
| 13 Data Pipeline | 架构图 | 16:9 |

### 生成后处理建议
- 用 Figma 叠加真实文本覆盖 AI 生成的伪文字
- 统一裁剪边缘，保持所有截图一致的 padding
- 在 PPT 或 Keynote 中将这些图按顺序排列即成分镜故事板
