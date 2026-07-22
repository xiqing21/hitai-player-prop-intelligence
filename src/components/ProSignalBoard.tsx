import React, { useState } from 'react';
import { PlayerProp, PRO_SIGNAL_BOARD_PROPS } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowUpDown, Lock, Sparkles, Copy, ChevronRight, Filter } from 'lucide-react';
import { useToast } from './ui/toast-manager';

interface ProSignalBoardProps {
  propsList: PlayerProp[];
  onOpenContext: (prop: PlayerProp) => void;
  onTrackProp: (prop: PlayerProp) => void;
  onOpenPricing: () => void;
}

type SortField = 'aiScore' | 'edge' | 'l10' | 'player' | 'line';

export const ProSignalBoard: React.FC<ProSignalBoardProps> = ({
  propsList,
  onOpenContext,
  onTrackProp,
  onOpenPricing,
}) => {
  const { toast } = useToast();
  const [sortField, setSortField] = useState<SortField>('aiScore');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [timeframe, setTimeframe] = useState<'L5' | 'L10' | 'L20' | 'Season'>('L10');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedList = [...propsList].sort((a, b) => {
    let valA: any = a.aiScore;
    let valB: any = b.aiScore;

    if (sortField === 'edge') {
      valA = a.details.edge;
      valB = b.details.edge;
    } else if (sortField === 'l10') {
      valA = a.details.l10;
      valB = b.details.l10;
    } else if (sortField === 'player') {
      valA = a.player;
      valB = b.player;
    } else if (sortField === 'line') {
      valA = a.line;
      valB = b.line;
    }

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleCopy = (prop: PlayerProp, e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy = `${prop.player} (${prop.team}) - ${prop.propType} @ ${prop.odds} | HitAI Score: ${prop.aiScore}`;
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: '已复制 Pro 信号！',
      description: `${prop.player} ${prop.propType} ${prop.odds}`,
      type: 'success',
    });
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-7xl mx-auto">
      {/* Table Bar Info */}
      <div className="flex items-center justify-between gap-4 bg-[#0d1218] p-4 rounded-xl border border-[#232d3a]">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-[#e8ecf1]">Pro 信号看板 (SignalBoard)</span>
          <span className="text-[11px] text-[#64748b] hidden sm:inline">| 对标 Props.cash 完整度，叠加 12 维 AI Score</span>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1 bg-[#151b24] p-1 rounded-lg border border-[#232d3a]">
          {(['L5', 'L10', 'L20', 'Season'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all ${
                timeframe === tf
                  ? 'bg-amber-500 text-black font-semibold shadow-sm'
                  : 'text-[#94a3b8] hover:text-[#e8ecf1]'
              }`}
            >
              {tf === 'Season' ? '2026赛季' : `近${tf.replace('L', '')}场`}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#151b24] border-b border-[#232d3a] text-[#94a3b8] font-mono uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4 font-semibold">排名</th>
                <th className="py-3 px-4 font-semibold cursor-pointer hover:text-amber-400" onClick={() => handleSort('player')}>
                  <div className="flex items-center gap-1">
                    <span>球员 & 球队</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 font-semibold">盘口 & 盘口线</th>
                <th className="py-3 px-4 font-semibold">最佳赔率</th>
                <th className="py-3 px-4 font-semibold cursor-pointer hover:text-amber-400" onClick={() => handleSort('aiScore')}>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Sparkles className="w-3 h-3 fill-amber-400" />
                    <span>AI 评分</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 font-semibold text-center cursor-pointer hover:text-emerald-400" onClick={() => handleSort('l10')}>
                  <span>{timeframe} 命中率</span>
                </th>
                <th className="py-3 px-4 font-semibold text-center">H2H 对战</th>
                <th className="py-3 px-4 font-semibold text-center">DvP 防守</th>
                <th className="py-3 px-4 font-semibold text-center">AI 预测</th>
                <th className="py-3 px-4 font-semibold text-center cursor-pointer hover:text-violet-400" onClick={() => handleSort('edge')}>
                  <span>EDGE 优势</span>
                </th>
                <th className="py-3 px-4 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232d3a]">
              {sortedList.map((prop) => (
                <tr
                  key={prop.id}
                  onClick={() => onOpenContext(prop)}
                  className="hover:bg-[#151b24]/80 transition-colors cursor-pointer group"
                >
                  {/* Rank */}
                  <td className="py-3.5 px-4 font-mono font-bold text-amber-400">
                    #{prop.rank}
                  </td>

                  {/* Player & Team */}
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-[#e8ecf1] group-hover:text-amber-400 transition-colors">
                      {prop.player}
                    </div>
                    <div className="text-[10px] text-[#64748b]">
                      {prop.team} ({prop.sport}) · vs {prop.opponent}
                    </div>
                  </td>

                  {/* Prop */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-xs text-[#e8ecf1] bg-[#151b24] px-2 py-1 rounded border border-[#232d3a]">
                      {prop.propType}
                    </span>
                  </td>

                  {/* Odds */}
                  <td className="py-3.5 px-4 font-mono text-xs text-[#94a3b8]">
                    <span className="text-[#e8ecf1] font-semibold">{prop.odds}</span>
                    <span className="text-[10px] text-[#64748b] ml-1">({prop.bestBookmaker})</span>
                  </td>

                  {/* AI Score */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-base font-bold text-amber-400">{prop.aiScore}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                        {prop.aiGrade}
                      </span>
                    </div>
                  </td>

                  {/* Hitrate */}
                  <td className="py-3.5 px-4 text-center font-mono font-semibold">
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        prop.details.l10 >= 80
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : prop.details.l10 >= 60
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {timeframe === 'L5'
                        ? `${prop.details.l5}%`
                        : timeframe === 'L20'
                        ? `${prop.details.l20}%`
                        : timeframe === 'Season'
                        ? `${prop.details.season}%`
                        : `${prop.details.l10}%`}
                    </span>
                  </td>

                  {/* H2H */}
                  <td className="py-3.5 px-4 text-center font-mono text-[#94a3b8]">
                    {prop.details.h2h}%
                  </td>

                  {/* DvP */}
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-[#94a3b8]">
                    {prop.details.dvp}
                  </td>

                  {/* PROJ */}
                  <td className="py-3.5 px-4 text-center font-mono text-[#e8ecf1] font-medium">
                    {prop.details.proj}
                  </td>

                  {/* EDGE */}
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-violet-400">
                    +{prop.details.edge}%
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleCopy(prop, e)}
                        title="复制注单"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#94a3b8] hover:text-amber-400" />
                      </Button>
                      <Button
                        variant="amber"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenContext(prop);
                        }}
                        className="gap-1 text-[11px] h-7 px-2.5"
                      >
                        <span>拆解</span>
                        <ChevronRight className="w-3 h-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Locked Signals Paywall Banner */}
        <div className="p-6 bg-gradient-to-r from-[#151b24] via-[#1a1224] to-[#151b24] border-t border-[#232d3a] text-center flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#e8ecf1]">升级 Pro / Elite 解锁剩余 18 条高价值 AI 信号</h4>
            <p className="text-xs text-[#94a3b8] mt-1 max-w-md">
              包含全运动套利机会、Sharp Money 聪明钱实时报警及自定义自然语言推演引擎。
            </p>
          </div>
          <Button
            variant="amber"
            onClick={onOpenPricing}
            className="gap-1.5 shadow-amber-glow font-semibold mt-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>立即解锁全量 SignalBoard</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
