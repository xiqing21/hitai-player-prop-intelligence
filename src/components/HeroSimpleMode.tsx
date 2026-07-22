import React, { useState } from 'react';
import { PlayerProp } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Copy, Sparkles, ChevronDown, ChevronUp, BookmarkPlus, Check, ArrowUpRight, Flame } from 'lucide-react';
import { useToast } from './ui/toast-manager';

interface HeroSimpleModeProps {
  propsList: PlayerProp[];
  onOpenContext: (prop: PlayerProp) => void;
  onTrackProp: (prop: PlayerProp) => void;
  trackedPropIds: string[];
}

export const HeroSimpleMode: React.FC<HeroSimpleModeProps> = ({
  propsList,
  onOpenContext,
  onTrackProp,
  trackedPropIds,
}) => {
  const { toast } = useToast();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCopy = (prop: PlayerProp, e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy = `${prop.player} (${prop.team}) - ${prop.propType} @ ${prop.odds} (${prop.bestBookmaker}) | HitAI Score: ${prop.aiScore}`;
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: '已复制注单至剪贴板！',
      description: `${prop.player} ${prop.propType} ${prop.odds} (${prop.bestBookmaker})`,
      type: 'success',
    });
  };

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
      {propsList.length === 0 ? (
        <div className="text-center py-12 bg-[#0d1218] rounded-xl border border-[#232d3a]">
          <p className="text-sm text-[#94a3b8]">未找到符合筛选条件的 AI 推荐信号。</p>
        </div>
      ) : (
        propsList.map((prop) => {
          const isTop = prop.rank === 1;
          const isTracked = trackedPropIds.includes(prop.id);
          const isExpanded = expandedId === prop.id;

          return (
            <div
              key={prop.id}
              onClick={() => onOpenContext(prop)}
              className={`relative rounded-xl p-5 transition-all cursor-pointer border ${
                isTop
                  ? 'bg-gradient-to-br from-[#151b24] via-[#0d1218] to-[#120d18] border-amber-500/50 shadow-amber-glow'
                  : 'bg-[#0d1218] border-[#232d3a] hover:border-[#334155]'
              }`}
            >
              {/* Rank Badge */}
              <div
                className={`absolute -top-3 right-6 px-3 py-0.5 rounded-full text-xs font-mono font-bold flex items-center gap-1 shadow-md ${
                  isTop
                    ? 'bg-amber-500 text-black shadow-amber-glow'
                    : 'bg-[#1e2630] text-[#94a3b8] border border-[#334155]'
                }`}
              >
                {isTop && <Flame className="w-3 h-3 text-black fill-black" />}
                <span>★{prop.rank}</span>
              </div>

              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                {/* Player & Meta */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-bold text-[#e8ecf1] tracking-tight group-hover:text-amber-400 transition-colors">
                      {prop.player}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {prop.team}
                    </span>
                    <span className="text-xs text-[#64748b] hidden sm:inline">vs {prop.opponent} ({prop.opponentPitcherOrDef})</span>
                  </div>
                  <div className="text-xs text-[#94a3b8] mt-1">{prop.batOrStyle}</div>

                  {/* Prop Details Row */}
                  <div className="flex items-center gap-2.5 mt-3 flex-wrap">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-[#151b24] text-amber-400 border border-[#232d3a]">
                      {prop.propType}
                    </span>
                    <span className="font-mono text-xs text-[#94a3b8] bg-[#151b24] px-2 py-1 rounded border border-[#232d3a]">
                      {prop.odds} <span className="text-[10px] text-[#64748b]">({prop.bestBookmaker})</span>
                    </span>

                    <Badge variant="amber" className="gap-1 font-mono">
                      <ArrowUpRight className="w-3 h-3" />
                      {prop.valueAdvantage}
                    </Badge>

                    <Badge
                      variant={prop.riskLevel === 'Low' ? 'emerald' : 'amber'}
                      className="font-mono"
                    >
                      {prop.riskNote}
                    </Badge>
                  </div>
                </div>

                {/* AI Score Box */}
                <div className="flex sm:flex-col items-center justify-between sm:justify-center bg-[#151b24] p-3 rounded-xl border border-[#232d3a] min-w-[100px] text-center shrink-0">
                  <div className="text-3xl font-mono font-light text-amber-400 leading-none tracking-tight">
                    {prop.aiScore}
                  </div>
                  <div className="text-[10px] uppercase font-mono text-[#64748b] mt-1 tracking-wider">
                    AI 评分 ({prop.aiGrade})
                  </div>
                </div>
              </div>

              {/* Natural Language AI Reason */}
              <div className="mt-4 p-3.5 rounded-lg bg-[#151b24]/90 border-l-4 border-amber-500 text-xs text-[#94a3b8] leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#e8ecf1] font-semibold">AI 推荐逻辑: </strong>
                  {prop.aiReasoning}
                </div>
              </div>

              {/* Accordion Expanded Details Preview */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-[#232d3a] grid grid-cols-2 sm:grid-cols-4 gap-3 text-center bg-[#151b24]/50 p-3 rounded-lg animate-fadeIn">
                  <div>
                    <div className="text-[10px] text-[#64748b] font-mono">近10场命中率</div>
                    <div className="text-sm font-mono font-semibold text-emerald-400 mt-0.5">{prop.details.l10}%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#64748b] font-mono">AI 预测值</div>
                    <div className="text-sm font-mono font-semibold text-amber-400 mt-0.5">{prop.details.proj}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#64748b] font-mono">市场 EDGE 优势</div>
                    <div className="text-sm font-mono font-semibold text-violet-400 mt-0.5">+{prop.details.edge}%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#64748b] font-mono">30日历史战绩</div>
                    <div className="text-sm font-mono font-semibold text-[#e8ecf1] mt-0.5">
                      {prop.backtest.wins}胜 {prop.backtest.losses}负
                    </div>
                  </div>
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[#232d3a]/60">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => toggleExpand(prop.id, e)}
                    className="gap-1 text-xs"
                  >
                    <span>{isExpanded ? '收起简报' : '查看拆解'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenContext(prop);
                    }}
                    className="gap-1 text-xs text-violet-400 hover:text-violet-300 hover:bg-violet-500/10"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>深入 AI Context</span>
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant={isTracked ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onTrackProp(prop);
                    }}
                    className={`gap-1 text-xs ${isTracked ? 'border-emerald-500/40 text-emerald-400' : ''}`}
                  >
                    {isTracked ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    <span>{isTracked ? '已加入跟单' : '跟单'}</span>
                  </Button>

                  <Button
                    variant="amber"
                    size="sm"
                    onClick={(e) => handleCopy(prop, e)}
                    className="gap-1.5 font-semibold text-xs"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>一键复制</span>
                  </Button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
