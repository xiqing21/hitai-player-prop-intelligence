import React, { useEffect, useMemo, useState } from 'react';
import { PlayerProp } from '../data/mockData';
import {
  buildLegModel,
  evaluateParlay,
  generateParlays,
  formatBetSlip,
  ParlayEvaluation,
  ParlayStyle,
  STYLE_META,
  LegModel,
} from '../lib/parlayEngine';
import { streamChat } from '../lib/deepseek';
import { fetchTodayGames, LiveGame } from '../lib/sportsdata';
import { Button } from './ui/button';
import { useToast } from './ui/toast-manager';
import {
  Layers,
  Plus,
  X,
  Sparkles,
  Copy,
  Zap,
  Link2,
  TrendingUp,
  ShieldCheck,
  BookOpen,
  ChevronDown,
  Radio,
  Bot,
  RefreshCw,
} from 'lucide-react';

interface ParlayBuilderViewProps {
  propsList: PlayerProp[];
  onOpenContext: (prop: PlayerProp) => void;
}

// Tipster 六步方法论（研究提炼，硬编码展示于方法论面板）
const METHODOLOGY_STEPS = [
  {
    title: '① 低线高地板选腿',
    body: '顶级 Tipster 不追高赔率，而是找 "Over 0.5 安打"、"Over 9.5 得分" 这类低线腿 — 单腿命中率 78%+ 是串关的地基。赔率 -200 不代表没价值，关键看模型概率是否高于去水后的市场概率。',
  },
  {
    title: '② 多窗口一致性验证',
    body: 'L5 / L10 / L20 / 赛季 / H2H 五个窗口同时达标才算"状态真实"。只看 L5 连击是散户错觉 — 小样本连击可能只是方差，L20 与赛季数据是稳定性的底座。',
  },
  {
    title: '③ 对位与环境修正',
    body: '打者 vs 投手左右手拆分、对方防守 DvP 排名、主客场、天气风向（棒球）、背靠背疲劳（篮球）。对位数据差的连击腿要果断放弃。',
  },
  {
    title: '④ 相关性结构设计',
    body: '高地板串 → 跨场去相关（一场爆冷不拖垮另一腿）；叙事串 → 同队正相关共振（球队进攻爆发时安打+总垒打+得分一起兑现），此时真实联合概率高于独立乘积，庄家打税不足就有套利空间。',
  },
  {
    title: '⑤ EV 与去水验证',
    body: '腿好不等于串好。把每腿赔率去水得到市场真实概率，模型概率 - 市场概率 = Edge。只串 Edge > 0 的腿，联合 EV 为正才下注。庄家 SGP 相关税平均 20%+，负 EV 的"好腿组合"长期必输。',
  },
  {
    title: '⑥ Kelly 纪律与 CLV 复盘',
    body: '用 1/4 Kelly 控制仓位（串关方差大，全 Kelly 会破产）。长期赢家的标志不是短期战绩而是 CLV — 你的下注赔率是否持续优于收盘线。每天复盘，赢在纪律。',
  },
];

export const ParlayBuilderView: React.FC<ParlayBuilderViewProps> = ({
  propsList,
  onOpenContext,
}) => {
  const { toast } = useToast();
  const [ticketIds, setTicketIds] = useState<string[]>([]);
  const [genStyle, setGenStyle] = useState<ParlayStyle | null>(null);
  const [candidates, setCandidates] = useState<ParlayEvaluation[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [aiLoading, setAiLoading] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);
  const [liveGames, setLiveGames] = useState<LiveGame[]>([]);
  const [liveError, setLiveError] = useState(false);

  // 实时赛程（SportsDataIO）
  useEffect(() => {
    fetchTodayGames()
      .then((g) => setLiveGames(g.slice(0, 12)))
      .catch(() => setLiveError(true));
  }, []);

  const legModels: LegModel[] = useMemo(
    () =>
      ticketIds
        .map((id) => propsList.find((p) => p.id === id))
        .filter((p): p is PlayerProp => !!p)
        .map(buildLegModel),
    [ticketIds, propsList]
  );

  const evaluation = legModels.length >= 2 ? evaluateParlay(legModels) : null;

  const poolModels = useMemo(
    () => propsList.map(buildLegModel).sort((a, b) => b.edge - a.edge),
    [propsList]
  );

  const toggleLeg = (id: string) => {
    setAiAnalysis('');
    setTicketIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length >= 4
          ? (toast({ title: '最多 4 腿', description: '纪律：串关腿数越多方差越大，Tipster 极少超过 4 腿', type: 'info' }), prev)
          : [...prev, id]
    );
  };

  const handleGenerate = (style: ParlayStyle) => {
    setGenStyle(style);
    const results = generateParlays(propsList, style, 3);
    setCandidates(results);
    if (results.length === 0) {
      toast({
        title: '当前筛选池无符合组合',
        description: '试试切换赛事筛选或放宽风险等级',
        type: 'info',
      });
    }
  };

  const loadCandidate = (ev: ParlayEvaluation) => {
    setTicketIds(ev.legs.map((l) => l.prop.id));
    setAiAnalysis('');
  };

  const handleCopy = () => {
    if (!evaluation) return;
    navigator.clipboard.writeText(formatBetSlip(evaluation));
    toast({
      title: '串关注单已复制！',
      description: `${evaluation.legs.length} 腿 · 组合赔率 ${evaluation.bookDecimal.toFixed(2)}x`,
      type: 'success',
    });
  };

  // DeepSeek 实时 AI 拆解
  const handleAiAnalysis = async () => {
    if (!evaluation || aiLoading) return;
    setAiLoading(true);
    setAiAnalysis('');

    const legsDesc = evaluation.legs
      .map((l, i) => {
        const p = l.prop;
        return `腿${i + 1}: ${p.player}(${p.team} ${p.sport}) ${p.propType} @ ${p.odds}，对阵${p.opponent}(${p.opponentPitcherOrDef})。L5命中${p.details.l5}% L10命中${p.details.l10}% L20命中${p.details.l20}% 赛季${p.details.season}% H2H${p.details.h2h}%，对位${p.details.dvp}，模型概率${(l.modelProb * 100).toFixed(1)}%，市场去水概率${(l.marketProb * 100).toFixed(1)}%，Edge ${(l.edge * 100).toFixed(1)}%。聪明钱:${p.sharpMoney.detected ? p.sharpMoney.movement : '无异动'}。背景:${p.aiReasoning}`;
      })
      .join('\n');

    const corrDesc = evaluation.correlationPairs.length
      ? evaluation.correlationPairs.map((c) => `${c.a}×${c.b} ρ=${c.rho}`).join('; ')
      : '各腿跨场独立';

    try {
      await streamChat(
        [
          {
            role: 'system',
            content:
              '你是 HitAI 的首席串关分析师，具备顶级 Tipster 的判断力。用中文简洁输出，用 emoji 分节，不超过 400 字。结构：🎯 总评(一句话结论+是否值得下注)；🦵 逐腿风险点(每腿一行，指出最大隐患)；🔗 相关性叙事(这个组合的故事线是否成立)；⚠️ 反方视角(最可能让这张票失败的一个场景)；💰 仓位建议。',
          },
          {
            role: 'user',
            content: `请拆解这张串关票：\n${legsDesc}\n\n引擎计算：独立联合概率${(evaluation.naiveProb * 100).toFixed(1)}%，相关性修正后${(evaluation.jointProb * 100).toFixed(1)}%，组合赔率${evaluation.bookDecimal.toFixed(2)}x（SGP税${(evaluation.sgpTax * 100).toFixed(0)}%），EV ${evaluation.evPct.toFixed(1)}%，1/4 Kelly建议仓位${evaluation.kellyPct.toFixed(1)}%。相关性：${corrDesc}`,
          },
        ],
        (full) => setAiAnalysis(full),
        { temperature: 0.6, maxTokens: 800 }
      );
    } catch {
      setAiAnalysis(
        '⚠️ DeepSeek 实时分析暂不可用（请检查 API 配置）。\n\n引擎本地结论：' +
          `该组合相关性修正后联合胜率 ${(evaluation.jointProb * 100).toFixed(1)}%，EV ${evaluation.evPct >= 0 ? '+' : ''}${evaluation.evPct.toFixed(1)}%，` +
          (evaluation.ev > 0
            ? '为正期望组合，可按 Kelly 建议小仓位跟进。'
            : '为负期望组合，建议放弃或替换低 Edge 腿。')
      );
    } finally {
      setAiLoading(false);
    }
  };

  const fmtPct = (x: number) => `${(x * 100).toFixed(1)}%`;

  return (
    <div className="space-y-5">
      {/* ======= 顶部标题 + 实时赛程 ======= */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-base font-bold text-[#e8ecf1] flex items-center gap-2">
            <Link2 className="w-4 h-4 text-amber-400" />
            AI 串关引擎 <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">Parlay Engine</span>
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">
            复刻顶级 Tipster 方法论 · 相关性建模 × 去水 EV × 1/4 Kelly · DeepSeek 实时拆解
          </p>
        </div>
        <button
          onClick={() => setShowMethodology((s) => !s)}
          className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Tipster 六步方法论
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMethodology ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* ======= 方法论面板 ======= */}
      {showMethodology && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 animate-fadeIn">
          {METHODOLOGY_STEPS.map((step) => (
            <div
              key={step.title}
              className="p-4 rounded-xl bg-[#0d1218] border border-[#232d3a] hover:border-amber-500/40 transition-colors"
            >
              <div className="text-xs font-bold text-amber-400">{step.title}</div>
              <p className="text-[11px] text-[#94a3b8] mt-1.5 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* ======= SportsDataIO 实时赛程条 ======= */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-2.5 py-1 shrink-0">
          <Radio className="w-3 h-3 animate-pulse" />
          {liveError ? '实时数据离线' : 'SportsDataIO 实时'}
        </span>
        {liveGames.map((g) => (
          <div
            key={`${g.sport}-${g.gameId}`}
            className="shrink-0 px-3 py-1.5 rounded-lg bg-[#0d1218] border border-[#232d3a] text-[10px] font-mono text-[#94a3b8]"
          >
            <span className="text-violet-400 mr-1.5">{g.sport}</span>
            <span className="text-[#e8ecf1]">{g.awayTeam}</span>
            {g.awayScore != null && g.homeScore != null && g.status !== 'Scheduled' ? (
              <span className="text-amber-400 mx-1">{g.awayScore}:{g.homeScore}</span>
            ) : (
              <span className="mx-1">@</span>
            )}
            <span className="text-[#e8ecf1]">{g.homeTeam}</span>
            <span className="ml-1.5 text-[#64748b]">
              {g.status === 'Final' ? '完场' : g.status === 'InProgress' ? '进行中' : (g.overUnder != null ? `O/U ${g.overUnder}` : '未开赛')}
            </span>
          </div>
        ))}
        {!liveError && liveGames.length === 0 && (
          <span className="text-[10px] text-[#64748b] font-mono">加载今日赛程中…</span>
        )}
      </div>

      {/* ======= AI 一键生成 ======= */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-600/10 via-[#0d1218] to-amber-500/5 border border-violet-500/25">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-violet-400" />
          <span className="text-sm font-bold text-[#e8ecf1]">AI 一键生成串关</span>
          <span className="text-[10px] text-[#64748b]">基于当前筛选池 {propsList.length} 条盘口 · 引擎穷举 + EV 排序</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(STYLE_META) as ParlayStyle[]).map((style) => (
            <button
              key={style}
              onClick={() => handleGenerate(style)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                genStyle === style
                  ? 'bg-violet-600 text-white border-violet-500 shadow-violet-glow'
                  : 'bg-[#151b24] text-[#94a3b8] border-[#232d3a] hover:border-violet-500/50 hover:text-[#e8ecf1]'
              }`}
              title={STYLE_META[style].desc}
            >
              {STYLE_META[style].name}
              <span className="block text-[9px] font-normal opacity-70 mt-0.5">{STYLE_META[style].desc.split('·')[0].trim()}</span>
            </button>
          ))}
        </div>

        {/* 生成候选 */}
        {candidates.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-4">
            {candidates.map((c, idx) => (
              <div
                key={idx}
                onClick={() => loadCandidate(c)}
                className="p-3.5 rounded-xl bg-[#0d1218] border border-[#232d3a] hover:border-amber-500/60 cursor-pointer transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-violet-300">候选 #{idx + 1} · {c.legs.length} 腿</span>
                  <span className={`text-xs font-mono font-bold ${c.ev >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    EV {c.evPct >= 0 ? '+' : ''}{c.evPct.toFixed(1)}%
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {c.legs.map((l) => (
                    <div key={l.prop.id} className="text-[11px] text-[#e8ecf1] truncate">
                      <span className="text-amber-400 font-mono">{(l.modelProb * 100).toFixed(0)}%</span>{' '}
                      {l.prop.player} <span className="text-[#64748b]">{l.prop.propType}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#232d3a] text-[10px] font-mono">
                  <span className="text-[#94a3b8]">联合 {fmtPct(c.jointProb)}</span>
                  <span className="text-amber-400">{c.bookDecimal.toFixed(2)}x</span>
                  <span className="text-violet-300 group-hover:text-amber-400 transition-colors">点击载入 →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ======= 主体：腿池 + 注单 ======= */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* 候选腿池 */}
        <div className="lg:col-span-3 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#e8ecf1] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" /> 候选腿池
            </h3>
            <span className="text-[10px] text-[#64748b] font-mono">按 Edge (模型概率−市场概率) 降序</span>
          </div>
          <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
            {poolModels.map((m) => {
              const p = m.prop;
              const inTicket = ticketIds.includes(p.id);
              return (
                <div
                  key={p.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    inTicket
                      ? 'bg-amber-500/10 border-amber-500/50'
                      : 'bg-[#0d1218] border-[#232d3a] hover:border-[#3a4656]'
                  }`}
                >
                  <button
                    onClick={() => toggleLeg(p.id)}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                      inTicket
                        ? 'bg-amber-500 text-black'
                        : 'bg-[#151b24] border border-[#232d3a] text-[#94a3b8] hover:text-amber-400 hover:border-amber-500/50'
                    }`}
                    title={inTicket ? '移出注单' : '加入注单'}
                  >
                    {inTicket ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>

                  <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onOpenContext(p)}>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#e8ecf1] truncate">{p.player}</span>
                      <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-violet-500/15 text-violet-300 shrink-0">{p.sport}</span>
                      <span className="text-[10px] text-[#64748b] shrink-0">{p.team} vs {p.opponent}</span>
                    </div>
                    <div className="text-[11px] text-[#94a3b8] truncate mt-0.5">
                      {p.propType} @ {p.odds} · {p.bestBookmaker}
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono">
                    <div className="text-xs font-bold text-amber-400">{(m.modelProb * 100).toFixed(0)}%</div>
                    <div className={`text-[10px] ${m.edge >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {m.edge >= 0 ? '+' : ''}{(m.edge * 100).toFixed(1)}% edge
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 注单面板 */}
        <div className="lg:col-span-2">
          <div className="sticky top-20 p-4 rounded-2xl bg-[#0d1218] border border-[#232d3a] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#e8ecf1] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" /> 我的串关票
              </h3>
              {ticketIds.length > 0 && (
                <button
                  onClick={() => { setTicketIds([]); setAiAnalysis(''); }}
                  className="text-[10px] text-[#64748b] hover:text-red-400 flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> 清空
                </button>
              )}
            </div>

            {legModels.length === 0 && (
              <div className="text-center py-8 text-[#64748b] text-xs">
                从左侧腿池点 <Plus className="w-3 h-3 inline" /> 添加 2-4 腿<br />
                或用上方「AI 一键生成」
              </div>
            )}

            {/* 已选腿 */}
            {legModels.map((l, i) => (
              <div key={l.prop.id} className="flex items-center gap-2 p-2.5 rounded-lg bg-[#151b24] border border-[#232d3a]">
                <span className="w-5 h-5 rounded bg-amber-500 text-black text-[10px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-[#e8ecf1] truncate">{l.prop.player} · {l.prop.propType}</div>
                  <div className="text-[10px] text-[#64748b] font-mono">{l.prop.odds} · 模型 {(l.modelProb * 100).toFixed(0)}%</div>
                </div>
                <button onClick={() => toggleLeg(l.prop.id)} className="text-[#64748b] hover:text-red-400 shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* 引擎指标 */}
            {evaluation && (
              <>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-[#151b24] border border-[#232d3a]">
                    <div className="text-lg font-mono font-bold text-amber-400">{fmtPct(evaluation.jointProb)}</div>
                    <div className="text-[9px] text-[#64748b]">AI 联合胜率 (相关性修正)</div>
                    <div className="text-[9px] text-[#64748b] font-mono">独立假设 {fmtPct(evaluation.naiveProb)}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#151b24] border border-[#232d3a]">
                    <div className="text-lg font-mono font-bold text-[#e8ecf1]">{evaluation.bookDecimal.toFixed(2)}x</div>
                    <div className="text-[9px] text-[#64748b]">组合赔率{evaluation.sgpTax > 0 ? ` (含SGP税 -${(evaluation.sgpTax * 100).toFixed(0)}%)` : ''}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#151b24] border border-[#232d3a]">
                    <div className={`text-lg font-mono font-bold ${evaluation.ev >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {evaluation.evPct >= 0 ? '+' : ''}{evaluation.evPct.toFixed(1)}%
                    </div>
                    <div className="text-[9px] text-[#64748b]">期望值 EV</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#151b24] border border-[#232d3a]">
                    <div className="text-lg font-mono font-bold text-violet-300">{evaluation.kellyPct.toFixed(1)}%</div>
                    <div className="text-[9px] text-[#64748b]">1/4 Kelly 建议仓位</div>
                  </div>
                </div>

                {/* 相关性提示 */}
                {evaluation.correlationPairs.length > 0 ? (
                  <div className="p-2.5 rounded-lg bg-violet-600/10 border border-violet-500/25 text-[10px] text-violet-200 space-y-1">
                    <div className="flex items-center gap-1 font-bold"><Link2 className="w-3 h-3" /> 相关性结构</div>
                    {evaluation.correlationPairs.map((c, i) => (
                      <div key={i} className="font-mono">
                        {c.a} × {c.b}: ρ={c.rho > 0 ? '+' : ''}{c.rho}{' '}
                        {c.rho > 0 ? '(同场共振↑联合概率)' : '(对位压制↓联合概率)'}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[10px] text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3" /> 各腿跨场独立 · 高地板去相关结构
                  </div>
                )}

                <div className={`p-2 rounded-lg text-center text-[10px] font-bold ${
                  evaluation.ev > 0.03
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : evaluation.ev > -0.02
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      : 'bg-red-500/15 text-red-400 border border-red-500/30'
                }`}>
                  {evaluation.ev > 0.03
                    ? '✅ 正期望组合 · 引擎判定可跟进'
                    : evaluation.ev > -0.02
                      ? '⚖️ 边际组合 · 建议小仓位或替换弱腿'
                      : '🚫 负期望组合 · 长期必输，建议放弃'}
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-2">
                  <Button variant="amber" size="sm" onClick={handleCopy} className="flex-1 gap-1.5 text-xs">
                    <Copy className="w-3.5 h-3.5" /> 复制注单
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleAiAnalysis}
                    disabled={aiLoading}
                    className="flex-1 gap-1.5 text-xs bg-violet-600 hover:bg-violet-500 text-white"
                  >
                    {aiLoading ? <Bot className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    {aiLoading ? 'DeepSeek 分析中' : 'AI 深度拆解'}
                  </Button>
                </div>

                {/* AI 拆解结果 */}
                {aiAnalysis && (
                  <div className="p-3 rounded-xl bg-[#151b24] border border-violet-500/30 text-[11px] text-[#e8ecf1] leading-relaxed whitespace-pre-wrap animate-fadeIn">
                    <div className="flex items-center gap-1.5 text-violet-300 font-bold mb-1.5 text-[10px]">
                      <Bot className="w-3.5 h-3.5" /> DeepSeek 实时拆解
                    </div>
                    {aiAnalysis}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
