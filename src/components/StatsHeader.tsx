import React from 'react';
import { TrendingUp, ShieldCheck, Zap, Activity } from 'lucide-react';

export const StatsHeader: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
      {/* Stat 1 */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-xl p-3.5 flex items-center gap-3 relative overflow-hidden group hover:border-[#334155] transition-all">
        <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-[#64748b] uppercase tracking-wider font-mono">今日精选信号</div>
          <div className="text-lg font-mono font-semibold text-amber-400 flex items-center gap-1.5">
            <span>5 条特级推荐</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
        </div>
      </div>

      {/* Stat 2 */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-xl p-3.5 flex items-center gap-3 relative overflow-hidden group hover:border-[#334155] transition-all">
        <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-[#64748b] uppercase tracking-wider font-mono">预计每日期望</div>
          <div className="text-lg font-mono font-semibold text-emerald-400">
            +1.80 Unit
          </div>
        </div>
      </div>

      {/* Stat 3 */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-xl p-3.5 flex items-center gap-3 relative overflow-hidden group hover:border-[#334155] transition-all">
        <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-[#64748b] uppercase tracking-wider font-mono">30日历史胜率</div>
          <div className="text-lg font-mono font-semibold text-[#e8ecf1]">
            73.2% <span className="text-xs text-[#94a3b8] font-sans font-normal">(184W-67L)</span>
          </div>
        </div>
      </div>

      {/* Stat 4 */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-xl p-3.5 flex items-center gap-3 relative overflow-hidden group hover:border-[#334155] transition-all">
        <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
          <Activity className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-[#64748b] uppercase tracking-wider font-mono">30日回测 ROI</div>
          <div className="text-lg font-mono font-semibold text-amber-400">
            +18.7% <span className="text-xs text-amber-500/80 font-sans font-normal">超越盘口</span>
          </div>
        </div>
      </div>
    </div>
  );
};
