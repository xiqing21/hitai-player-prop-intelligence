import React from 'react';
import { PlayerProp } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { X, Sparkles, TrendingUp, ShieldCheck, Copy, BookmarkPlus, ArrowUpRight, Award } from 'lucide-react';
import { useToast } from './ui/toast-manager';

interface AiContextDrawerProps {
  prop: PlayerProp | null;
  onClose: () => void;
  onTrackProp: (prop: PlayerProp) => void;
  isTracked: boolean;
}

export const AiContextDrawer: React.FC<AiContextDrawerProps> = ({
  prop,
  onClose,
  onTrackProp,
  isTracked,
}) => {
  const { toast } = useToast();

  if (!prop) return null;

  const handleCopy = () => {
    const textToCopy = `${prop.player} (${prop.team}) - ${prop.propType} @ ${prop.odds} (${prop.bestBookmaker}) | HitAI Context Score: ${prop.aiScore}`;
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: '已复制注单至剪贴板！',
      description: `${prop.player} ${prop.propType} ${prop.odds}`,
      type: 'success',
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Side Panel Content */}
      <div className="w-full max-w-lg bg-[#0d1218] border-l border-[#232d3a] h-full overflow-y-auto flex flex-col justify-between shadow-2xl p-6 relative animate-slideLeft">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#232d3a]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#e8ecf1]">AI 信号上下文 (Signal Context)</h3>
                <span className="text-[10px] text-[#64748b]">HitAI 深度量化推理引擎 v4.0</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#151b24] border border-[#232d3a] flex items-center justify-center text-[#94a3b8] hover:text-[#e8ecf1] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Player Header Banner */}
          <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-[#151b24] via-[#1a1c28] to-[#151b24] border border-[#232d3a]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-[#e8ecf1] tracking-tight">{prop.player}</h2>
                  <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-500 text-black shadow-amber-glow">
                    ★{prop.rank}
                  </span>
                </div>
                <div className="text-xs text-[#94a3b8] mt-1">
                  {prop.team} ({prop.sport}) · {prop.batOrStyle}
                </div>
                <div className="text-xs text-[#64748b] mt-0.5">
                  对阵 {prop.opponent} ({prop.opponentPitcherOrDef})
                </div>
              </div>

              <div className="text-right">
                <div className="text-3xl font-mono font-light text-amber-400 leading-none">
                  {prop.aiScore}
                </div>
                <div className="text-[10px] text-amber-500/80 font-mono mt-1">
                  AI Grade {prop.aiGrade}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#232d3a]">
              <span className="font-mono text-xs text-amber-400 font-semibold bg-[#151b24] px-2.5 py-1 rounded border border-[#232d3a]">
                {prop.propType}
              </span>
              <span className="font-mono text-xs text-[#94a3b8] bg-[#151b24] px-2.5 py-1 rounded border border-[#232d3a]">
                {prop.odds} ({prop.bestBookmaker})
              </span>
              <Badge variant="amber" className="ml-auto font-mono">
                {prop.valueAdvantage}
              </Badge>
            </div>
          </div>

          {/* 2x2 Indicator Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="bg-[#151b24] border border-[#232d3a] p-3.5 rounded-xl text-center">
              <div className="text-[10px] text-[#64748b] uppercase font-mono tracking-wider">近10场命中率</div>
              <div className="text-xl font-mono font-semibold text-emerald-400 mt-1">
                {prop.details.l10}%
              </div>
            </div>

            <div className="bg-[#151b24] border border-[#232d3a] p-3.5 rounded-xl text-center">
              <div className="text-[10px] text-[#64748b] uppercase font-mono tracking-wider">AI 预测模型值</div>
              <div className="text-xl font-mono font-semibold text-amber-400 mt-1">
                {prop.details.proj}
              </div>
            </div>

            <div className="bg-[#151b24] border border-[#232d3a] p-3.5 rounded-xl text-center">
              <div className="text-[10px] text-[#64748b] uppercase font-mono tracking-wider">最优盘口赔率</div>
              <div className="text-xl font-mono font-semibold text-[#e8ecf1] mt-1">
                {prop.odds}
              </div>
            </div>

            <div className="bg-[#151b24] border border-[#232d3a] p-3.5 rounded-xl text-center">
              <div className="text-[10px] text-[#64748b] uppercase font-mono tracking-wider">EDGE 估值优势</div>
              <div className="text-xl font-mono font-semibold text-violet-400 mt-1">
                +{prop.details.edge}%
              </div>
            </div>
          </div>

          {/* Sharp Money Indicator */}
          <div className="mt-5 p-4 rounded-xl bg-[#151b24] border border-[#232d3a]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#e8ecf1] flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                Sharp Money 聪明钱流向
              </span>
              <span className="text-[10px] text-amber-400 font-mono">
                {prop.sharpMoney.detected ? '检测到机构筹码' : '盘口筹码平稳'}
              </span>
            </div>

            <p className="text-xs text-[#94a3b8] leading-relaxed">
              {prop.sharpMoney.movement}。公众资金占 {prop.sharpMoney.publicPct}%，主力机构资金占 {prop.sharpMoney.sharpPct}%。
            </p>

            {/* Visual ratio bar */}
            <div className="w-full h-2 rounded-full bg-[#1e2630] overflow-hidden mt-3 flex">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${prop.sharpMoney.sharpPct}%` }}
                title={`聪明钱 ${prop.sharpMoney.sharpPct}%`}
              />
              <div
                className="h-full bg-violet-600 transition-all"
                style={{ width: `${100 - prop.sharpMoney.sharpPct}%` }}
                title={`公众散户 ${100 - prop.sharpMoney.sharpPct}%`}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[#64748b] font-mono mt-1">
              <span>机构聪明钱 ({prop.sharpMoney.sharpPct}%)</span>
              <span>散户散户 ({100 - prop.sharpMoney.sharpPct}%)</span>
            </div>
          </div>

          {/* Detailed Situational Edge */}
          <div className="mt-5 p-4 rounded-xl bg-[#151b24] border border-[#232d3a] space-y-3">
            <h4 className="text-xs font-semibold text-[#e8ecf1] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-violet-400" />
              情境优势分解 (Situational Edge)
            </h4>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="p-2 rounded bg-[#0d1218] border border-[#232d3a]">
                <div className="text-[10px] text-[#64748b]">L5 命中</div>
                <div className="text-emerald-400 font-semibold">{prop.details.l5}%</div>
              </div>
              <div className="p-2 rounded bg-[#0d1218] border border-[#232d3a]">
                <div className="text-[10px] text-[#64748b]">H2H 历史</div>
                <div className="text-amber-400 font-semibold">{prop.details.h2h}%</div>
              </div>
              <div className="p-2 rounded bg-[#0d1218] border border-[#232d3a]">
                <div className="text-[10px] text-[#64748b]">DvP 弱点</div>
                <div className="text-violet-400 font-semibold">{prop.details.dvp}</div>
              </div>
            </div>
          </div>

          {/* 30-Day Backtest */}
          <div className="mt-5 p-4 rounded-xl bg-[#151b24] border border-[#232d3a]">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-semibold text-[#e8ecf1]">同类信号 30日历史回测</span>
              <span className="font-mono text-emerald-400 font-bold">
                {prop.backtest.wins}胜 {prop.backtest.losses}负 ({((prop.backtest.wins / (prop.backtest.wins + prop.backtest.losses)) * 100).toFixed(0)}% 胜率)
              </span>
            </div>

            <div className="flex items-center gap-1.5 justify-center py-1">
              {prop.backtest.history.map((result, idx) => (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono font-bold ${
                    result === 'win'
                      ? 'bg-amber-500 text-black shadow-amber-glow'
                      : 'bg-red-500/20 text-red-400 border border-red-500/40'
                  }`}
                  title={result === 'win' ? '命中' : '未命中'}
                >
                  {result === 'win' ? 'W' : 'L'}
                </div>
              ))}
            </div>
          </div>

          {/* AI Natural Language Description */}
          <div className="mt-5 p-4 rounded-xl bg-[#151b24] border-l-4 border-amber-500 text-xs text-[#94a3b8] leading-relaxed">
            <h4 className="font-semibold text-[#e8ecf1] mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              AI 完整自然语言推算报告
            </h4>
            <p className="mt-2 text-[#94a3b8]">{prop.aiReasoning}</p>
            <p className="mt-2 text-[11px] text-[#64748b]">
              💡 盘口隐含概率为 {((1 / (Math.abs(Number(prop.odds)) / (Math.abs(Number(prop.odds)) + 100))) * 100).toFixed(1)}%，AI 模型预测命中概率 75.0%，存在显著价值溢价。
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t border-[#232d3a] flex items-center gap-3">
          <Button
            variant={isTracked ? 'secondary' : 'outline'}
            onClick={() => onTrackProp(prop)}
            className="flex-1 gap-1.5"
          >
            <BookmarkPlus className="w-4 h-4" />
            <span>{isTracked ? '已加入跟单' : '加入跟单记录'}</span>
          </Button>

          <Button
            variant="amber"
            onClick={handleCopy}
            className="flex-1 gap-1.5 font-semibold shadow-amber-glow"
          >
            <Copy className="w-4 h-4" />
            <span>一键复制注单</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
