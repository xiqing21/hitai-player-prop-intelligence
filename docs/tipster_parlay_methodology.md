# Tipster 串关方法论深度研究

> 研究目标：拆解 Props.cash 等选腿工具、职业 Tipster 的串关（Parlay）构建流程、相关性数学、EV/去水/Kelly 公式，以及 AI 复刻高胜率 Tipster 的技术路线。所有结论基于英文一手资料（来源见文末），供构建自动化串关引擎（Parlay Engine）参考。

---

## 1. Props.cash 等工具的选腿逻辑

### 1.1 核心功能拆解

Props.cash（$19.99/月）是目前散户与半职业玩家使用最广的 player props 研究工具，覆盖 NBA/NFL/MLB/NHL/WNBA/NCAA/EPL/CSGO。它**不给推荐、不出预测结论**，而是把选腿所需的全部数据压缩到一个界面：

| 功能模块 | 具体内容 | 选腿意义 |
|---|---|---|
| **Hit Rate（命中率）** | L5 / L10 / L20 / 整赛季，某球员对当前盘口线的历史 Over 命中率，图表化展示 | 快速筛出"高地板"腿（如 L10 命中 9/10） |
| **Hit Rate → Odds 换算** | 将历史命中率转换为"公平赔率"基准 | 与实盘赔率对比做粗糙的 value check |
| **Streaks（连胜条）** | 连续 N 场 Over/Under 的 streak 展示 | 识别热手/角色变化，但需警惕回归 |
| **Matchup 数据** | H2H（对阵该队历史）、DvP（对位防守强弱）、MLB 的 BvP（打者 vs 投手） | 判断当日对位是顺风还是逆风 |
| **情境过滤器** | 主/客场、休息天数、分区对手、关键队友缺阵时的表现切片 | 还原"今天的比赛情境"下的真实分布 |
| **Projections（投影）** | 多因子生成的球员数据投影，用颜色标注投影高于/低于盘口线 | 投影 vs 线的 delta 是最直接的 value 信号 |
| **Alt Lines（替代线）** | 在球员页面直接调整 O/U 线，查看不同线位的历史命中率 | 找"降线抬赔"或"抬线降赔"的最优杠杆点 |
| **Usage 图表** | Snap counts、target share、上场时间趋势图 | 用量是 props 的第一驱动因子 |
| **Odds Comparison** | 多家 sportsbook 线位对比（非实时） | line shopping，同一腿找最好价格 |

### 1.2 用户的标准工作流（从评测中提炼）

1. 打开当日全量 prop board，用过滤器（联盟、位置、stat 类型）收窄；
2. 按 L5/L10 hit rate 排序，筛出 70%+ 命中的候选腿；
3. 查 projection delta（投影 - 盘口线），保留投影明显高于线的；
4. 核对 matchup：DvP 排名、H2H、主客/休息切片是否支持；
5. 用 alt lines 微调线位，用 odds comparison 找最好价格；
6. 手动去 FanDuel/PrizePicks 下单（工具不接书商）。

评测反馈：该流程把单日研究时间从 30–60 分钟压到 10–15 分钟。

### 1.3 对引擎设计的启示

- Props.cash 的本质是**"分布还原器"**：把球员在"类似今天情境"下的历史结果分布摆在用户面前。我们的引擎要自动化的正是第 2–5 步：hit rate 切片 + 投影 delta + 对位修正 + 线位/价格优化。
- 它最大的短板（也是我们的机会）：**它不做去水、不算真实概率、不算 EV、不处理相关性**——用户拿到的仍是原始素材，串关组装完全靠人。

---

## 2. 顶级 Tipster 的串关构建流程（六步法）

综合 Action Network、OddsIndex、OddsShopper 等教育资料与职业 capper 实践，可提炼为六步：

### 第一步：定义比赛剧本（Game Script / Narrative）

先对整场比赛下一个宏观判断——高分对攻？防守绞肉？大概率一边倒？天气/场地是否极端？**每一条腿都必须服务同一个剧本**，而不是拼凑各自看好的腿。剧本即相关性来源。

### 第二步：选"高地板"核心腿（High-Floor Anchor）

- 典型形态：低线重水腿，如 MLB 打者 Over 0.5 安打（-250 左右）、王牌投手 Over 4.5 三振、高用量球星 Over 15.5 分。
- 逻辑：这些腿单独下注赔率太差没意义，但作为串关的"地基"，其 85%+ 的真实命中率能撑起整张票的地板。
- 注意：**不能无脑堆重水腿**——每条腿的水钱在串关里是相乘累积的，2 腿串关综合抽水约 8–10%，4 腿可超 20%。重水腿只有在"去水后真实概率仍高于隐含概率"（见第 4/5 节）时才值得进串。

### 第三步：加 1–2 条正相关腿（Correlated Stack）

- NFL 经典组合：QB 传球码数 Over + 头号 WR 接球码数 Over + 球队总分 Over；RB 冲球码 Over + 该 RB 达阵。
- NBA 经典组合：高用量持球核心（Luka/Jokic 型）得分 Over + 助攻 Over + 球队赢球；快节奏对决中大分 Over + 双方球员数据 Over。
- 规避负相关：同队两名球星同时爆发（用量互斥）、大热门赢球 + 大分 Over（垃圾时间杀 Over）、favored team cover + 对方球员数据 Over。
- NBA 特别警示：**让分超过 10 分的疑似血洗局，避开全场大分 Over 和末节 props**（主力提前休息），改用上半场 props。

### 第四步：控制腿数（2–4 腿铁律）

- 职业共识：2–4 腿是结构与彩票的分界线。8–10 腿长串是书商的营销产品，"designed to be viral, not to offer sustainable value"。
- 跨场去相关 2–3 腿：如果目标是稳定打卡（tipster 卖记录），跨不同比赛选 3 条独立的 -150~+100 优质腿，比同场堆叠更容易维持高胜率且不吃 SGP 相关性税。
- 同场相关 SGP：只在"书商对相关性定价不足"时才有正 EV 空间（见第 3 节）。

### 第五步：全网比价（Line Shopping）

同一张 SGP 在不同书商的报价可以差 50–100 点（如 +1000 vs +1150，隐含概率差 1% 以上）。串关的定价分歧比任何单一市场都大，**比价是串关玩家单位时间回报最高的动作**。

### 第六步：验算与资金纪律

- 用串关计算器验算：独立假设下的公平赔率 vs 实际报价，差值即"相关性税 + 水钱"，超过可接受阈值就放弃或换书商；
- SGP 总敞口 ≤ 每周/每月投注资金的 5–10%，单票 1–2% unit，频率每周 2–3 张；
- 开赛前 1–2 小时（首发/伤病名单锁定后）最后核对用量假设。

### 补充结构：Round Robin / Ladder

- **Round Robin**：选 N 条腿，自动拆成所有 M 腿组合分别下注（如 3 选 2 = 3 张两腿串）。内置保险——错一腿仍有部分票兑现，是"降方差版串关"（Unabated 称之为 variance-reducing parlay play）。适合把 6–8 条中赔率腿铺开。
- **Ladder（阶梯）**：同一组核心腿按不同腿数/线位下多张票（2 腿稳票 + 3 腿进取票 + 4 腿彩票），本质是自制的赔付曲线，兼顾打卡率与爆击。
- 代价：Round Robin 总投入更大、上限更低；只在每条腿单独 +EV 时才值得做，否则只是把 -EV 摊薄。

---

## 3. 相关性：串关的核心数学

### 3.1 独立假设为什么错

传统串关定价假设各腿独立：`P(全中) = p₁ × p₂ × … × pₙ`。同场腿显著违反该假设——球队赢球与 QB 传球码数、比赛大分与球员得分之间存在结构性相关。

### 3.2 两腿相关的精确公式（Bernoulli pairwise correlation）

对两个伯努利事件 A、B（皮尔逊相关系数 ρ）：

```
P(A ∩ B) = pA·pB + ρ·√( pA(1−pA) · pB(1−pB) )
```

- ρ = 0 退化为独立乘积；
- 体育场景中典型 ρ 落在 **−0.4 ~ +0.6**：
  - 球队赢 vs QB 传码 Over：ρ ≈ 0.35
  - QB 传码 Over vs 大分 Over：ρ ≈ 0.42
  - 球队赢 vs 大分 Over：ρ ≈ 0.28
- 反向验证 ρ 的估计式：`ρ = [P(A∩B) − pA·pB] / √(pA(1−pA)pB(1−pB))`，其中 P(A∩B) 可用历史共现频率估计。

### 3.3 三腿以上：Gaussian Copula 或经验频率法

- **Gaussian Copula**（书商主流做法）：把每条腿的边际概率经逆正态 CDF 映射为正态变量，用相关矩阵构造联合正态分布，数值积分得联合概率。
- Wizard of Odds 实例：三条 p=0.524 的腿，独立假设联合概率 16.0%，copula 修正后 **≈ 21.2%（+33%）**。
- **经验频率法**（工程上更实用）：在 500 场同类比赛中数"三腿同时命中"的历史频率（例：102/500 = 20.4%，独立假设预测 15.7%，修正乘子 1.30）。引擎可以直接学习这个**相关性修正乘子**而不显式估 ρ 矩阵。
- 负相关示例：p=0.55 与 p=0.45 两腿，独立联合 24.8%；ρ = −0.30 时真实联合仅 19.2%——书商反而能给更高赔付同时保住利润。

### 3.4 相关性税（Correlation Tax）与 SGP 抽水

- 书商对正相关组合的定价：独立公平价可能是 +594，实际只开 **+350**（隐含 22.2% vs 真实 21.2%），差额即相关性税 + 垫子。
- Action Network 研究发现：即使是**不相关**的两条 prop 腿（RB 达阵 + WR 达阵），SGP 引擎也会额外多收 1%+ 的纯利润垫子（"random tax"）。
- 综合结论：**SGP 抽水普遍 15–25%（部分达 30%），是单注（4–5%）的 3–5 倍**。
- 唯一的正 EV 路径：找到**市场对相关性定价不足**的组合——你估计的 ρ（或经验共现率）显著高于书商定价隐含的 ρ。典型温床：极端天气、极端节奏、伤病导致的用量重分配、书商用"平均剧本"模型覆盖不了的长尾情境。

---

## 4. EV、去水、Kelly 资金管理公式（可直接实现）

### 4.1 赔率 ↔ 隐含概率

```
美式赔率 → 小数赔率:  d = 1 + 100/|A|   (A<0)      d = 1 + A/100   (A>0)
隐含概率:            p_implied = 1/d
```

### 4.2 去水（De-vig）：从盘口反推市场真实概率

对同一市场的两边（Over/Under 或 主/客）：

**乘法法（Multiplicative，最常用）**
```
overround = p₁ + p₂            # > 1，超出部分即水钱
p_true_i  = p_i / overround
```
例：-150 / +130 → 60.00% + 43.48% = 103.48%（水钱 3.48%）→ 去水后 57.98% / 42.02%。

**幂法（Power）**——解 k 使 `p₁^k + p₂^k = 1`，把更多水钱分给长赔一侧，**对 props 这类赔率不对称市场更准**（修正 favorite-longshot bias）。

**加法（Additive）**：每边减 (overround−1)/2；**Shin 法**：建模内幕交易者比例。工程建议：主盘口用 multiplicative，props/长赔市场用 power，以 Pinnacle/Circa 等 sharp book 的线为"真实概率"基准源。

### 4.3 单腿与串关 EV

```
单腿:  EV% = p_true × (d − 1) − (1 − p_true)
判据:  p_true > 1/d  ⇔  +EV
```

串关（含相关性修正）：
```
P_parlay = Π p_true_i × C        # C = 相关性修正乘子（独立时 C=1）
           或用 3.2 的 pairwise 公式 / copula 精确计算
d_parlay = 书商实际报价（勿自己用各腿赔率相乘）
EV%      = P_parlay × (d_parlay − 1) − (1 − P_parlay)
```
关键陷阱：**逐腿喂 -110 名义赔率会高估 edge**——每条腿必须先去水，因为水钱在串关中是乘法累积的。

实例（OddsShopper）：两条真实概率 55% 的 -110 腿 → 联合 30.25%，串关报价 +265 → EV = 0.3025×265 − 0.6975×100 = **+10.4%**。

### 4.4 Kelly 公式与分数 Kelly

```
f* = (b·p − q) / b        # b = d − 1, p = 真实胜率, q = 1 − p
下注额 = f* × bankroll × k   # k = 0.25~0.5（分数 Kelly）
```
- 例：d=1.95、p=0.60 → 全 Kelly ≈ 18%，1/4 Kelly = 4.5%。
- 职业玩家几乎全部使用 **1/8 ~ 1/2 Kelly**：半 Kelly 保留全 Kelly 约 75% 的增长率但方差大幅下降；分数化同时对冲了 p 的估计误差（模型概率永远有噪声，全 Kelly 对高估 p 极其脆弱）。
- 串关直接套用：p = P_parlay（含相关性修正后），b = d_parlay − 1。因串关方差天然巨大，建议 k ≤ 0.25 并叠加"单票 ≤ 2% bankroll"的硬顶。

### 4.5 引擎伪代码

```python
def parlay_ev(legs, book_parlay_odds, corr_matrix=None):
    p_true = [devig_power(l.odds_over, l.odds_under) for l in legs]
    P = joint_prob(p_true, corr_matrix)     # pairwise公式 / copula / 经验乘子
    d = american_to_decimal(book_parlay_odds)
    ev = P * (d - 1) - (1 - P)
    kelly = max(0, (P * (d - 1) - (1 - P)) / (d - 1))
    return ev, 0.25 * kelly                 # 1/4 Kelly
```

---

## 5. 反直觉要点与常见散户错误

### 5.1 -200 的重水腿也可能是正 EV

Favorite-longshot bias 是体育博彩最稳健的实证规律之一（Pinnacle、Wikipedia、DataGolf 均有论证）：**书商把水钱不成比例地压在长赔一侧**。热门侧的长期期望损失约 −1~−2%，长赔侧常达 −10~−15%。因此去水之后，一条 -200 的腿完全可能隐含概率 66.7% 而真实概率 69%+，即 +EV；而 +500 的"性价比"腿往往是全场最差的价格。判断标准永远是 **真实概率 vs 去水后隐含概率**，与赔率高低无关。

### 5.2 Hit rate / streak 本身不是 edge

L10 命中 90% 只说明历史分布，不说明价格错了。如果书商已把线从 22.5 抬到 26.5，90% 的历史命中率对应的可能是 50% 的未来概率。**Edge 的唯一定义：你的概率估计 > 市场去水后概率。** Streak 还带来双重陷阱：样本内过拟合（10 场样本的 90% 置信区间极宽）+ 回归均值（书商比你更早对热手抬线）。Props.cash 类工具展示的一切都只是"素材"，未经与市场定价对比的 hit rate 是伪信号。

### 5.3 CLV 是比胜率更硬的长期指标

- 定义：你下注时拿到的赔率 vs 收盘线赔率之差。收盘线是市场（被 sharp money 推动后）对真实概率的最准估计。
- 55% 胜率的 tipster 可能在亏钱（吃重水），48% 胜率的可能在稳定盈利（价格好）。**短期看胜率是看噪声，看 CLV 是看信号。**
- 书商本身就用 CLV 识别 sharp 客户并限注——这是"CLV 预测长期盈利"最强的旁证。
- 引擎落地：每条推荐腿记录下注价与收盘价，CLV 命中率（拿到优于收盘价的比例）应作为模型的第一评估指标，早于 ROI 收敛。

### 5.4 散户错误清单（供产品做"反模式"提示）

1. 堆 8–10 腿彩票串（综合抽水 20–30%）；
2. 串重水热门以为"稳"（每腿水钱相乘，三条 -300 赔付可怜且各带爆冷风险）；
3. 用名义赔率算 EV 不去水；
4. 忽视负相关（热门 cover + 大分 Over、同队双星同时爆发）；
5. 无视伤病/首发/休息名单的最后时刻变化；
6. 不比价（SGP 跨书商价差是全市场最大的）；
7. 追热手 streak、输了加倍追损；
8. 把 boost/促销当成必然 +EV。

---

## 6. AI 复刻高胜率 Tipster 的技术路线图

### 6.1 总体架构：模型概率 vs 市场概率找 edge

```
数据层 → 特征工程 → 边际概率模型 → 去水市场基准 → Edge 检测 → 相关性引擎 → 组合优化 → 资金管理 → CLV 回环
```

### 6.2 特征工程（对标顶级 capper 的信息面）

| 特征族 | 具体特征 | 对应 tipster 直觉 |
|---|---|---|
| 状态/形态 | L5/L10/L20 滚动均值与方差、EWMA、vs 线的 margin（不只命中与否） | "他最近手感如何" |
| 用量 | usage rate、minutes、snap%、target share、touches、投手 pitch count | props 第一驱动因子 |
| 对位 | DvP（对位防守排名）、BvP、对手节奏 pace、对手犯规率/盯防策略 | "这对位好打吗" |
| 情境 | 主客、休息天数、背靠背、海拔、球场因子（park factor）、天气（风/温度对传球与全垒打） | "今天情境顺不顺" |
| 伤病/名单 | 关键队友缺阵标志 + 缺阵时的用量重分配系数、首发确认时间 | 最大的短期 alpha 来源 |
| 市场信号 | 开盘价→现价的 line movement、跨书商分歧、sharp book (Pinnacle/Circa) 与 soft book 价差、限额变化 | "聪明钱在哪边" |
| 剧本 | 让分与总分隐含的比赛剧本、blowout 概率（让分>10 → 垃圾时间风险） | 第 2 节的 narrative |

### 6.3 边际概率模型

- 目标：对每条腿输出 `P(stat > line)`。建议直接建**分布回归**（如负二项/泊松回归、gradient boosting quantile、或分布式输出的 NN）而非二分类——一次推理即可覆盖所有 alt lines。
- 校准（calibration）比排序更重要：用 reliability curve / Brier score 检验，必要时 isotonic 校准。市场对比要求概率绝对值准。
- 基准锚定：把去水后的 sharp book 概率作为先验/特征之一，模型学的是"对市场的残差修正"——这比从零预测体育结果现实得多（市场线本身 8–15% 的失准主要集中在冷门 props：达阵数、擒抱数、长尾球员）。

### 6.4 Edge 检测与相关性引擎

- Edge = `p_model − p_market_devig`，设阈值（如 ≥ 3%）+ 模型置信度过滤。
- 相关性引擎两条路：
  1. **经验共现法**：对常见腿型对（QB 传码 × WR 接码、球星得分 × 球队胜）在历史比赛上统计共现频率，直接得修正乘子 C（3.3 节）；
  2. **模拟法**：对整场比赛做蒙特卡洛（球权级模拟），任意腿组合的联合概率天然涌现，同时得到全部 pairwise ρ。模拟法是书商定价 SGP 的方式，也是能发现"书商 under-priced correlation"的唯一系统化路径。

### 6.5 组合优化（Parlay Constructor）

- 决策变量：从 +EV 腿池中选 2–4 腿组合；
- 目标函数：max 组合 EV（或 max log-growth，即 Kelly 目标）；
- 约束：联合概率下限（打卡率产品要求 P ≥ 0.5 的"稳票"）、同场腿必须 ρ ≥ 0（正相关叙事）或跨场（独立）、排除已知负相关对、SGP 相关性税实测 ≤ 阈值、比价后取最优书商；
- 输出分层：2 腿高地板稳票（含 -200 级去水后 +EV 重水腿作 anchor）/ 3 腿平衡票 / round-robin 铺开方案，对应不同用户风险偏好；
- 资金层：1/4 Kelly + 单票 2% 硬顶 + SGP 总敞口 10% 硬顶。

### 6.6 评估回环

1. **首要指标 CLV**：推荐价 vs 收盘价，正 CLV 率 > 55% 即模型有真 edge（先于 ROI 收敛数千注）；
2. 概率校准监控（Brier / log-loss vs 收盘线去水概率）；
3. 分市场归因：edge 集中在哪些联盟/腿型/情境，收缩到强势域；
4. 影子记录（paper trading）≥ 1000 腿再放大真金。

### 6.7 与 Props.cash 的差异化定位

Props.cash 停在"素材展示"，我们的引擎完成后四步：**去水 → 模型概率 → 相关性定价 → 组合与资金优化**，把"看数据的工具"升级为"直接产出可下单串关票 + EV/置信度/建议注码"的 tipster 级产品。

---

## 7. Props.cash 登录实地考察（2026-07-26，真实账号一手记录）

> 以下为登录真实账号逐页考察的记录，比公开评测更细，直接验证并补充了前文结论。

### 7.1 经典版主表（props.cash/mlb）

- 表结构：`PLAYER | ODDS(L/O/U 双边) | STR 连击 | 2026 | H2H | L5 | L10 | L20 | 2025 | PROJ | DIFF | BvP(PA/H/BA/HH%)`，默认按赛季命中率降序，颜色分档（绿/红）。
- Sections 三视图：**Hit Rates / Batter vs Pitcher / NRFI**（首局无得分专区——本身就是热门串关腿市场）。
- MLB 有 **19 种盘口**（含 Singles/Doubles/Triples、投手 Outs/Hits Allowed/Earned Runs、双向 Fantasy Score）。
- 免费层只显示前 5 行 + 模糊付费墙；按场次过滤也是付费功能（游戏内切片是付费价值主张）。

### 7.2 球员详情页（信息密度惊人，共 12 个面板）

1. **窗口 pills**：2026/H2H/L5/L10/L20/L30/2025 一键切换，主图为逐场柱状图（标对手+日期），虚线是当前盘口线；
2. **Alt Lines 滑杆**（0~5）实时改线看命中率：`0.5→-164/80%，1.5→+350/40%，2.5→+1760/10%`；
3. **情境切片按钮**：HOME/AWAY、LHP/RHP、DAY/NIGHT、REG/PLAYOFFS、0 DAYS REST；
4. **过程质量指标逐场图**（这是公开评测漏掉的大杀器）：Plate Appearances、**Hard Hits、Barrels、Line Drives、Fly Balls、Max Exit Velo** —— 用击球质量判断"结果命中率是运气还是实力"；
5. **今日全阵容表**：1-9 棒每人 BA/BABIP/ISO/WOBA/K%/BB%（切 2026/2025/L15/L30/BvP/RHP）；
6. **Spray Chart + 球场 + 逐小时天气**（风速/温度/时间 —— 棒球全垒打盘的隐藏因子）；
7. **BvP 面板**：对今日投手的全部历史打席，精确到逐球（球种/球速/结果）；
8. **Offensive Splits**：打者 vs RHP/LHP 的 ISO/BA 拆分 + 投手 vs RHB/LHB/BHB 拆分（本例：CES 对左投 BA .700/ISO .900，对右投 BA .143 —— 同一个 83% 命中率球员在不同对位下判若两人）；
9. **Odds 对比（8 家书商）**：同一腿 -165(theScore) 到 -272(Underdog)，价差巨大 —— line shopping 一年省出的就是利润率；
10. **Pitch Analysis**：打者按球种(Fastball/Offspeed/Breaking)的 WHIFF%/BRL%/K% × 投手球种投放占比 —— 球种级对位建模；
11. **Historical Lines**：全队近期"结果 vs 线 vs 赔付"流水（聚合指标：Hit Rate 56%、Avg v Line +0.32）—— 可直接算书商在该市场的定价偏差；
12. **Projections 面板**：该球员全部 11 种盘口的 `PROJ vs LINE vs DIFF` 排序（H +0.09 是唯一正 DIFF，TB -0.4 明显负 DIFF）—— 一眼看出该打谁、该躲谁。

### 7.3 Labs 新版（labs.props.cash，beta）—— 产品进化方向被验证

新版官方目标原话："faster scanning, clearer edges, better context"。三栏布局：

- **左栏 Games**：赛程 + 赔率 + 战绩 + 首发阵容头像；
- **中栏 Prop Lines**：每行 = 球员 + 盘口 + **L10 迷你柱状图** + 赔率 + 命中率 + **MATCHUP 字母评级 (A~F)** + **EDGE 数值 (±0.x)**；
- **右栏 Market Movers**：🔥 Most Researched 人群研究热度榜（带排名升降 ▲▼）。

**决定性发现 —— MATCHUP 评级与命中率经常背离**：

| 例子 | 命中率 | 赔率 | MATCHUP | 解读 |
|---|---|---|---|---|
| Tyler Locklear O0.5 Hits | 80% (L10) | -336 | **F** | 高命中率但赔率被打穿+对位差 → 陷阱腿 |
| Taylor Walls O0.5 H+R+RBI | 74% | -151 | **F** | 同上 |
| Gabriel Moreno O0.5 Singles | 56% | -190 | **A** | 命中率平平但对位极顺 → 价值腿 |
| Drake Baldwin O0.5 Hits | 69% | -250 | **A-** | 评级与数据共振 → 优质锚腿 |

这证明 Props.cash 自己也在从"晒命中率"进化为"**综合评级 + Edge**"——与 HitAI 的 aiScore + Edge 设计完全同向，且我们已经多走了四步（去水、相关性、EV、Kelly）。

- **Filters 面板**：Overs/Unders 切换、Alt Lines 开关、L10 命中率阈值、BvP 筛选、赔率区间 (-356~+12500)、**Save Filter Combos（保存筛选组合）** —— tipster 的"每日选股器"工作流被产品化；
- 免费层有"5 left"研究次数配额。

### 7.4 对 HitAI 的直接启示（按优先级）

1. **补 MATCHUP 独立评级**：把对位因子从 aiScore 里拆出来单独显示字母级（我们的引擎已有 DvP 数据，只差展示层）；
2. **补过程质量维度**：MLB 腿引入 Hard-Hit/Barrel 类"过程指标"作为模型概率的修正项（防连击错觉，SportsDataIO 有 Statcast 类数据）；
3. **补书商价差**：同一腿多书商赔率价差本身就是 Edge 来源（best line vs worst line 常差 15-20 个美式点）；
4. **人群热度反向指标**：Market Movers 式的"散户研究热度"可作为反向信号（热度暴涨的腿通常线已被打穿）；
5. **保存筛选组合 + 每日自动跑**：把 Tipster 的选股器工作流自动化成每日推送。

---

## 参考来源

- Props.cash 官网与评测
  - https://props.cash/
  - https://www.betsmart.co/tool-reviews/props-cash
  - https://www.fantasylife.com/articles/betting/what-is-propscash
  - https://picksandparlays.net/reviews/ai-picks/props-cash
  - https://propfirmreviews.net/blog/props-cash-review/
  - https://www.bettoredge.com/post/props-cash-vs-other-prop-betting-tools
- SGP / 串关策略与相关性
  - https://www.actionnetwork.com/education/same-game-parlay-guide
  - https://oddsindex.com/guides/same-game-parlay-strategy
  - https://oddsindex.com/guides/same-game-parlay-correlation
  - https://oddsindex.com/guides/nba-same-game-parlay-tips
  - https://oddsindex.com/guides/same-game-parlay-vs-traditional-parlay
  - https://wizardofodds.com/article/same-game-parlays-the-mathematics-of-correlation/
  - https://www.oddsshopper.com/articles/betting-101/same-game-parlay-strategy
  - https://oddsindex.com/guides/moneyline-parlay-strategy
- Round Robin / Ladder
  - https://unabated.com/articles/the-round-robin-bet-the-variance-reducing-parlay-play
  - https://www.boydsbets.com/round-robin-bets/
  - https://www.sportsmemo.com/sports-betting-strategy/round-robin-betting-strategy
  - https://oddsindex.com/guides/round-robin-bet
- 去水 / EV / Kelly
  - https://betherosports.com/blog/devigging-methods-explained
  - https://betherosports.com/blog/no-vig-odds-explained
  - https://www.sharkbetting.com/blog/devig-explained
  - https://www.oddsshopper.com/articles/betting-101/how-to-find-the-best-parlay-bets-today-using-expected-value-ev-y10
  - https://oddsindex.com/guides/expected-value-betting-guide
  - https://www.betstamp.com/education/kelly-criterion
  - https://www.bettingexpert.com/academy/advanced-betting-theory/kelly-criterion-explained
  - https://betherosports.com/blog/kelly-criterion-sports-betting
- Favorite-Longshot Bias / CLV
  - https://www.pinnacle.com/betting-resources/en/betting-strategy/what-is-the-favourite-longshot-bias/vun2u32r85ppf4yp
  - https://en.wikipedia.org/wiki/Favourite-longshot_bias
  - https://www.boydsbets.com/favorite-longshot-bias/
  - https://datagolf.com/fav-longshot-not-a-bias
  - https://pikkit.com/blog/what-is-closing-line-value
  - https://www.thelines.com/betting/closing-line-value/
  - https://thecapper.io/capperu/closing-line-value/
  - https://propsbot.ai/glossary/closing-line-value/
- AI / 量化建模
  - https://wsc-sports.com/blog/industry-insights/machine-learning-sports-predictions-behind-big-wins/
  - https://www.sportbotai.com/blog/player-props-betting-strategy-ai-data-profitable-bets
  - https://playerprops.ai/
  - https://vigfreeanalytics.com/calculators/ev-parlay-builder
