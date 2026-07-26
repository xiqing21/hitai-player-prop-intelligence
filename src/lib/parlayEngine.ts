// ============================================================
// HitAI 串关量化引擎 (Parlay Engine)
// 将顶级 Tipster 的串关方法论数学化：
//  1. 单腿真实概率估计（多窗口命中率加权 + 去水市场概率交叉校准）
//  2. 腿间相关性建模（同场同队正相关 / 对位负相关 / 跨场独立）
//  3. 组合联合概率（Bernoulli 两两相关修正）
//  4. EV / 期望值、SGP 重定价税、1/4 Kelly 资金管理
//  5. 三种 Tipster 风格的自动组合生成器
// ============================================================

import { PlayerProp } from '../data/mockData';

// ---------- 赔率数学 ----------

/** 美式赔率 → 欧洲小数赔率 */
export function americanToDecimal(odds: string | number): number {
  const n = typeof odds === 'string' ? parseInt(odds.replace('+', ''), 10) : odds;
  if (isNaN(n) || n === 0) return 1.9;
  return n > 0 ? 1 + n / 100 : 1 + 100 / Math.abs(n);
}

/** 美式赔率 → 含水隐含概率 */
export function americanToImplied(odds: string | number): number {
  return 1 / americanToDecimal(odds);
}

/**
 * 去水 (de-vig)：道具盘口双边合计通常 ~104.5%，
 * 单边近似除以 1.0225（假设水位对称分摊）得到市场真实概率。
 */
export function devig(implied: number): number {
  return Math.min(0.985, implied / 1.0225);
}

// ---------- 单腿概率模型 ----------

export interface LegModel {
  prop: PlayerProp;
  modelProb: number;    // 模型估计的真实命中概率
  marketProb: number;   // 去水后的市场隐含概率
  edge: number;         // modelProb - marketProb（正 = 有价值）
  decimalOdds: number;
}

/**
 * 单腿真实概率：Tipster 视角的多窗口加权 —
 * 近期状态(L5/L10)权重最高，L20/赛季看稳定性，H2H 对位与防守对位做修正，
 * 再与市场去水概率做 35% 收缩（市场是强先验，纯 hit-rate 会高估）。
 */
export function buildLegModel(prop: PlayerProp): LegModel {
  const d = prop.details;
  const rateBlend =
    (d.l5 / 100) * 0.22 +
    (d.l10 / 100) * 0.30 +
    (d.l20 / 100) * 0.16 +
    (d.season / 100) * 0.16 +
    (d.h2h / 100) * 0.16;

  // AI Score 作为 12 维信号的浓缩修正项（±4%）
  const scoreAdj = ((prop.aiScore - 80) / 100) * 0.2;

  const marketProb = devig(americanToImplied(prop.odds));

  // 与市场概率收缩混合：市场占 35% 权重，防止小样本连击错觉
  let modelProb = (rateBlend + scoreAdj) * 0.65 + marketProb * 0.35;
  modelProb = Math.max(0.3, Math.min(0.97, modelProb));

  return {
    prop,
    modelProb,
    marketProb,
    edge: modelProb - marketProb,
    decimalOdds: americanToDecimal(prop.odds),
  };
}

// ---------- 相关性建模 ----------

/**
 * 两腿相关系数 ρ 估计（Tipster 叙事逻辑的量化）：
 *  - 同场同队：进攻爆发是共同因子 → 正相关（安打×总垒打最强）
 *  - 同场对位（投手三振 vs 对方打者安打）→ 负相关
 *  - 跨场：独立 (ρ=0)，这是"高地板"串关的基础
 */
export function estimateCorrelation(a: PlayerProp, b: PlayerProp): number {
  const sameGame =
    a.sport === b.sport &&
    ((a.team === b.team && a.opponent === b.opponent) ||
      (a.team === b.opponent && a.opponent === b.team));

  if (!sameGame) return 0;

  const sameTeam = a.team === b.team;
  const pair = [a.propTypeKey, b.propTypeKey].sort().join('+');

  if (sameTeam) {
    // 同队正相关矩阵（共同受球队进攻环境驱动）
    const POS: Record<string, number> = {
      'Hits+Hits': 0.18,
      'Hits+TotalBases': 0.30,
      'Hits+Runs': 0.28,
      'Runs+TotalBases': 0.26,
      'HomeRuns+TotalBases': 0.35,
      'Hits+HomeRuns': 0.15,
      'Points+Assists': 0.12,
      'Points+3PM': 0.30,
      'Assists+Points': 0.12,
      'Points+Rebounds': 0.06,
      'Assists+Rebounds': 0.05,
      '3PM+3PM': 0.15,
      'Points+Points': 0.10,
    };
    return POS[pair] ?? 0.12;
  }

  // 同场对阵：投手三振多 → 对方打者安打受压制
  const hasStrikeout = a.propTypeKey === 'Strikeouts' || b.propTypeKey === 'Strikeouts';
  const hasBatting = ['Hits', 'TotalBases', 'HomeRuns', 'Runs'].includes(
    a.propTypeKey === 'Strikeouts' ? b.propTypeKey : a.propTypeKey
  );
  if (hasStrikeout && hasBatting) return -0.30;

  // 一般对阵双方 over 类道具轻微正相关（快节奏比赛共同因子）
  return 0.05;
}

// ---------- 组合评估 ----------

export interface ParlayEvaluation {
  legs: LegModel[];
  naiveProb: number;        // 独立假设下的联合概率
  jointProb: number;        // 相关性修正后的联合概率
  combinedDecimal: number;  // 各腿小数赔率乘积（理论赔付）
  bookDecimal: number;      // 庄家 SGP 重定价后的实际赔付（含相关税）
  ev: number;               // 期望值（每 1 单位投注）
  evPct: number;
  kellyPct: number;         // 1/4 Kelly 建议仓位（占资金 %）
  riskLevel: 'Low' | 'Medium' | 'High';
  correlationPairs: { a: string; b: string; rho: number }[];
  sgpTax: number;           // 庄家相关税折价比例
}

/**
 * 联合概率：从独立乘积出发，对每一对腿做 Bernoulli 相关修正：
 * P(A∩B) = pA·pB + ρ·sqrt(pA(1-pA)·pB(1-pB))
 * 多腿时按两两修正因子连乘近似。
 */
export function evaluateParlay(legs: LegModel[]): ParlayEvaluation {
  const naiveProb = legs.reduce((acc, l) => acc * l.modelProb, 1);

  let jointProb = naiveProb;
  const correlationPairs: { a: string; b: string; rho: number }[] = [];
  let positiveCorrPairs = 0;

  for (let i = 0; i < legs.length; i++) {
    for (let j = i + 1; j < legs.length; j++) {
      const pa = legs[i].modelProb;
      const pb = legs[j].modelProb;
      const rho = estimateCorrelation(legs[i].prop, legs[j].prop);
      if (rho !== 0) {
        const pairJoint = pa * pb + rho * Math.sqrt(pa * (1 - pa) * pb * (1 - pb));
        const factor = Math.max(0.5, Math.min(1.6, pairJoint / (pa * pb)));
        jointProb *= factor;
        correlationPairs.push({
          a: legs[i].prop.player,
          b: legs[j].prop.player,
          rho,
        });
        if (rho > 0.08) positiveCorrPairs++;
      }
    }
  }
  jointProb = Math.max(0.01, Math.min(0.97, jointProb));

  const combinedDecimal = legs.reduce((acc, l) => acc * l.decimalOdds, 1);

  // 庄家对同场正相关腿重定价（SGP 税）：每对正相关腿折价 ~7%
  const sgpTax = Math.min(0.25, positiveCorrPairs * 0.07);
  const bookDecimal = combinedDecimal * (1 - sgpTax);

  const ev = jointProb * bookDecimal - 1;

  // 1/4 Kelly：f* = (b·p - q) / b，b = 净赔率
  const b = bookDecimal - 1;
  const kellyFull = b > 0 ? (b * jointProb - (1 - jointProb)) / b : 0;
  const kellyPct = Math.max(0, kellyFull * 0.25 * 100);

  const riskLevel: 'Low' | 'Medium' | 'High' =
    jointProb >= 0.62 ? 'Low' : jointProb >= 0.42 ? 'Medium' : 'High';

  return {
    legs,
    naiveProb,
    jointProb,
    combinedDecimal,
    bookDecimal,
    ev,
    evPct: ev * 100,
    kellyPct,
    riskLevel,
    correlationPairs,
    sgpTax,
  };
}

// ---------- Tipster 风格自动生成器 ----------

export type ParlayStyle = 'anchor' | 'balanced' | 'narrative';

export const STYLE_META: Record<
  ParlayStyle,
  { name: string; desc: string; legCount: number }
> = {
  anchor: {
    name: '稳胆双串',
    desc: '跨场 2 腿 · 全部高地板低线腿 · 联合胜率 ≥65% 的"高地板"打法',
    legCount: 2,
  },
  balanced: {
    name: '平衡三串',
    desc: '跨场 3 腿 · 去相关分散 · EV 优先 · Tipster 最常用的纪律型结构',
    legCount: 3,
  },
  narrative: {
    name: '同场叙事',
    desc: '同场 2-3 腿正相关叙事（进攻爆发共振），赔率被庄家打税但联合概率被低估',
    legCount: 3,
  },
};

function combinations<T>(arr: T[], k: number): T[][] {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const [head, ...rest] = arr;
  return [
    ...combinations(rest, k - 1).map((c) => [head, ...c]),
    ...combinations(rest, k),
  ];
}

function isSameGame(a: PlayerProp, b: PlayerProp): boolean {
  return (
    a.sport === b.sport &&
    ((a.team === b.team && a.opponent === b.opponent) ||
      (a.team === b.opponent && a.opponent === b.team))
  );
}

/**
 * 按 Tipster 风格从盘口池自动生成最优串关候选。
 * 返回按 EV 降序排列的前 N 个组合。
 */
export function generateParlays(
  pool: PlayerProp[],
  style: ParlayStyle,
  topN = 3
): ParlayEvaluation[] {
  const models = pool
    .map(buildLegModel)
    .sort((a, b) => b.edge - a.edge);

  const meta = STYLE_META[style];
  let candidates: LegModel[][] = [];

  if (style === 'anchor') {
    // 高地板：只用模型概率 ≥ 0.78 的腿，且必须跨场
    const anchors = models.filter((m) => m.modelProb >= 0.78).slice(0, 10);
    candidates = combinations(anchors, 2).filter(
      ([a, b]) => !isSameGame(a.prop, b.prop)
    );
  } else if (style === 'balanced') {
    // 平衡：概率 ≥ 0.68 的腿，3 腿全部跨场（完全去相关）
    const solid = models.filter((m) => m.modelProb >= 0.68).slice(0, 12);
    candidates = combinations(solid, 3).filter((legs) =>
      legs.every((x, i) =>
        legs.every((y, j) => i >= j || !isSameGame(x.prop, y.prop))
      )
    );
  } else {
    // 同场叙事：找出存在正相关对的同场组合
    const usable = models.filter((m) => m.modelProb >= 0.55).slice(0, 16);
    const sameGamePairs = combinations(usable, 2).filter(
      ([a, b]) =>
        isSameGame(a.prop, b.prop) &&
        estimateCorrelation(a.prop, b.prop) > 0.08
    );
    // 对每个正相关对，尝试补 1 条跨场稳腿
    const anchorLegs = models.filter((m) => m.modelProb >= 0.8).slice(0, 5);
    for (const pair of sameGamePairs) {
      candidates.push(pair);
      for (const anchor of anchorLegs) {
        if (pair.every((p) => !isSameGame(p.prop, anchor.prop) && p.prop.id !== anchor.prop.id)) {
          candidates.push([...pair, anchor]);
        }
      }
    }
  }

  // 去重（同一组腿 id 集合只保留一次）
  const seen = new Set<string>();
  const evals: ParlayEvaluation[] = [];
  for (const legs of candidates) {
    const key = legs.map((l) => l.prop.id).sort().join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    evals.push(evaluateParlay(legs));
  }

  return evals
    .sort((a, b) => b.ev - a.ev)
    .slice(0, topN);
}

/** 生成可复制的注单文本 */
export function formatBetSlip(ev: ParlayEvaluation): string {
  const lines = ev.legs.map(
    (l, i) =>
      `${i + 1}. ${l.prop.player} (${l.prop.team}) ${l.prop.propType} @ ${l.prop.odds} [${l.prop.bestBookmaker}]`
  );
  return [
    `🎯 HitAI 智能串关 (${ev.legs.length} 腿)`,
    ...lines,
    `组合赔率: ${ev.bookDecimal.toFixed(2)}x | AI 联合胜率: ${(ev.jointProb * 100).toFixed(1)}% | EV: ${ev.evPct >= 0 ? '+' : ''}${ev.evPct.toFixed(1)}%`,
    `建议仓位: ${ev.kellyPct.toFixed(1)}% (1/4 Kelly)`,
  ].join('\n');
}
