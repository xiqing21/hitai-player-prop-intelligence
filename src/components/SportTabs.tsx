import React from 'react';
import { Search } from 'lucide-react';

interface SportTabsProps {
  selectedSport: string;
  onSelectSport: (sport: string) => void;
  selectedPropType: string;
  onSelectPropType: (propType: string) => void;
  searchFilter: string;
  onSearchFilterChange: (query: string) => void;
  selectedRisk: string;
  onSelectRisk: (risk: string) => void;
}

const SPORTS = [
  { id: 'ALL', label: '全部赛事' },
  { id: 'MLB', label: '⚾ MLB 棒球', badge: '热门' },
  { id: 'NBA', label: '🏀 NBA 篮球' },
  { id: 'NFL', label: '🏈 NFL 橄榄球' },
  { id: 'WNBA', label: '🏀 WNBA 女篮' },
  { id: 'SOCCER', label: '⚽ Soccer 足球' },
];

const PROP_TYPES = [
  { id: 'ALL', label: '全部盘口' },
  { id: 'Hits', label: '安打 (Hits)' },
  { id: 'TotalBases', label: '总垒打 (Total Bases)' },
  { id: 'HomeRuns', label: '本垒打 (Home Runs)' },
  { id: 'Strikeouts', label: '三振 (Strikeouts)' },
  { id: 'Points', label: '得分 (Points)' },
  { id: 'Rebounds', label: '篮板 (Rebounds)' },
  { id: 'Assists', label: '助攻 (Assists)' },
  { id: '3PM', label: '三分球 (3PM)' },
];

export const SportTabs: React.FC<SportTabsProps> = ({
  selectedSport,
  onSelectSport,
  selectedPropType,
  onSelectPropType,
  searchFilter,
  onSearchFilterChange,
  selectedRisk,
  onSelectRisk,
}) => {
  return (
    <div className="bg-[#0d1218] border-b border-[#232d3a] px-4 md:px-6 pt-3 pb-3 flex flex-col gap-3">
      {/* Top Sport Row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {SPORTS.map((sport) => (
            <button
              key={sport.id}
              onClick={() => onSelectSport(sport.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedSport === sport.id
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/40 shadow-sm font-semibold'
                  : 'text-[#94a3b8] hover:text-[#e8ecf1] border border-transparent hover:bg-[#151b24]'
              }`}
            >
              <span>{sport.label}</span>
              {sport.badge && (
                <span className="text-[9px] bg-amber-500 text-black px-1.5 py-0.2 rounded font-bold uppercase">
                  {sport.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Quick Search */}
        <div className="relative flex items-center min-w-[180px] sm:min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => onSearchFilterChange(e.target.value)}
            placeholder="搜索球员或球队..."
            className="w-full bg-[#151b24] text-xs text-[#e8ecf1] placeholder-[#64748b] pl-8 pr-3 py-1.5 rounded-lg border border-[#232d3a] focus:border-amber-500/50 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Prop Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 border-t border-[#151b24] pt-2.5">
        <span className="text-[11px] text-[#64748b] font-mono shrink-0 mr-1">盘口筛选:</span>
        {PROP_TYPES.map((prop) => (
          <button
            key={prop.id}
            onClick={() => onSelectPropType(prop.id)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-all ${
              selectedPropType === prop.id
                ? 'bg-amber-500 text-black font-semibold shadow-amber-glow'
                : 'bg-[#151b24] text-[#94a3b8] hover:text-[#e8ecf1] border border-[#232d3a] hover:border-[#334155]'
            }`}
          >
            {prop.label}
          </button>
        ))}

        {/* Risk Filter Pills */}
        <div className="flex items-center gap-1 ml-auto shrink-0 border-l border-[#232d3a] pl-3">
          <span className="text-[11px] text-[#64748b] font-mono mr-1">风险:</span>
          {['ALL', 'Low', 'Medium'].map((risk) => (
            <button
              key={risk}
              onClick={() => onSelectRisk(risk)}
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium transition-all ${
                selectedRisk === risk
                  ? risk === 'Low'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : risk === 'Medium'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    : 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                  : 'text-[#64748b] hover:text-[#94a3b8]'
              }`}
            >
              {risk === 'ALL' ? '全部' : risk === 'Low' ? '低风险' : '中风险'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
