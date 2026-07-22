import React, { useState } from 'react';
import { TOP_5_PROPS, PlayerProp } from '../data/mockData';
import { Button } from './ui/button';
import { MessageSquare, Send, Smartphone, Sparkles, Copy, Check, Hash, ExternalLink } from 'lucide-react';
import { useToast } from './ui/toast-manager';

interface BotPreviewViewProps {
  onOpenContext: (prop: PlayerProp) => void;
}

export const BotPreviewView: React.FC<BotPreviewViewProps> = ({ onOpenContext }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'discord' | 'telegram' | 'mobile'>('discord');

  const handleCopy = (prop: PlayerProp) => {
    const textToCopy = `${prop.player} ${prop.propType} @ ${prop.odds} | HitAI Score: ${prop.aiScore}`;
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: '已复制 Bot 推荐信号！',
      description: `${prop.player} ${prop.propType}`,
      type: 'success',
    });
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full py-2">
      {/* Sub Tabs */}
      <div className="flex justify-center">
        <div className="flex items-center gap-1 bg-[#151b24] p-1 rounded-full border border-[#232d3a]">
          <button
            onClick={() => setActiveTab('discord')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'discord'
                ? 'bg-violet-600 text-white shadow-violet-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Discord Bot 预览</span>
          </button>

          <button
            onClick={() => setActiveTab('telegram')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'telegram'
                ? 'bg-amber-500 text-black shadow-amber-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>Telegram 频道预览</span>
          </button>

          <button
            onClick={() => setActiveTab('mobile')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'mobile'
                ? 'bg-emerald-500 text-black'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>iPhone App 预览</span>
          </button>
        </div>
      </div>

      {/* DISCORD VIEW */}
      {activeTab === 'discord' && (
        <div className="bg-[#313338] border border-[#232d3a] rounded-2xl p-4 sm:p-6 shadow-2xl text-[#dbdee1] font-sans">
          {/* Channel Header */}
          <div className="flex items-center gap-2 pb-4 border-b border-[#3f4147] mb-6">
            <Hash className="w-5 h-5 text-[#949ba4]" />
            <span className="font-bold text-[#f2f3f5] text-sm">hitai-signals-vip</span>
            <span className="text-xs text-[#949ba4] hidden sm:inline">| HitAI 官方高价值信号实时分发</span>
          </div>

          {/* User Command Message */}
          <div className="flex gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center text-xs shrink-0">
              M
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-semibold text-xs text-[#f2f3f5]">Mike_Bettor</span>
                <span className="text-[10px] text-[#949ba4]">今天 08:42</span>
              </div>
              <div className="text-xs text-[#dbdee1] mt-1 bg-[#2b2d31] px-3 py-1.5 rounded-md inline-block font-mono">
                /今日推荐 mlb
              </div>
            </div>
          </div>

          {/* Bot Reply Message */}
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-amber-500 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-violet-glow">
              H
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs text-amber-400">HitAI 智能助手</span>
                <span className="text-[10px] bg-[#5865f2] text-white px-1.5 py-0.2 rounded font-semibold uppercase">
                  BOT
                </span>
                <span className="text-[10px] text-[#949ba4]">今天 08:42</span>
              </div>

              {/* Discord Embed Cards */}
              <div className="space-y-3">
                {TOP_5_PROPS.slice(0, 3).map((prop) => (
                  <div
                    key={prop.id}
                    className="p-4 rounded-lg bg-[#2b2d31] border-l-4 border-amber-500 border border-[#35373c] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#f2f3f5]">
                        MLB 信号 · {prop.player} ({prop.team})
                      </span>
                      <span className="text-xs font-mono font-bold text-amber-400">
                        AI 评分: {prop.aiScore}/100 (★{prop.rank})
                      </span>
                    </div>

                    <div className="text-xs text-[#dbdee1]">
                      <strong>{prop.propType}</strong> @ <span className="font-mono text-amber-300 font-semibold">{prop.odds}</span> ({prop.bestBookmaker})
                    </div>

                    <div className="text-xs text-[#949ba4] bg-[#1e1f22] p-2.5 rounded border border-[#35373c] leading-relaxed">
                      💡 {prop.aiReasoning}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">
                        {prop.riskNote}
                      </span>
                      <Button
                        variant="amber"
                        size="sm"
                        onClick={() => handleCopy(prop)}
                        className="h-7 text-[11px] px-3 font-semibold"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        一键复制
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TELEGRAM VIEW */}
      {activeTab === 'telegram' && (
        <div className="bg-[#17212b] border border-[#232d3a] rounded-2xl p-4 sm:p-6 shadow-2xl text-[#f5f5f5] font-sans max-w-2xl mx-auto w-full">
          {/* Telegram Channel Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#242f3d] mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center text-sm shadow-amber-glow">
                H
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-bold text-sm text-[#ffffff]">
                  <span>HitAI 官方信号频道</span>
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                </div>
                <div className="text-xs text-[#7f91a4]">2,847 位订阅者 · 实时同步推送</div>
              </div>
            </div>
            <span className="text-xs text-amber-400 font-mono bg-[#242f3d] px-2.5 py-1 rounded-full">
              LIVE
            </span>
          </div>

          {/* Pinned Msg */}
          <div className="bg-[#202b36] p-2.5 rounded-lg border-l-2 border-amber-400 text-xs text-[#7f91a4] mb-4">
            <strong className="text-[#ffffff]">📌 置顶消息: </strong>今日 MLB/NBA 5 大特级 AI 信号已更新！
          </div>

          {/* Messages */}
          <div className="space-y-4">
            {TOP_5_PROPS.slice(0, 3).map((prop) => (
              <div key={prop.id} className="bg-[#1e2c3a] p-4 rounded-xl border border-[#242f3d] space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-white">
                      🔥 {prop.player} ({prop.team})
                    </h4>
                    <p className="text-xs text-[#7f91a4]">{prop.propType} @ {prop.odds}</p>
                  </div>
                  <span className="text-sm font-mono font-bold text-amber-400">
                    Score: {prop.aiScore}
                  </span>
                </div>

                <p className="text-xs text-[#b0c4de] leading-relaxed bg-[#17212b] p-2.5 rounded-lg">
                  {prop.aiReasoning}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-amber-400 font-mono">{prop.valueAdvantage}</span>
                  <Button
                    variant="amber"
                    size="sm"
                    onClick={() => handleCopy(prop)}
                    className="h-7 text-[11px] font-semibold"
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    Copy Bet
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE IPHONE VIEW */}
      {activeTab === 'mobile' && (
        <div className="mx-auto w-[340px] h-[640px] bg-[#080c10] border-[8px] border-[#1e2630] rounded-[40px] shadow-2xl overflow-hidden flex flex-col justify-between relative">
          {/* Top Notch */}
          <div className="w-32 h-4 bg-[#1e2630] rounded-b-xl mx-auto z-20"></div>

          {/* Phone Content */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-amber-400">HitAI App</span>
              <span className="text-[10px] font-mono text-[#64748b]">7月22日</span>
            </div>

            {/* Mobile Top Pick */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#151b24] to-[#0d1218] border border-amber-500/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#e8ecf1]">★1 Top AI Pick</span>
                <span className="text-lg font-mono font-bold text-amber-400">95</span>
              </div>
              <div className="text-sm font-bold text-white">{TOP_5_PROPS[0].player}</div>
              <div className="text-xs text-[#94a3b8]">{TOP_5_PROPS[0].propType} @ {TOP_5_PROPS[0].odds}</div>
              <Button
                variant="amber"
                size="sm"
                onClick={() => handleCopy(TOP_5_PROPS[0])}
                className="w-full h-7 text-xs font-semibold mt-2"
              >
                Copy to Sportsbook
              </Button>
            </div>

            {/* Other cards */}
            {TOP_5_PROPS.slice(1, 3).map((prop) => (
              <div key={prop.id} className="p-3 rounded-xl bg-[#0d1218] border border-[#232d3a] space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-[#e8ecf1]">{prop.player}</span>
                  <span className="font-mono text-amber-400 font-bold">{prop.aiScore}</span>
                </div>
                <div className="text-[11px] text-[#94a3b8]">{prop.propType} @ {prop.odds}</div>
              </div>
            ))}
          </div>

          {/* Bottom Nav Bar */}
          <div className="h-12 bg-[#0d1218] border-t border-[#232d3a] flex items-center justify-around text-[10px] text-[#64748b]">
            <span className="text-amber-400 font-bold">首页</span>
            <span>信号</span>
            <span>Ask AI</span>
            <span>我的</span>
          </div>
        </div>
      )}
    </div>
  );
};
