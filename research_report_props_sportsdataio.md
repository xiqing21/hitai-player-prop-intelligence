# HitAI · Props.cash × SportsDataIO 深度研究报告与数据模型设计方案

> 版本: v2.0 · 产品品牌升级为 HitAI · AI-First 决策引擎定位
> 核心叙事: 从"数据工具"升级为"AI 推荐师"——打开, 看 Top 5, 一键下注.

## 执行摘要

SportsDataIO 是体育数据的"面粉厂"——提供覆盖 NFL、NBA、MLB、NHL、足球、MMA 等 12+ 运动项目的实时 API、历史数据、赔率聚合和 BAKER 预测引擎，典型企业定价 $500-$1000+/月。Props.cash 是"面包房"——将这袋面粉烘焙成面向玩家道具投注者的分析平台，月费仅 $19.99，已积累 5 万+全球用户，App Store 评分 4.9/5。HitAI 在此基础上更进一步，在命中率引擎之上叠加 **AI 评分引擎**：综合命中率/赔率价值/对手弱点/聪明钱流向/盘口变动，输出 0-100 分的 AI 综合评分 + 自然语言推荐理由 + 风险提示 + 对比市场价值。Props.cash = 数据放大镜（让你自己找），HitAI = AI 推荐师（直接告诉你今天该投什么 + 为什么）。体育博彩市场 2025 年规模已达 $980-1110 亿，1.87 亿博彩者中至少 3000 万人经常投注球员道具。Polymarket 2026 年 Q1 体育交易量突破 $13 亿，2026 世界杯单项赛事预计突破 $20 亿。这为基于"数据源 → 自研模型 → AI 评分引擎 → 私域分发 → 订阅收费"的新产品提供了充分的商业空间。

---

## 一、研究背景与目标

本次研究的起因是对 Polymarket 体育预测市场的深度参与，认识到体育运动是预测行业的 Top 2 分支，受众广泛、客户层次丰富。研究目标是透彻理解 Props.cash 与 SportsDataIO 的商业关系和技术架构，以此为参考设计一套自有的体育预测数据模型，面向纯境外客户通过私域社媒（Discord/Telegram/Twitter）以订阅式收费进行分发。

研究覆盖四个维度：Props.cash 产品深潜、SportsDataIO 技术架构解构、两者"面包与面粉"关系分析、以及基于调研结论的数据模型设计。

---

## 二、Props.cash 产品深度分析

### 2.1 产品定位与核心价值

Props.cash 由加拿大数学教师与工程师团队于 2021 年创立，定位为专注球员道具投注（Player Props）的数据研究平台。它的核心价值主张非常清晰：将职业玩家手工花费 30-60 分钟做的球员表现情境分析，压缩到一分钟内完成。它不是投注建议工具，而是一个"数据放大镜"，让用户自己发现价值。

截至 2025 年 10 月，全球用户超过 50,000 人，App Store 评分 4.9/5（5,200+ 条评论）。它每天分析超过 1,000 项道具盘口。

### 2.2 运动覆盖

覆盖范围：NBA、NFL、MLB、NHL、WNBA、NCAA 篮球与橄榄球、英超、MLS，甚至延伸至 CS:GO 电竞。

### 2.3 核心功能矩阵

**命中率系统（Hit Rate System）**：这是 Props.cash 的灵魂功能。它将球员在近期比赛中"超过当前盘口设定值"的场次比例进行量化可视化。支持按近 5 场、10 场、20 场或全赛季滚动窗口查看。例如，一名伤愈复出的球员按近 5 场过滤后的命中率可能比赛季平均高出 23%，这恰恰是市场尚未及时定价的信息差。

**高级数据细分（Advanced Segmentation）**：支持以下维度的切片分析：
- 主客场分割（Home vs. Away splits）
- 对手防守排名（Opponent defensive rankings）
- 背靠背比赛情境（Back-to-back situations，数据显示 NBA 球员在背靠背第二场的得分与篮板"大球"命中率下降约 15%）
- 休息天数（Rest days）
- 使用率与上场时间趋势（Usage rate and minutes trends）
- 特定队友在场/缺阵时的表现变化

**多博彩公司赔率对比（Line Shopping）**：实时拉取 DraftKings、FanDuel、BetMGM、Caesars 等 10+ 家博彩公司的道具盘口，直接显示同一道具在不同平台上的赔率差异。据估计，仅赔率比价就能让收益提升 2-5%。

**盘口变动追踪（Line Movement）**：显示某一球员盘口线的历史变化，辅助判断市场情绪或突发的伤停影响。

**公共投注百分比**：显示大众投注方向，用于反大众策略（fade the public）——当 80% 以上投注集中在某一侧而盘口不动时，可能暗藏反向价值。

### 2.4 技术平台

全平台覆盖：Web 端、iOS（需 iOS 15.0+）、Android、Discord Bot。移动端体验尤其出色，支持通勤时快速扫盘。Discord Bot 可直接在社群讨论中调用数据和过滤器。

### 2.5 定价模式

| 计划 | 价格 | 定位 |
|------|------|------|
| 月付 | $19.99/月 | 休闲玩家或短期体验 |
| 年付 | $199.99/年（合 $16.67/月） | 大多数严肃玩家 |
| NBA 赛季通行证 | $99.99/赛季 | 专注篮球用户 |

7 天免费试用，无需信用卡。相比 OddsJam 的 $200+/月定价，Props.cash 定位为高性价比的垂直工具。

### 2.6 竞品定位对比

| 工具 | 核心焦点 | 差异 |
|------|---------|------|
| Props.cash | 纯球员道具深度数据 | 深度最深，范围最窄 |
| Rithmm | AI 驱动预测模型 | 覆盖更广，有 AI 能力 |
| Outlier | 多元分析（伤病、情绪） | 分析维度更多元 |
| OddsJam | 实时赔率对比与套利 | 侧重赔率而非统计 |
| PlayerProps.AI | AI 预测 + PrizePicks 优化 | AI 能力更强 |

Props.cash 选择了一条"专而精"的路线，在球员道具这个垂直场景中建立了不可替代性。

### 2.7 界面与算法逆向（基于真实产品截图）

通过对 Props.cash Web 端（Props Labs）与 iOS App 的真实界面截图进行功能逆向，可以还原其产品逻辑与数据映射关系。

**信息架构**

Web 端 Props Labs 采用顶部运动导航 + 左侧 Sections + 中央数据表格的三层结构。运动 Tab 包括 MLB、WNBA、NFL、NCAAF、NBA、NHL、NCAAM、CSGO。左侧 Sections 当前选中 "Hit Rates"，下拉展开 MLB 全部 Player Prop 类型：Strikeouts、Outs、Walks、Hits Allowed、Earned Runs、Hits、Total Bases、Hits + Runs + RBI、Batting Ks、Batting BBs、Singles、Doubles、Triples、Home Runs、RBI、Runs、Stolen Bases、Pitcher Fantasy Score、Hitter Fantasy Score。中央表格列包括 PLAYER、LINE、ODDS、HIT RATES（2026 / H2H / L5 / L10 / L20 / 2025）、PROJ、DIFF、PA、H、BA、HH%。

App 端采用顶部运动 Tab + 次级 Prop Pills + 三级筛选器 + 底部时间切片的四层结构。NBA 的 Prop Pills 为 ALL / PTS / AST / REB / 3PM / P+A / P+R+A；MLB 为 ALL / HITS / K / HR / TB / H+R+R / RUNS。三级筛选为 ALL GAMES / ALL ODDS / CHARTS 或 HIT RATES。底部时间切片为 2025 / H2H / DvP / L5 / L10 / L20。视图支持 Charts（迷你柱状图）与 Hit Rates（百分比格子）两种模式。BVP Filter 覆盖 Plate Appearances、Hits、Home Runs、Average、Slugging、Walks、Strikeouts。

**命中率（Hit Rate）算法框架**

Props.cash 的核心计算是：在指定情境窗口下，球员某项 Prop 的统计值超过当前 Line 的场次比例。

```
HitRate = Count(StatValue > Line | ContextFilter) / Count(Games | ContextFilter)
```

情境切片（ContextFilter）包括：赛季累计（2026/2025）、Head-to-Head（对阵当前对手）、Defense vs Position（对手对位防守效率）、最近 5/10/20 场、主客场、背靠背、休息天数。命中判定规则为统计值大于 Line 计为 Over 命中，小于 Line 计为 Under 命中，等于 Line 通常为 Push。

**PROJ / DIFF / EDGE 算法推测**

PROJ 为模型投影值，最简单实现是 L10 均值，进阶实现加入对手场均失分、位置防守评级、休息天数回归。DIFF = PROJ - CurrentLine，大于 0 表示模型看好 Over。EDGE 是价值评分，截图中 Jordan Walker O 0.5 Hits -220 的 EDGE 为 0.65；美式赔率 -220 的隐含概率为 68.75%，若 L10 命中率为 100%，简单差值为 31.25%。因此 EDGE 更可能是 `(ModelProb - ImpliedProb) × 置信度权重` 或 `HitRate × (PROJ / Line)` 的组合评分，而非纯概率差。

**信号产出流程**

```
SportsDataIO 原始数据
    ↓ 球员档案对齐（PlayerID 关联 Stats 与 Odds）
命中率计算引擎
    ↓ 对每个 (Player, Prop, Line, Context) 计算 Hit Rate
价值识别
    ↓ 计算 PROJ / DIFF / EDGE
用户界面渲染
    ↓ 表格/卡片/图表 + 多维度筛选
用户决策
```

**Props.cash 不做而我们可做的信号增强**

Props.cash 是被动分析工具，用户必须主动筛选。我们的差异化在于：主动信号推送、预测市场套利检测、Sharp Money 指示器、量权置信度评分、私域 Discord/Telegram 实时分发、透明战绩追踪。

---

## 三、SportsDataIO 技术架构解构

### 3.1 公司概况

SportsDataIO 是一家屡获殊荣的实时体育数据供应商（SBC 最佳数据提供商奖），总部位于美国宾夕法尼亚州康舍霍肯。现已并入 Sportradar 集团，但在产品线上保持独立运营。

### 3.2 产品线三大支柱

**数据层（Data）**：
- Core Sports Data API：比分、统计、赛程、阵容
- Betting Odds API：实时赔率、历史赔率、盘口变动
- Fantasy Sports API：梦幻体育数据
- News & Images：赛事新闻与视觉素材

**展示层（Display）**：
- Content Tiles：内容组件
- Interactive Tools：互动工具
- Matchups & Tickers：对阵与滚动条
- Admin Dashboards：管理仪表盘

**预测层（Predictive）**：
- BAKER Predictive Engine：针对未来 round/quarter、比赛、赛季乃至职业生涯问题的预测引擎，覆盖体育博彩、投注工具、DFS 运营商和梦幻体育工具等场景。

### 3.3 运动覆盖

NFL、NCAA 大学橄榄球、MLB、NBA、NCAA 大学篮球、NHL、PGA 高尔夫、NASCAR、足球（含全球足球锦标赛）、UFC/MMA、网球、奥运会。

### 3.4 API 数据模型（Betting Odds API 三级嵌套结构）

这是理解"面粉"的最关键部分。

**第一层：BettingEvent（投注事件）**
根对象，所有下游数据挂载于此。两种类型：Game（指向具体比赛）和 Future（覆盖整个赛季或锦标赛，如总冠军、金靴奖）。

**第二层：BettingMarket（投注市场）**
描述特定投注项目及其选项群。五个核心标识字段：
- BettingMarketType：市场分组（Game Line、Player Prop、Team Prop、Game Prop 等）
- BettingBetType：投注类型（Moneyline、Point Spread、Total Points、Total Assists 等）
- BettingPeriodType：时间维度（Full Game、1st Half、3rd Quarter 等）
- PlayerID：若市场针对单个球员，关联球员 ID
- TeamID：若市场针对单支球队，关联球队 ID

**第三层：BettingOutcome（投注选项）**
按博彩公司维度给出每条选项的具体赔率和数值。核心字段：
- BettingOutcomeType：选项方向（Over、Under、Home、Away、Yes、No）
- Value：选项对应数值（如让分门槛）
- PayoutAmerican / PayoutDecimal：赔率
- IsAvailable：当前是否可投注
- Sportsbook：所属博彩公司
- 生命周期字段：Created（首次出现时间）、Updated（最后更新时间）、UnlistedTime（下架时间）

### 3.5 数据更新频率

球员道具盘口的发布时间窗口（赛前）：
- NFL：96-72 小时
- NBA：72-24 小时
- MLB：48-24 小时
- NHL：48-24 小时
- 大学篮球：24 小时或更短
- 大学橄榄球：48-24 小时

盘口和赔率全天实时更新。比赛结算在赛后 15-20 分钟完成，72 小时内根据官方统计修正自动重新结算。

### 3.6 真实 API 测试验证（基于 Free Trial Key）

使用 SportsDataIO Free Trial API Key 对核心端点进行了实测调用，验证数据结构与可用性。

**测试结论**

- API Key 状态：可用，全端点可调用
- Free Trial 脱敏范围：博彩公司名、伤病详情、球员名显示为 "Scrambled"；但 PlayerID、GameID、TeamID、BettingBetTypeID 等关键标识字段完整可用，可通过 `/Players` 端点做反向映射
- 核心可用数据：球队信息、赛季赛程、球员档案（含 FanDuel/DraftKings/Yahoo Fantasy ID 映射）、单场 Box Score、球员单场比赛统计（PlayerGameStatsByDateFinal）、投注事件与三级市场结构（BettingEventsByDate）

**关键端点实测**

| 端点 | 返回内容 | 用途 |
|------|---------|------|
| `/v3/nba/scores/json/Players` | 球员档案 + 多平台 Fantasy ID | 球员映射与搜索 |
| `/v3/nba/scores/json/GamesByDateFinal/2025-DEC-25` | 圣诞大战比赛列表 | 赛程与对位 |
| `/v3/nba/stats/json/PlayerGameStatsByDateFinal/2025-DEC-25` | 每场比赛每位球员的完整统计 | 命中率计算 |
| `/v3/nba/odds/json/BettingEventsByDate/2025-DEC-25` | 投注事件 → Market → Outcome 三级结构 | 盘口与赔率 |
| `/v3/mlb/odds/json/BettingEventsByDate/2026-JUL-21` | MLB 比赛日的 Player Prop 市场骨架 | Prop 类型映射 |

**Player Prop 市场识别规则**

- NBA Player Props：`BettingMarketTypeID = 4` 且 `PlayerID` 非空
- MLB Player Props：`BettingMarketTypeID = 3` 且 `PlayerID` 非空
- 具体 Prop 类型由 `BettingBetTypeID` 区分：NBA 中 5=Points、17=Rebounds、19=Assists、20=3-Pointers Made、157/159/163/164=组合 Props、219=Double-Double、308=Triple-Double、385=Fantasy Score；MLB 中 4=Hits、43=Total Bases、55=Home Runs、56=RBI、57=Runs

**球员统计字段示例（NBA）**

单场球员统计包含：Minutes、FieldGoalsMade/Attempted、ThreePointersMade/Attempted、FreeThrowsMade/Attempted、Points、Assists、Rebounds、OffensiveRebounds、DefensiveRebounds、Steals、BlockedShots、Turnovers、PersonalFouls、PlusMinus、FantasyPoints 等。这些字段直接对应 Props.cash 中的 PTS、AST、REB、3PM、P+A、P+R+A 等指标。

### 3.7 定价

SportsDataIO 不公开标价，属于企业级销售模式。功能相当的 API 通常起步价 $500-$1,000+/月。通过专属客户经理、SLA 合同进行交付。这一定价将其定位于商业及中端市场供应商（Tier 2），处于 Sportradar/Stats Perform 等 Tier 1 官方版权数据商之下，但在开发者/初创级 API 之上。

---

## 四、"面包与面粉"关系透彻分析

### 4.1 正式合作关系

SportsDataIO 官网有一篇专门的案例研究文章（2025 年 4 月 25 日发布），详述了如何为 Props.cash 提供数据支撑。这个白纸黑字的合作关系证明了两者是一对典型的"数据源 + 应用层"搭档。

### 4.2 数据供给清单

SportsDataIO 向 Props.cash 提供：
- Core Sports Data API（比分、统计、赛程等底层数据）
- Betting Odds API（实时球员盘口数据与历史盘口数据）——这是核心支撑
- Fantasy Sports API（额外数据支撑）
- BAKER Predictive Engine（高级建模支持）
- News & Images（内容丰富度）
- Widgets & Visualization（数据可视化组件）

### 4.3 价值加工链

SportsDataIO 的输出是机器可读的 API JSON/XML 数据流——原始比分、统计数字、赔率数值、球员 ID 映射。这些数据对普通投注者来说几乎无法直接消费。

Props.cash 在原始数据之上构建了三层加工：
1. **聚合层**：将分散的 API 数据整合为球员维度的统一视图
2. **计算层**：计算命中率、条件命中率、趋势指标、盘口变动百分比
3. **呈现层**：设计绿红配色可视化、筛选器 UI、移动端交互

这就是"面包与面粉"的准确含义——SportsDataIO 提供原材料，Props.cash 烘焙成可消费的产品。

### 4.4 对我们的启示

我们不需要自己生产面粉（自建数据采集管道），也不应该直接卖面粉（做又一个 SportsDataIO）。更不应该再做一个面包房（复制 Props.cash）。正确的方向是：用 SportsDataIO 的"面粉"，加上我们自己的"配方"（专有数据模型），烘焙出一种新口味的"面包"——面向境外客户通过私域社媒分发的订阅式体育预测数据产品。

---

## 五、市场环境与商业验证

### 5.1 体育博彩市场

2025 年全球体育博彩市场规模约 $980-1110 亿，预计 2032-2033 年增长至 $1500-2350 亿。全球活跃体育博彩者超过 1.87 亿人，持牌运营商超过 34,000 家。在线体育博彩市场 2025 年约 $708 亿，以 11.65% CAGR 增长。

### 5.2 体育数据 API 市场

2024-2025 年市场规模约 $50-60 亿，2025-2032 年 CAGR 预计 18-25%。市场呈现三层结构：第一层为 Sportradar、Stats Perform、Genius Sports 等掌握官方版权的企业级供应商，第二层为 SportsDataIO、Sportmonks 等商业级 API 供应商，第三层为 iSports API、API-Sports 等开发者友好型平台。

### 5.3 预测市场平台需求

Polymarket 体育市场 2026 年 Q1 交易量突破 $13 亿，活跃市场超过 3,128 个，覆盖 NFL、NBA、MLB、NHL、足球（含 2026 世界杯）、UFC、网球、高尔夫等。2026 世界杯单项赛事预计产生超 $20 亿交易量。超级碗 LX 单场 $7.01 亿。这些市场的定价和结算完全依赖官方统计数据，对实时数据和高阶分析指标有巨大需求。Genius Sports 虽目前尚未正式向 Polymarket/Kalshi 销售数据，但已被市场广泛认为是其潜在的核心数据供应商。

### 5.4 私域社媒分发验证

基于对 Whop 平台上 18,579 个体育博彩 Discord 群组的分析：36 个为完全付费社区（82% 的收录社区采用付费模式）；免费 + 低于 $25 的群组占 70% 以上；典型周费区间 $10-$30；头部群组月收入惊人——Thooth Pings 以 $15/周定价吸引 9,291 名会员，月收入估算 $59.7 万，Bravo Six Picks 以 $30/周定价吸引 4,936 名会员，月收入 $63.4 万。

商业模式高度标准化：免费公域引流 → 内容展示建立信任（公开战绩、免费分析） → 付费 VIP 订阅（深度分析、实时信号、独享数据）。分层会员体系（如高额玩家计划、VIP 专属频道）是常见策略。

---

## 六、自研数据模型设计

基于以上全部调研，本节提出面向境外客户私域社媒分发的体育预测数据模型设计。

### 6.1 设计原则

不复制 Props.cash 的 UI，不重复 SportsDataIO 的数据采集。核心差异化在于：
- 面向预测市场交易者（Polymarket/Kalshi 用户）而非传统博彩者
- 面向私域社媒分发（Discord/Telegram Bot + Web Dashboard），而非公开 SaaS 平台
- 自研"信号模型"作为核心 IP，而非仅做数据可视化
- 纯境外市场，英语为主要语言

### 6.2 核心数据实体模型

**第一层：体育域（Sports Domain）**
```
Sport
  ├── sport_id (PK)
  ├── name (NFL/NBA/MLB/NHL/Soccer/UFC/Tennis/Golf...)
  ├── slug
  └── active
    └── League
          ├── league_id (PK)
          ├── sport_id (FK)
          ├── name
          ├── country
          └── season (current/historical)
```

**第二层：参与主体（Participants）**
```
Team                              Player
  ├── team_id (PK)                    ├── player_id (PK)
  ├── league_id (FK)                  ├── team_id (FK, current)
  ├── name                            ├── name
  ├── abbreviation                    ├── position
  ├── city                            ├── jersey_number
  └── logo_url                        └── status (active/injured/suspended)
```

**第三层：赛事与盘口（Events & Markets）**
```
Game                               PropMarket
  ├── game_id (PK)                     ├── market_id (PK)
  ├── league_id (FK)                   ├── game_id (FK)
  ├── home_team_id (FK)                ├── player_id (FK, nullable)
  ├── away_team_id (FK)                ├── team_id (FK, nullable)
  ├── start_time                       ├── market_type (player_prop/team_prop/game_prop)
  ├── status (scheduled/live/final)    ├── bet_type (points/rebounds/assists/etc.)
  ├── home_score                       ├── period_type (full_game/1st_half/etc.)
  └── away_score                       ├── line_value
                                       └── created_at
                                         └── PropOdds
                                               ├── odds_id (PK)
                                               ├── market_id (FK)
                                               ├── sportsbook (DraftKings/FanDuel/etc.)
                                               ├── outcome_type (over/under)
                                               ├── payout_american
                                               ├── line_value
                                               ├── is_available
                                               ├── first_seen_at
                                               ├── last_updated_at
                                               └── unlisted_at
```

**第四层：自研信号层（Proprietary Signal Layer，核心 IP）**

这是我们与 Props.cash 最大的差异化——不只是可视化数据，而是产出可交易的信号：
```
PlayerPerformance                   PropSignal
  ├── perf_id (PK)                      ├── signal_id (PK)
  ├── player_id (FK)                    ├── player_id (FK)
  ├── game_id (FK)                      ├── game_id (FK)
  ├── minutes_played                    ├── market_id (FK)
  ├── points                            ├── signal_type (hit_rate_edge/line_move/market_mispricing)
  ├── rebounds                          ├── signal_direction (over/under)
  ├── assists                           ├── confidence_score (0-100)
  ├── steals                            ├── edge_percentage
  ├── blocks                            ├── reasoning (natural language)
  ├── turnovers                         ├── supporting_data (JSON)
  ├── field_goals_made/attempted        ├── created_at
  └── three_pointers_made/attempted     └── expires_at

ConditionalHitRate                   MarketSnapshot
  ├── chrt_id (PK)                      ├── snapshot_id (PK)
  ├── player_id (FK)                    ├── market_id (FK)
  ├── game_id (FK)                      ├── consensus_line
  ├── condition_type (home/away/        ├── consensus_over_odds
      b2b/rest_days/vs_defense_rank)    ├── consensus_under_odds
  ├── stat_category                     ├── line_movement_pct_24h
  ├── window_size (5/10/20/season)      ├── public_betting_pct_over
  ├── hit_count                         ├── sharp_money_indicator
  ├── total_games                       ├── sportsbook_count
  └── hit_rate_pct                      └── captured_at
```

**第五层：订阅与分发（Subscription & Distribution）**
```
SubscriptionTier                  UserSubscription
  ├── tier_id (PK)                    ├── sub_id (PK)
  ├── name (Free/Basic/Pro/Elite)   ├── user_id (FK)
  ├── price_monthly                  ├── tier_id (FK)
  ├── price_annually                 ├── platform (discord/telegram/web)
  ├── sport_access (JSON: which      ├── status (active/cancelled/expired)
      sports included)               ├── started_at
  ├── signal_limit_daily             └── expires_at
  ├── data_delay (realtime/15min)
  └── features (JSON)
```

### 6.3 信号指标体系（核心差异化）

基于 SportsDataIO 原始数据（或同类供应商），自研以下信号指标：

**基础指标**（对标 Props.cash，确保功能不缺失）：
- Hit Rate：球员在指定窗口内超过当前盘口的比例
- Conditional Hit Rate：叠加主客场、对手防守排名、背靠背、休息天数等条件
- Line Movement Tracker：24 小时内盘口变动幅度与方向
- Consensus Line：多家博彩公司共识盘口
- Public Betting %：大众投注方向

**增值信号**（差异化能力，对标预测市场交易者需求）：
- Market Mispricing Score：当条件命中率显著偏离当前盘口隐含概率时的评分（例如历史命中率 72% vs 当前盘口隐含概率 54%，Edge = +18%）
- Sharp Money Indicator：基于盘口变动方向与大众投注方向的背离度判断聪明钱流向
- Situational Edge：特定情境下的统计优势（如"库里在背靠背第二场主场对防守效率后 10 名球队时，三分命中率超盘口率 78%"）
- Prediction Market Arbitrage：当 Polymarket/Kalshi 的合约价格与 SportsDataIO 聚合的传统博彩赔率隐含概率出现显著偏离时的套利信号
- Volume-Weighted Confidence：结合信号边缘幅度与对应市场的流动性，输出可执行性评分

### 6.4 订阅分层策略

参考市场数据，设计四层订阅：

| 层级 | 价格（月/年） | 目标客户 | 核心权益 |
|------|-------------|---------|---------|
| Free | 免费 | 引流获客 | 每日 3 个延迟信号、公开频道访问、基础教育内容 |
| Basic | $14.99/$129 | 休闲预测玩家 | 每日 15 个实时信号、NBA+NFL 全覆盖、Discord 专属频道 |
| Pro | $29.99/$269 | 严肃交易者 | 全运动覆盖、无限信号、高级筛选器、实时盘口对比、Prediction Market Arb 信号 |
| Elite | $79.99/$699 | 专业/机构用户 | API 接入、白标数据馈送、定制信号、专属分析师频道、历史数据导出 |

定价参考：Discord 体育社区主流周费 $10-$30（折合月费 $40-$130），我们的 Pro 层 $29.99/月远低于这个区间，具备强竞争力。Elite 层对标 SportsDataIO 的企业级服务。Free 层承担引流功能。

### 6.5 技术架构建议

```
SportsDataIO / Genius Sports (API数据源)
          │
          ▼
    数据接入层 (Python/Go ETL Pipeline)
    - 定时拉取 API
    - 数据清洗与标准化
    - 历史数据归档
          │
          ▼
    信号计算引擎 (核心IP)
    - Hit Rate 计算
    - 条件命中率
    - Mispricing 检测
    - 盘口异常识别
    - 预测市场套利计算
          │
          ▼
    PostgreSQL + Redis (存储与缓存)
          │
          ▼
    分发层
    ├── Discord Bot (实时信号推送、查询命令)
    ├── Telegram Bot (信号推送、订阅管理)
    ├── Web Dashboard (完整数据面板)
    └── REST API (Elite 层专用)
```

---

## 七、结论与产品升级路径

Props.cash 和 SportsDataIO 的关系为我们提供了清晰的产品架构参照。但我们的机会不在于复制它们，而在于做它们都没做的事：在命中率引擎之上，叠加一个 **AI 评分与推荐引擎**。

这个定位的演进路径：

| 代际 | 产品 | 定位 | 用户操作 |
|------|------|------|----------|
| 面粉 | SportsDataIO | 原始数据 API | 开发者自己写代码 |
| 面包房 | Props.cash | 数据可视化工具 | 用户自己筛选分析 |
| 私厨 | HitAI | AI 推荐师 | 打开看 Top 5 一键下注 |

HitAI 的核心差异化在于三点：

一是 **AI 评分引擎**——不是简单的命中率可视化，而是融合命中率综合评分（L10×0.5 + Season×0.3 + H2H×0.2）、赔率价值、Sharp Money 流向、样本量置信度的 0-100 分智能评分系统。同时生成自然语言推荐理由（"连击 11 场，近 10 场 100% 命中，对手投手对左打者打击率 .320"）、风险提示（"样本量较小 n=8，建议小注"）、以及对比市场价值（"比赔率隐含概率高 12%"）。

二是**双模式设计**——傻瓜模式（大卡片 Top 5 + 一键复制 + 5 秒决策）面向 3000 万休闲投注者，进阶模式（完整 SignalBoard + Context Panel + Sharp Money）面向专业玩家。同一个产品覆盖从完全不懂的小白到每天花 45 分钟分析的职业玩家。

三是**分发矩阵**——利用 Discord/Telegram 私域社媒建立高黏性社区（Discord 体育博彩社区 82% 采用付费模式已验证商业可行性），叠加每日早报 7AM ET 推送、社区跟单、战绩排行榜。$14.99-$79.99/月四层定价保障 ARPU 与竞争力。

2026 世界杯将成为这一赛道的超级催化剂，1.87 亿博彩者正等待一个 AI 推荐师。此时建立差异化的 AI 引擎和品牌，恰逢其时。

---

## 八、可开发级别落地文档

基于真实 API 测试与产品逆向，已将完整的数据模型 Schema 整理为独立文件 `signal_model_schema.md`（v2.0），包含：

- SportsDataIO 真实 API 端点清单与字段映射
- Player Prop 类型 ID 映射表（NBA / MLB）
- PostgreSQL 完整 DDL（含 AI 评分引擎字段：ai_score、ai_reasoning、ai_value_advantage、ai_risk_level 等）
- 命中率计算 SQL 示例
- **AI Score 计算公式**（HitRate × 40 + Edge × 25 + Confidence × 15 + Sharp × 10 + Market × 10）
- **AI 理由生成模板** + 风险等级判定表
- **AI 排名逻辑**伪代码（去重 + 多样性保障）
- 信号生成引擎伪代码
- 信号分级策略与订阅权限矩阵（新增 AI Score 列）
- 技术栈建议与开发优先级（AI 引擎纳入 Phase 1 MVP）

该文档可直接用于后续开发团队的技术评审与数据库设计。

---

## 九、局限性说明

本报告已使用 SportsDataIO Free Trial API Key 进行真实端点测试，验证了数据结构与字段映射；但 Free Trial 返回的博彩公司名、伤病详情、球员名存在脱敏（Scrambled），真实赔率数值在测试环境中不可见。SportsDataIO 的具体商业定价为行业估算（$500-$1000+/月），实际价格需联系销售获取。Props.cash 的算法为基于界面与公开评测的功能逆向推测，非官方披露。Discord 定价数据来自 Whop 平台分析，可能不完全代表整个市场的定价分布。Polymarket 的交易量数据来自 LaikaLabs 分析，可能与平台实际数据有微小偏差。信号模型的最终可行性需要在完整商用数据流上进行回测验证。

---

## 参考文献

1. [SportsDataIO - 官方网站](https://sportsdata.io/)
2. [Props.cash - 官方网站](https://props.cash/)
3. [SportsDataIO Case Study: How Props.cash Partnered with SportsDataIO](https://sportsdata.io/case-study-how-propscash-partnered-with-sportsdataio-to-elevate-sports-betting-tools)
4. [Props.Cash Review 2025 by With-Bet](https://with-bet.com/instruments/2-props-cash-review-2025-cut-your-player-prop-research-time-by-80)
5. [Is Props.Cash Worth It? 2025 Review by TheSportAmigo](https://thesportamigo.com/is-props-cash-worth-it-review/)
6. [Props.Cash vs Other Prop Betting Tools by BettorEdge](https://www.bettoredge.com/post/props-cash-vs-other-prop-betting-tools)
7. [SportsDataIO Betting Data Integration Guide](https://sportsdata.io/help/betting-data-integration-guide)
8. [SportsDataIO API Pricing on SportsAPI.com](https://sportsapi.com/api-directory/sportsdataio/)
9. [Sports Data API Market Status 2025 by iSportsAPI](https://www.isportsapi.com/en/blog/others-2138-sports-data-api-market-status-2025:-size,-trends-%26-competitive-landscape.html)
10. [Sports Betting Market Forecast 2025-2033 by BusinessWire](https://www.businesswire.com/news/home/20250902557264/en/Sports-Betting-Global-Market-Trends-Analysis-and-Forecast-Report-2025-2033)
11. [Polymarket Sports Markets 2026 Guide by LaikaLabs](https://laikalabs.ai/prediction-markets/polymarket-sports-markets)
12. [Genius Sports: Data Provider Behind Kalshi and Polymarket by IndexBox](https://www.indexbox.io/blog/how-genius-sports-powers-prediction-markets-and-betting-platforms/)
13. [Sports Betting Discord Prices 2026 by Whop Trends](https://whoptrends.com/blog/sports-betting-discord-prices-2026)
14. [44 Best Sports Betting Discord Servers by The Hive Index](https://thehiveindex.com/topics/sports-betting/platform/discord/)
15. [SportsDataIO API on Postman Network](https://www.postman.com/sportsdataio/workspace/sportsdataio-api/overview)
