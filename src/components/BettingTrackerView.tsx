import React, { useState } from 'react';
import { PlayerProp } from '../data/mockData';
import { Button } from './ui/button';
import { BookmarkCheck, Trash2, Trophy, TrendingUp, Check, X, RefreshCw } from 'lucide-react';
import { useToast } from './ui/toast-manager';

export interface TrackedBet {
  prop: PlayerProp;
  addedAt: string;
  status: 'pending' | 'won' | 'lost';
  stakeUnit: number;
}

interface BettingTrackerViewProps {
  trackedBets: TrackedBet[];
  onRemoveBet: (id: string) => void;
  onUpdateStatus: (id: string, status: 'pending' | 'won' | 'lost') => void;
  onClearAll: () => void;
}

export const BettingTrackerView: React.FC<BettingTrackerViewProps> = ({
  trackedBets,
  onRemoveBet,
  onUpdateStatus,
  onClearAll,
}) => {
  const { toast } = useToast();

  // Calculate live stats
  const totalBets = trackedBets.length;
  const wonBets = trackedBets.filter((b) => b.status === 'won').length;
  const lostBets = trackedBets.filter((b) => b.status === 'lost').length;
  const pendingBets = trackedBets.filter((b) => b.status === 'pending').length;

  const settledBets = wonBets + lostBets;
  const winRate = settledBets > 0 ? ((wonBets / settledBets) * 100).toFixed(1) : '0.0';

  // Calculate net units (assuming standard odds ~ 1.85 / -118 for demo)
  const netUnits = (wonBets * 0.9 + lostBets * -1.0).toFixed(2);

  const handleSimulateAll = () => {
    trackedBets.forEach((b) => {
      if (b.status === 'pending') {
        const isWin = Math.random() < (b.prop.aiScore / 100);
        onUpdateStatus(b.prop.id, isWin ? 'won' : 'lost');
      }
    });
    toast({
      title: '已自动模拟比赛交割结果！',
      description: '基于各球员 AI Score 概率计算出完场胜负。',
      type: 'info',
    });
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full py-2">
      {/* Header & Stats Bar */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#232d3a] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e8ecf1]">我的跟单记录 & 收益追踪</h2>
              <p className="text-xs text-[#94a3b8]">自动统计跟单战绩、胜率与 Unit 盈亏</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSimulateAll}
              disabled={pendingBets === 0}
              className="gap-1 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>模拟比赛交割</span>
            </Button>

            {trackedBets.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearAll}
                className="gap-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>清空记录</span>
              </Button>
            )}
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="bg-[#151b24] p-3 rounded-xl border border-[#232d3a]">
            <div className="text-[10px] text-[#64748b] font-mono">总跟单数</div>
            <div className="text-xl font-mono font-bold text-[#e8ecf1] mt-0.5">{totalBets} 条</div>
          </div>

          <div className="bg-[#151b24] p-3 rounded-xl border border-[#232d3a]">
            <div className="text-[10px] text-[#64748b] font-mono">已结算胜率</div>
            <div className="text-xl font-mono font-bold text-emerald-400 mt-0.5">{winRate}%</div>
          </div>

          <div className="bg-[#151b24] p-3 rounded-xl border border-[#232d3a]">
            <div className="text-[10px] text-[#64748b] font-mono">累计盈亏 (Unit)</div>
            <div
              className={`text-xl font-mono font-bold mt-0.5 ${
                Number(netUnits) >= 0 ? 'text-amber-400' : 'text-red-400'
              }`}
            >
              {Number(netUnits) >= 0 ? `+${netUnits}` : netUnits} u
            </div>
          </div>

          <div className="bg-[#151b24] p-3 rounded-xl border border-[#232d3a]">
            <div className="text-[10px] text-[#64748b] font-mono">待交割 / 进行中</div>
            <div className="text-xl font-mono font-bold text-violet-400 mt-0.5">{pendingBets} 条</div>
          </div>
        </div>
      </div>

      {/* Bets List */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-semibold text-[#94a3b8] uppercase tracking-wider">
          已追踪注单明细 ({trackedBets.length})
        </h3>

        {trackedBets.length === 0 ? (
          <div className="text-center py-12 bg-[#0d1218] rounded-xl border border-[#232d3a]">
            <p className="text-sm text-[#94a3b8]">暂无跟单记录。可在“傻瓜模式”或“进阶表格”中点击【跟单】加入此面板。</p>
          </div>
        ) : (
          trackedBets.map((item) => (
            <div
              key={item.prop.id}
              className="bg-[#0d1218] border border-[#232d3a] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#334155] transition-all"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-[#e8ecf1]">{item.prop.player}</h4>
                  <span className="text-xs px-2 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                    {item.prop.team}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">
                    AI Score: {item.prop.aiScore}
                  </span>
                </div>
                <div className="text-xs text-[#94a3b8] mt-1">
                  {item.prop.propType} @ {item.prop.odds} ({item.prop.bestBookmaker})
                </div>
              </div>

              {/* Status Switcher */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-[#151b24] p-1 rounded-lg border border-[#232d3a]">
                  <button
                    onClick={() => onUpdateStatus(item.prop.id, 'won')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${
                      item.status === 'won'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'text-[#64748b] hover:text-[#e8ecf1]'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                    <span>红单 (Won)</span>
                  </button>

                  <button
                    onClick={() => onUpdateStatus(item.prop.id, 'lost')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1 ${
                      item.status === 'lost'
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'text-[#64748b] hover:text-[#e8ecf1]'
                    }`}
                  >
                    <X className="w-3 h-3" />
                    <span>黑单 (Lost)</span>
                  </button>

                  <button
                    onClick={() => onUpdateStatus(item.prop.id, 'pending')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                      item.status === 'pending'
                        ? 'bg-violet-600 text-white'
                        : 'text-[#64748b] hover:text-[#e8ecf1]'
                    }`}
                  >
                    未结算
                  </button>
                </div>

                <button
                  onClick={() => onRemoveBet(item.prop.id)}
                  className="p-2 text-[#64748b] hover:text-red-400 transition-colors"
                  title="删除"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
