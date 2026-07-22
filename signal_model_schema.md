# HitAI · Signal-First 体育预测数据模型 Schema 设计

> 版本: v2.0 · 基于 SportsDataIO Free Trial API 实测 + Props.cash 功能逆向 + AI 推荐引擎设计
> 产品: HitAI — AI-First Player Prop Intelligence · 打开, 看 Top 5, 一键下注
> 产品故事: 见 `hitai_story.html` · 分镜脚本: 见 `prototype_storyboard.md`
> 目标: 面向境外私域客户的 AI 驱动球员道具(Player Prop)决策服务

---

## 一、数据层: SportsDataIO 真实 API 映射

### 1.1 API Key 实测结果

- **Key 状态**: 已验证可用, 全端点可调
- **脱敏范围(Free Trial)**: 博彩公司名/伤病详情/球员名显示为 `Scrambled`; 但 ID 字段(PlayerID, GameID, TeamID)完整可用, 可通过 `/Players` 端点做反向映射
- **可用核心数据**: 球队信息、赛季赛程、球员档案(含多平台 Fantasy ID)、单场 Box Score、球员单场比赛统计(PlayerGameStatsByDateFinal)、投注事件与三级市场结构(BettingEventsByDate)

### 1.2 核心端点清单

| 端点 | 用途 | 对应 Props.cash 功能 |
|------|------|---------------------|
| `GET /v3/{sport}/scores/json/Players` | 球员档案与 ID 映射 | 球员搜索、基础信息卡片 |
| `GET /v3/{sport}/scores/json/Teams` | 球队元数据 | 球队筛选、对位分析 |
| `GET /v3/{sport}/scores/json/Games/{season}` | 完整赛季赛程 | 赛程日历、比赛筛选 |
| `GET /v3/{sport}/scores/json/GamesByDate/{date}` | 按日赛程 | 当日可投注比赛列表 |
| `GET /v3/{sport}/stats/json/PlayerGameStatsByDateFinal/{date}` | 球员单场完整统计 | 命中率计算、历史回测 |
| `GET /v3/{sport}/stats/json/PlayerSeasonStats/{season}` | 球员赛季累计数据 | 赛季命中率、排名 |
| `GET /v3/{sport}/stats/json/BoxScoresFinal/{date}` | 完整 Box Score | 球队节奏、对位情境 |
| `GET /v3/{sport}/odds/json/BettingEventsByDate/{date}` | 投注事件与市场 | 盘口、赔率、市场类型 |
| `GET /v3/{sport}/odds/json/BettingMetadata` | 市场类型元数据 | Prop 类型映射 |
| `GET /v3/{sport}/odds/json/ActiveSportsbooks` | 活跃博彩公司 | Line Shopping |

### 1.3 投注市场三级结构

```
BettingEvent (一场比赛)
├── BettingEventID, GameID, AwayTeamID, HomeTeamID, StartDate
└── BettingMarkets[]
    ├── BettingMarketID, BettingEventID
    ├── BettingMarketTypeID  → 1=Game/Team, 3=MLB Player Props, 4=NBA Player Props
    ├── BettingBetTypeID     → 具体 Prop 类型(见下表)
    ├── BettingPeriodTypeID  → 1=全场, 2/3/4/5=节/半场
    ├── PlayerID, TeamID
    ├── AnyBetsAvailable, IsArchived, ArchiveLocation
    └── BettingOutcomes[]
        ├── BettingOutcomeID, BettingMarketID
        ├── Sportsbook, SportsbookID
        ├── OddsTypeID, Value, Line, Total, Handicap
        └── Participant, IsAvailable, LastUpdated
```

### 1.4 Player Prop 类型 ID 映射(实测推断)

**NBA (BettingMarketTypeID=4)**

| BettingBetTypeID | 对应 Prop |
|------------------|-----------|
| 5 | Points (PTS) |
| 17 | Rebounds (REB) |
| 19 | Assists (AST) |
| 20 | Three Pointers Made (3PM) |
| 22 | Steals |
| 24 | Blocks |
| 157/159/163/164 | 组合 Props (P+R, P+A, R+A, P+R+A) |
| 219 | Double-Double |
| 308 | Triple-Double |
| 385 | Fantasy Score |
| 547-572 / 664-678 | 分节/分 Quarter Props |

**MLB (BettingMarketTypeID=3)**

| BettingBetTypeID | 对应 Prop(推测) |
|------------------|----------------|
| 4 | Hits |
| 43 | Total Bases |
| 55 | Home Runs |
| 56 | RBI |
| 57 | Runs |
| 其他 | Strikeouts, Outs, Walks, Earned Runs, Fantasy Score 等 |

> 完整映射需调用 `BettingMetadata` 端点或订阅更高级别 API 解锁名称字段。

### 1.5 关键球员统计字段(以 NBA 为例)

```json
{
  "StatID": 123456,
  "TeamID": 6,
  "PlayerID": 20000485,
  "SeasonType": 1,
  "Season": 2026,
  "Name": "Stephen Curry",
  "Team": "GS",
  "Position": "PG",
  "Started": 1,
  "Minutes": 34,
  "Seconds": 24,
  "FieldGoalsMade": 11,
  "FieldGoalsAttempted": 22,
  "ThreePointersMade": 6,
  "ThreePointersAttempted": 13,
  "FreeThrowsMade": 4,
  "FreeThrowsAttempted": 4,
  "Points": 32,
  "Assists": 8,
  "Rebounds": 5,
  "OffensiveRebounds": 1,
  "DefensiveRebounds": 4,
  "Steals": 1,
  "BlockedShots": 0,
  "Turnovers": 3,
  "PersonalFouls": 2,
  "PlusMinus": 14,
  "FantasyPoints": 52.5,
  "GameID": 12345,
  "Opponent": "LAL",
  "DateTime": "2025-12-25T17:00:00"
}
```

---

## 二、Props.cash 功能逆向

基于用户提供的 5 张截图, 对 Props.cash 核心机制做功能级拆解。

### 2.1 信息架构

**Web 端 (Props Labs)**
- 顶部运动 Tab: MLB, WNBA, NFL, NCAAF, NBA, NHL, NCAAM, CSGO
- 左侧 Sections: Hit Rates, Games + 下拉: Strikeouts, Outs, Walks, Hits Allowed, Earned Runs, Hits, Total Bases, H+R+RBI, Batting Ks, Batting BBs, Singles, Doubles, Triples, Home Runs, RBI, Runs, Stolen Bases, Pitcher Fantasy Score, Hitter Fantasy Score
- 筛选器: Games (All Games), 时间窗口
- 表格列: PLAYER, LINE, ODDS, HIT RATES(2026, H2H, L5, L10, L20, 2025), PROJ, DIFF, PA, H, BA, HH%

**App 端**
- 顶部运动 Tab: MLB, NHL, WNBA, NFL, NBA, CBB
- 次级 Prop 类型 Pills: NBA=ALL/PTS/AST/REB/3PM/P+A/P+R+A; MLB=ALL/HITS/K/HR/TB/H+R+R/RUNS
- 三级筛选: ALL GAMES, ALL ODDS, CHARTS/HIT RATES
- 底部时间切片 Pills: 2025, H2H, DvP, L5, L10, L20
- 视图模式: Charts(迷你柱状图) / Hit Rates(百分比格子)
- BVP Filter: Plate Appearances, Hits, Home Runs, Average, Slugging, Walks, Strikeouts

### 2.2 命中率(Hit Rate)算法逆向

Props.cash 的核心是 **"在特定情境窗口下, 球员某项 Prop Over 当前 Line 的场次比例"**。

**公式框架**

```
HitRate(prop, player, line, context) =
  Count(StatValue > Line | context_filter) / Count(Games | context_filter)
```

**情境切片(context_filter)**

| 切片名称 | 含义 | 实现方式 |
|----------|------|----------|
| 2026 / 2025 | 赛季累计 | 按 Season 过滤 |
| H2H | Head-to-Head 对阵当前对手 | 按 Opponent = 本场比赛对手过滤 |
| DvP | Defense vs Position | 按对手位置防守效率过滤 |
| L5 | 最近 5 场 | 按 Date 倒序取前 5 |
| L10 | 最近 10 场 | 按 Date 倒序取前 10 |
| L20 | 最近 20 场 | 按 Date 倒序取前 20 |
| Home / Away | 主客场 | 按 IsHome 过滤 |
| Rest Days | 休息天数 | 计算当前比赛与上一场比赛间隔 |
| B2B | 背靠背第二场 | 间隔 == 1 天 |

**命中判定规则**

- 球员统计值 > Line → Over 命中 (Hit)
- 球员统计值 < Line → Under 命中
- 等于 Line → Push, 通常不计入命中也不计入失败, 或按 0.5 处理

### 2.3 PROJ / DIFF / EDGE 算法推测

**PROJ (投影值)**

```
PROJ = weighted_average(player_recent_avg, opponent_adjustment, home_court_adjustment, rest_adjustment)
```

最简单实现: 取 L10 均值; 进阶: 加入对手场均失分/位置防守评级/休息天数回归。

**DIFF**

```
DIFF = PROJ - CurrentLine
```

DIFF > 0 → 模型看好 Over; DIFF < 0 → 模型看好 Under。

**EDGE**

```
ImpliedProbability = |Odds| / (|Odds| + 100)   for American odds < 0
ImpliedProbability = 100 / (Odds + 100)        for American odds > 0

ModelProbability = HitRate (可能用 L10 或情境命中率)

EDGE = ModelProbability - ImpliedProbability
```

截图中 Jordan Walker O 0.5 Hits -220, EDGE=0.65。美式赔率 -220 的隐含概率为 220/(220+100)=68.75%。若 L10 命中率为 100%, 则 EDGE = 1.0 - 0.6875 = 0.3125。截图显示 0.65, 说明 EDGE 可能不是简单差值, 而是 **(模型概率 - 隐含概率) × 置信度权重** 或 **DIFF / Line × 命中率** 的组合评分。

更可能的实现:

```
EDGE = HitRate × (PROJ / Line) × ConfidenceWeight
```

或

```
EDGE = (ModelProb - ImpliedProb) / ImpliedProb   // Kelly-style edge
```

### 2.4 信号产出流程(Props.cash 模式)

```
1. 数据摄取
   ↓ 每日同步 PlayerGameStatsByDateFinal + BettingEventsByDate
2. 球员档案对齐
   ↓ PlayerID 关联 Stats ↔ Odds
3. 命中率计算引擎
   ↓ 对每个 (Player, Prop, Line, Context) 计算 Hit Rate
4. 价值识别
   ↓ 计算 PROJ, DIFF, EDGE
5. 用户界面渲染
   ↓ 表格/卡片/图表视图 + 多维度筛选
6. 用户决策
   ↓ 人工判断后下注
```

### 2.5 Props.cash 不做而我们可做的信号增强

- **自动信号推送**: 当 EDGE 超过阈值时主动推送, 而非用户手动筛选
- **预测市场套利**: 对比 Polymarket/Kalshi 合约价格 vs 体育博彩隐含概率
- **Sharp Money 检测**: 盘口向 Sharp 方向移动 vs 大众投注方向背离
- **量权置信度**: 结合盘口流动性与样本量, 避免小样本幻觉
- **私域分发**: Discord/Telegram 实时 Bot, 战绩透明

---

## 三、自研信号模型 Schema

### 3.1 实体关系图(ER)

```
League ─┬─ Team ─┬─ Game ─┬─ PlayerGameStats
        │        │        └─ BettingEvent ─┬─ BettingMarket ─┬─ BettingOutcome
        │        │                          │                 └─ Player
        │        └─ Player ────────────────┘
        └─ PropDefinition(BettingBetTypeID, Sport, Category)

Signal ── derived from ── Player + Prop + Game + Market + HistoricalStats
```

### 3.2 数据表设计(PostgreSQL DDL)

```sql
-- 联赛
CREATE TABLE leagues (
    league_id SERIAL PRIMARY KEY,
    sport_key VARCHAR(10) NOT NULL,          -- nba, mlb, nfl, nhl
    league_name VARCHAR(50) NOT NULL,
    season_year INT NOT NULL,
    season_type INT DEFAULT 1,
    is_active BOOLEAN DEFAULT true
);

-- 球队
CREATE TABLE teams (
    team_id INT PRIMARY KEY,                  -- SportsDataIO TeamID
    league_id INT REFERENCES leagues(league_id),
    key VARCHAR(10) NOT NULL,                 -- LAL, BOS
    city VARCHAR(50),
    name VARCHAR(50),
    conference VARCHAR(20),
    division VARCHAR(20),
    updated_at TIMESTAMP DEFAULT now()
);

-- 球员
CREATE TABLE players (
    player_id BIGINT PRIMARY KEY,             -- SportsDataIO PlayerID
    team_id INT REFERENCES teams(team_id),
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    jersey VARCHAR(10),
    position VARCHAR(10),
    position_category VARCHAR(10),
    fanduel_id BIGINT,
    draftkings_id BIGINT,
    yahoo_id BIGINT,
    status VARCHAR(20) DEFAULT 'Active',
    updated_at TIMESTAMP DEFAULT now()
);

-- 比赛
CREATE TABLE games (
    game_id BIGINT PRIMARY KEY,               -- SportsDataIO GameID
    league_id INT REFERENCES leagues(league_id),
    season INT NOT NULL,
    game_date DATE NOT NULL,
    datetime TIMESTAMP,
    away_team_id INT REFERENCES teams(team_id),
    home_team_id INT REFERENCES teams(team_id),
    away_score INT,
    home_score INT,
    status VARCHAR(20),
    UNIQUE(league_id, game_date, away_team_id, home_team_id)
);
CREATE INDEX idx_games_date ON games(game_date);
CREATE INDEX idx_games_season ON games(season);

-- 球员单场比赛统计
CREATE TABLE player_game_stats (
    id BIGSERIAL PRIMARY KEY,
    game_id BIGINT REFERENCES games(game_id),
    player_id BIGINT REFERENCES players(player_id),
    team_id INT REFERENCES teams(team_id),
    opponent_id INT REFERENCES teams(team_id),
    is_home BOOLEAN,
    minutes INT,
    seconds INT,
    points INT DEFAULT 0,
    assists INT DEFAULT 0,
    rebounds INT DEFAULT 0,
    offensive_rebounds INT DEFAULT 0,
    defensive_rebounds INT DEFAULT 0,
    three_pointers_made INT DEFAULT 0,
    three_pointers_attempted INT DEFAULT 0,
    field_goals_made INT DEFAULT 0,
    field_goals_attempted INT DEFAULT 0,
    free_throws_made INT DEFAULT 0,
    free_throws_attempted INT DEFAULT 0,
    steals INT DEFAULT 0,
    blocks INT DEFAULT 0,
    turnovers INT DEFAULT 0,
    personal_fouls INT DEFAULT 0,
    plus_minus INT,
    fantasy_points DECIMAL(6,2),
    fantasy_points_fan_duel DECIMAL(6,2),
    fantasy_points_draft_kings DECIMAL(6,2),
    fantasy_points_yahoo DECIMAL(6,2),
    started BOOLEAN,
    rest_days INT,                            -- 与上一场比赛间隔天数
    is_b2b BOOLEAN,                           -- 是否背靠背第二场
    created_at TIMESTAMP DEFAULT now(),
    UNIQUE(game_id, player_id)
);
CREATE INDEX idx_pgs_player_date ON player_game_stats(player_id, game_id);
CREATE INDEX idx_pgs_opponent ON player_game_stats(player_id, opponent_id);

-- MLB 扩展统计(按需)
CREATE TABLE player_game_stats_mlb (
    stat_id BIGINT PRIMARY KEY REFERENCES player_game_stats(id) ON DELETE CASCADE,
    hits INT DEFAULT 0,
    total_bases INT DEFAULT 0,
    singles INT DEFAULT 0,
    doubles INT DEFAULT 0,
    triples INT DEFAULT 0,
    home_runs INT DEFAULT 0,
    rbis INT DEFAULT 0,
    runs INT DEFAULT 0,
    walks INT DEFAULT 0,
    strikeouts INT DEFAULT 0,
    stolen_bases INT DEFAULT 0,
    pitcher_strikeouts INT DEFAULT 0,
    outs INT DEFAULT 0,
    hits_allowed INT DEFAULT 0,
    earned_runs INT DEFAULT 0,
    fantasy_score_pitcher DECIMAL(6,2),
    fantasy_score_hitter DECIMAL(6,2)
);

-- Prop 定义
CREATE TABLE prop_definitions (
    prop_id INT PRIMARY KEY,                  -- BettingBetTypeID
    league_id INT REFERENCES leagues(league_id),
    category VARCHAR(30) NOT NULL,            -- points, rebounds, assists, hits, strikeouts
    display_name VARCHAR(50) NOT NULL,        -- PTS, REB, AST, Hits, K
    stat_field VARCHAR(50) NOT NULL,          -- points, rebounds, assists, hits
    is_combined BOOLEAN DEFAULT false,        -- 是否组合 prop
    combine_fields VARCHAR(100),              -- 组合字段, e.g. points+assists+rebounds
    is_pitcher_specific BOOLEAN DEFAULT false -- MLB only
);

-- 投注事件
CREATE TABLE betting_events (
    betting_event_id BIGINT PRIMARY KEY,
    game_id BIGINT REFERENCES games(game_id),
    sportsdata_event_id BIGINT,
    start_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT now()
);

-- 投注市场
CREATE TABLE betting_markets (
    market_id BIGINT PRIMARY KEY,
    betting_event_id BIGINT REFERENCES betting_events(betting_event_id),
    market_type_id INT NOT NULL,              -- 3=MLB PlayerProp, 4=NBA PlayerProp
    prop_id INT REFERENCES prop_definitions(prop_id),
    player_id BIGINT REFERENCES players(player_id),
    team_id INT REFERENCES teams(team_id),
    period_type_id INT NOT NULL,              -- 1=full game
    line DECIMAL(6,2),                        -- 当前盘口线
    is_archived BOOLEAN DEFAULT false,
    archive_url TEXT,
    updated_at TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_bm_event ON betting_markets(betting_event_id);
CREATE INDEX idx_bm_player_prop ON betting_markets(player_id, prop_id);

-- 投注结果(赔率快照)
CREATE TABLE betting_outcomes (
    outcome_id BIGINT PRIMARY KEY,
    market_id BIGINT REFERENCES betting_markets(market_id),
    sportsbook_id INT,
    sportsbook_name VARCHAR(50),
    outcome_type VARCHAR(10),                 -- Over / Under
    line DECIMAL(6,2),
    odds_american INT,
    odds_decimal DECIMAL(6,3),
    implied_probability DECIMAL(5,4),
    is_available BOOLEAN DEFAULT true,
    last_updated TIMESTAMP,
    captured_at TIMESTAMP DEFAULT now()
);
CREATE INDEX idx_bo_market ON betting_outcomes(mark_idet_id);

-- 信号表(核心 IP · 增强 AI 评分层)
CREATE TABLE signals (
    signal_id BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMP DEFAULT now(),
    generated_at TIMESTAMP NOT NULL,          -- 信号生成时间
    league_id INT REFERENCES leagues(league_id),
    game_id BIGINT REFERENCES games(game_id),
    player_id BIGINT REFERENCES players(player_id),
    prop_id INT REFERENCES prop_definitions(prop_id),
    market_id BIGINT REFERENCES betting_markets(market_id),

    -- 盘口
    line DECIMAL(6,2) NOT NULL,
    direction VARCHAR(10) NOT NULL,           -- Over / Under
    best_odds_american INT,
    best_sportsbook VARCHAR(50),

    -- 命中率(情境切片)
    hr_season DECIMAL(5,4),                   -- 2026/2025
    hr_h2h DECIMAL(5,4),                      -- Head-to-Head
    hr_dvp DECIMAL(5,4),                      -- Defense vs Position
    hr_l5 DECIMAL(5,4),
    hr_l10 DECIMAL(5,4),
    hr_l20 DECIMAL(5,4),
    hr_home DECIMAL(5,4),
    hr_away DECIMAL(5,4),
    hr_b2b DECIMAL(5,4),
    hr_rest_1 DECIMAL(5,4),
    hr_rest_2 DECIMAL(5,4),
    hr_rest_3_plus DECIMAL(5,4),

    -- 模型输出
    proj_value DECIMAL(6,2),
    diff_value DECIMAL(6,2),
    model_probability DECIMAL(5,4),
    implied_probability DECIMAL(5,4),
    edge_score DECIMAL(6,4),                  -- Props.cash 风格 EDGE
    kelly_fraction DECIMAL(5,4),              -- 凯利公式推荐仓位

    -- 信号增强
    sharp_indicator DECIMAL(5,4),             -- 聪明钱指示器
    public_percentage DECIMAL(5,4),           -- 大众投注比例
    line_movement DECIMAL(6,3),               -- 盘口变化
    confidence_score DECIMAL(5,4),            -- 量权置信度 0-1

    -- ★ AI 推荐引擎评分 (HitAI 核心差异化)
    ai_score INT CHECK (ai_score BETWEEN 0 AND 100),     -- AI 综合评分 0-100
    ai_reasoning TEXT,                                    -- AI 自然语言推荐理由
    ai_value_advantage DECIMAL(5,4),                      -- 比市场赔率价值高 X%
    ai_risk_level VARCHAR(10) CHECK (ai_risk_level IN ('low','medium','high')), -- 风险等级
    ai_risk_note TEXT,                                    -- 风险提示文本
    ai_rank INT,                                          -- 当日 Top 排名 (1-N)
    ai_backtest_30d_wins INT,                             -- 过去30天同类信号胜场
    ai_backtest_30d_total INT,                            -- 过去30天同类信号总场
    ai_generated_at TIMESTAMP DEFAULT now(),

    -- 跨市场套利
    polymarket_contract_id VARCHAR(100),
    polymarket_price DECIMAL(5,4),            -- 0-1
    polymarket_implied_prob DECIMAL(5,4),
    arb_value DECIMAL(5,4),                   -- 套利空间

    -- 元数据
    sample_size INT,                          -- 用于计算的样本数
    signal_grade VARCHAR(2),                  -- A+/A/B/C/D
    is_premium BOOLEAN DEFAULT false,         -- 是否仅付费可见
    is_locked BOOLEAN DEFAULT false,          -- Free 层锁定
    expires_at TIMESTAMP,                     -- 信号失效时间
    status VARCHAR(20) DEFAULT 'active'       -- active, settled, expired
);
CREATE INDEX idx_signals_active ON signals(status, generated_at DESC);
CREATE INDEX idx_signals_player ON signals(player_id, generated_at DESC);
CREATE INDEX idx_signals_grade ON signals(signal_grade, edge_score DESC);
CREATE INDEX idx_signals_ai_score ON signals(ai_score DESC, ai_rank);

-- 信号结果追踪(透明战绩)
CREATE TABLE signal_results (
    result_id BIGSERIAL PRIMARY KEY,
    signal_id BIGINT REFERENCES signals(signal_id),
    game_id BIGINT REFERENCES games(game_id),
    actual_value DECIMAL(6,2),
    is_win BOOLEAN,
    is_push BOOLEAN,
    settled_at TIMESTAMP,
    roi DECIMAL(8,4),
    cumulative_roi DECIMAL(8,4)
);
```

### 3.3 命中率计算 SQL 示例

```sql
-- 计算某球员在某 Prop 上的 L10 命中率
WITH last_10 AS (
  SELECT *
  FROM player_game_stats
  WHERE player_id = :player_id
  ORDER BY game_id DESC
  LIMIT 10
)
SELECT
  COUNT(*) AS games,
  SUM(CASE WHEN points > :line THEN 1 ELSE 0 END) AS hits,
  ROUND(
    SUM(CASE WHEN points > :line THEN 1 ELSE 0 END)::NUMERIC / COUNT(*),
    4
  ) AS hit_rate
FROM last_10;

-- 计算 H2H 命中率(对阵当前对手)
SELECT
  COUNT(*) AS games,
  ROUND(SUM(CASE WHEN points > :line THEN 1 ELSE 0 END)::NUMERIC / COUNT(*), 4) AS hit_rate
FROM player_game_stats pgs
JOIN games g ON pgs.game_id = g.game_id
WHERE pgs.player_id = :player_id
  AND pgs.opponent_id = :opponent_id;

-- 计算 DvP 调整系数(对手对某位置场均失分)
WITH team_position_allowed AS (
  SELECT AVG(points) AS avg_allowed
  FROM player_game_stats pgs
  JOIN players p ON pgs.player_id = p.player_id
  WHERE pgs.opponent_id = :opponent_id
    AND p.position_category = :position_category
)
SELECT avg_allowed / league_avg AS dvp_factor
FROM team_position_allowed, (
  SELECT AVG(points) AS league_avg FROM player_game_stats pgs
  JOIN players p ON pgs.player_id = p.player_id
  WHERE p.position_category = :position_category
) league;
```

### 3.4 信号生成引擎伪代码

```python
def generate_signals(game_date: date, league: str):
    # 1. 拉取当日比赛与盘口
    games = fetch_games_by_date(game_date, league)
    events = fetch_betting_events_by_date(game_date, league)

    for event in events:
        game = games[event.game_id]
        for market in event.betting_markets:
            if market.market_type_id not in [3, 4]:  # 仅 Player Props
                continue

            player = players[market.player_id]
            prop = prop_definitions[market.betting_bet_type_id]
            opponent_id = game.home_team_id if player.team_id == game.away_team_id else game.away_team_id

            # 2. 拉取历史统计
            history = get_player_history(player_id=player.player_id, before_date=game_date)

            # 3. 计算情境命中率
            hit_rates = {
                'season': calc_hit_rate(history, prop, line=market.line, season=game.season),
                'h2h': calc_hit_rate(history, prop, line=market.line, opponent_id=opponent_id),
                'dvp': calc_hit_rate_dvp(history, prop, line=market.line, opponent_id=opponent_id),
                'l5': calc_hit_rate(history, prop, line=market.line, last_n=5),
                'l10': calc_hit_rate(history, prop, line=market.line, last_n=10),
                'l20': calc_hit_rate(history, prop, line=market.line, last_n=20),
                'home': calc_hit_rate(history, prop, line=market.line, is_home=True),
                'away': calc_hit_rate(history, prop, line=market.line, is_home=False),
                'b2b': calc_hit_rate(history, prop, line=market.line, is_b2b=True),
            }

            # 4. 计算 PROJ / DIFF / EDGE
            proj = weighted_projection(history, hit_rates, opponent_id)
            diff = proj - market.line
            model_prob = hit_rates['l10']  # 可替换为更复杂模型
            best_odds = find_best_odds(market.outcomes, direction='Over' if diff > 0 else 'Under')
            implied_prob = american_to_implied_prob(best_odds)
            edge = model_prob - implied_prob

            # 5. 增强信号
            sharp = detect_sharp_money(market)
            public_pct = fetch_public_percentage(market)
            line_movement = calc_line_movement(market)
            confidence = calc_confidence(hit_rates, market.line, sample_size=len(history))

            # 6. 跨市场套利(Polymarket)
            poly_contract = find_polymarket_contract(player, prop, game)
            poly_price = fetch_polymarket_price(poly_contract)
            poly_prob = poly_price
            arb = abs(model_prob - poly_prob)

            # 7. 生成 Signal
            signal = Signal(
                ...,
                edge_score=edge,
                confidence_score=confidence,
                signal_grade=grade_signal(edge, confidence),
                is_premium=edge > 0.15 or confidence > 0.7
            )
            signal.save()

    # 8. 推送到 Discord/Telegram
    push_signals_to_channels(signals)
```

### 3.5 信号分级策略

| 等级 | EDGE 范围 | 置信度 | AI Score | 分发策略 |
|------|-----------|--------|----------|----------|
| A+ | > 20% | > 0.8 | 90-100 | 全员强推, 重点播报, 每日 Top 5 |
| A | 15-20% | > 0.7 | 80-89 | Pro/Elite 推送, AI 理由完整生成 |
| B | 10-15% | > 0.6 | 65-79 | Basic 及以上可见, AI 理由摘要 |
| C | 5-10% | > 0.5 | 50-64 | 免费层延迟展示(锁结果), 无 AI 理由 |
| D | < 5% | - | < 50 | 不入信号流, 仅数据库归档 |

### 3.6 AI 评分引擎设计 (HitAI 核心)

**AI Score 计算公式:**

```
AI_Score = 
  HitRate_Composite × 40   (命中率综合: L10权重0.5 + Season权重0.3 + H2H权重0.2)
+ Edge_Value × 25          (EDGE归一化: min(edge/0.25, 1.0) × 25)
+ Confidence_Bonus × 15    (样本量加权: min(sample_size/50, 1.0) × 15)
+ Sharp_Signal × 10        (聪明钱: sharp_indicator × 10)
+ Market_Value × 10        (赔率价值: ai_value_advantage 归一化 × 10)
```

**AI 理由生成模板:**

```
"{player} 近 L10 命中率 {hr_l10}%, {hit_rate_context}。
  对手 {pitcher} 对 {handedness} 打者打击率 {opponent_ba}, {opponent_context}。
  {sharp_money_context} {value_context} {risk_context}"
```

**风险等级判定:**

| 条件 | 风险等级 | 提示文本 |
|------|---------|---------|
| sample_size >= 50 AND hr_l10 >= 80% | low | "高置信度 · 样本充足" |
| sample_size >= 20 AND hr_l10 >= 60% | medium | "中等风险 · 建议标准注" |
| sample_size < 15 OR hr_l10 < 50% | high | "样本量较小(n={n})，建议小注" |

**AI 排名逻辑:**

```python
def rank_daily_signals(signals, league, date):
    """对当日所有信号按 AI Score 排序，生成 Top N"""
    ranked = sorted(signals, key=lambda s: s.ai_score, reverse=True)
    # 去重: 同一球员同一方向只保留最高分
    deduped = deduplicate_by_player_prop(ranked)
    # 多样性: 至少覆盖3个不同球队
    diversified = ensure_team_diversity(deduped, min_teams=3)
    for i, sig in enumerate(diversified[:15]):
        sig.ai_rank = i + 1
    return diversified
```

### 3.7 定价与分发权限

| 订阅层 | 信号数量 | 延迟 | 运动覆盖 | 渠道 |
|--------|----------|------|----------|------|
| Free | 3/日 | 15 min | 1 项运动 | 公开 Twitter/X + Discord 公开频道 |
| Basic $14.99 | 15/日 | 实时 | NBA/MLB | Discord VIP |
| Pro $29.99 | 无限 | 实时 | 全运动 + Polymarket Arb | Discord VIP + Telegram |
| Elite $79.99 | 无限 + API | 实时 | 全运动 + 定制信号 | API + 专属频道 + 1on1 |

---

## 四、技术架构建议

### 4.1 数据流

```
SportsDataIO API
    ↓ (Airflow / Temporal 每 15min)
Raw JSON → S3 / GCS
    ↓
ETL (Python/Polars) → PostgreSQL
    ↓
Signal Engine (Python + 时序计算)
    ↓
Signal Queue (Redis/RabbitMQ)
    ↓ (并行)
Discord Bot     Telegram Bot     Web Dashboard     REST API
    ↓
Stripe 订阅管理
```

### 4.2 关键库栈

- **数据抓取**: `httpx`, `tenacity`, `python-dateutil`
- **数据清洗**: `polars`, `pandas`
- **数据存储**: `PostgreSQL` + `TimescaleDB`(用于赔率时序)
- **任务调度**: `Apache Airflow` 或 `Prefect`
- **信号引擎**: `Python` + `scipy`/`numpy`
- **Bot 分发**: `discord.py`, `python-telegram-bot`
- **Web/API**: `FastAPI` + `Next.js`
- **支付**: `Stripe` (境外)
- **部署**: `AWS` / `Vercel` / `Render`

### 4.3 开发优先级

**MVP (4-6 周)**
1. NBA Player Props 数据管道
2. 基础命中率计算(L10 / H2H / DvP / Season)
3. PROJ / DIFF / EDGE 模型
4. AI 评分引擎 v1 (综合评分 + 自然语言理由生成)
5. 傻瓜模式 Web Dashboard (Top 5 卡片)
6. Discord Bot 信号推送 (含 AI 理由)
7. Stripe 订阅集成
8. 战绩追踪页面

**Phase 2 (6-10 周)**
1. MLB / NFL 扩展
2. 进阶 SignalBoard 视图 (完整表格 + Context Panel)
3. Sharp Money / Public Percentage
4. 自然语言搜索 + 语音交互
5. Polymarket 套利信号
6. 每日早报推送 (7AM ET)
7. Telegram Bot

**Phase 3 (10-16 周)**
1. 社区跟单 + 排行榜
2. AI 个性化学习 (用户偏好记忆)
3. 资金模拟器 (最优分配规划)
4. API 接入 (Elite 层)
5. 机器学习模型 (替换简单命中率)
6. 移动端 App

---

## 五、风险与合规

1. **数据许可**: SportsDataIO Free Trial 不可商用, 上线前需购买正式商业授权
2. **法律合规**: 服务仅面向境外合法博彩地区用户, 需年龄验证与地区屏蔽
3. **免责声明**: 所有信号仅作为数据分析参考, 不构成投注建议
4. **数据延迟**: Free Trial 有延迟, 生产环境需订阅实时数据
5. **Responsible Gambling**: 界面需包含负责任博彩提示与止损建议
