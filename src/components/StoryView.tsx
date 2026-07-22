import React, { useState } from 'react';
import { Button } from './ui/button';
import { Clock, Coffee, Sparkles, CheckCircle2, ArrowRight, Zap, Layers, HelpCircle } from 'lucide-react';

interface StoryViewProps {
  onGoToApp: () => void;
}

export const StoryView: React.FC<StoryViewProps> = ({ onGoToApp }) => {
  const [activeStoryTab, setActiveStoryTab] = useState<'after' | 'before'>('after');

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full py-4">
      {/* Narrative Hero Banner */}
      <div className="bg-gradient-to-r from-[#151b24] via-[#1c1426] to-[#151b24] border border-amber-500/30 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ch.00 · Mike 的故事 — 场景驱动叙事</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#e8ecf1]">
              从 <span className="text-red-400 underline decoration-red-500/40">45 分钟</span> 降至 <span className="text-amber-400 underline decoration-amber-500/40">2 分钟</span> 的决策革命
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] max-w-lg leading-relaxed">
              Mike 每天早上在 Props.cash、DraftKings、Twitter 之间来回切换筛选球员道具。直到他用上 HitAI，咖啡再也没凉过。
            </p>
          </div>

          <Button
            variant="amber"
            onClick={onGoToApp}
            className="gap-2 font-bold px-6 py-6 text-sm shadow-amber-glow shrink-0"
          >
            <span>开启 5 秒 AI 决策</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Before / After Switcher */}
      <div className="flex justify-center">
        <div className="flex items-center gap-1 bg-[#151b24] p-1 rounded-full border border-[#232d3a]">
          <button
            onClick={() => setActiveStoryTab('after')}
            className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              activeStoryTab === 'after'
                ? 'bg-amber-500 text-black shadow-amber-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>After HitAI (仅用 2 分钟)</span>
          </button>

          <button
            onClick={() => setActiveStoryTab('before')}
            className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              activeStoryTab === 'before'
                ? 'bg-red-500 text-white'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Before HitAI (痛点 45 分钟)</span>
          </button>
        </div>
      </div>

      {/* Timeline View */}
      {activeStoryTab === 'after' ? (
        <div className="bg-[#0d1218] border border-amber-500/40 rounded-2xl p-6 space-y-4 shadow-amber-glow">
          <div className="flex items-center justify-between border-b border-[#232d3a] pb-4">
            <h3 className="font-bold text-base text-amber-400 flex items-center gap-2">
              <Coffee className="w-5 h-5 text-amber-400" />
              <span>After HitAI · 2分钟流畅流程 (咖啡还是热的)</span>
            </h3>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold">
              效率提升 22.5 倍
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs text-[#e8ecf1]">
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-amber-400 flex justify-between items-center">
              <span>07:00 打开 HitAI Dashboard 界面</span>
              <span className="text-[#64748b]">已耗时 10 秒</span>
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-amber-400 flex justify-between items-center">
              <span>07:01 浏览 5 条 Top AI 推荐卡片 (评分 95/89/83/78/76) 及其自然语言理由</span>
              <span className="text-[#64748b]">已耗时 40 秒</span>
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-amber-400 flex justify-between items-center">
              <span>07:02 点击 "一键复制到博彩平台" 自动加入 DraftKings / FanDuel 投注</span>
              <span className="text-[#64748b]">已耗时 30 秒</span>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border-l-4 border-emerald-400 text-emerald-400 flex justify-between items-center font-bold">
              <span>07:02 完成！5 个高概率推荐全跟，开启高效一天。</span>
              <span>总耗时: 2 分钟</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#0d1218] border border-red-500/30 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#232d3a] pb-4">
            <h3 className="font-bold text-base text-red-400 flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-400" />
              <span>Before HitAI · 45分钟痛苦折腾 (咖啡早就凉透)</span>
            </h3>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-red-500/20 text-red-400 font-bold">
              数据过载 + 工具割裂
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs text-[#94a3b8]">
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-red-500">
              07:00 打开 Props.cash，面对 27 行密密麻麻的数据表格，逐行手工比对
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-red-500">
              07:12 切换到 H2H 对战视图，手工筛选 8 个候选球员的对手防御
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-red-500">
              07:25 打开 DraftKings 查赔率，计算微小的盘口差值
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-red-500">
              07:33 刷新 Twitter 刷伤病名单，防止突发轮休
            </div>
            <div className="p-3 rounded-lg bg-[#151b24] border-l-4 border-red-500">
              07:45 纠结犹豫 15 分钟后下注，3 个靠数据，2 个纯凭直觉，极其不安
            </div>
          </div>
        </div>
      )}

      {/* Competitive Matrix Table */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-[#e8ecf1]">竞品差异化 — Props.cash vs HitAI</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-sans">
            <thead>
              <tr className="bg-[#151b24] text-[#94a3b8] font-mono border-b border-[#232d3a]">
                <th className="p-3">维度</th>
                <th className="p-3">Props.cash (旧时代)</th>
                <th className="p-3 text-amber-400 font-bold">HitAI (AI-First 决策引擎)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232d3a] text-[#94a3b8]">
              <tr>
                <td className="p-3 font-semibold text-[#e8ecf1]">产品定位</td>
                <td className="p-3">数据可视化表格放大镜</td>
                <td className="p-3 text-amber-400 font-semibold">AI-Powered 智能推荐师</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e8ecf1]">核心能力</td>
                <td className="p-3">基础命中率条形图</td>
                <td className="p-3 text-amber-400 font-semibold">12维 AI Score (0-100) + 自然语言推理</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e8ecf1]">用户门槛</td>
                <td className="p-3">高 (需要懂专业统计)</td>
                <td className="p-3 text-amber-400 font-semibold">5 秒决策，小白与大咖兼顾</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e8ecf1]">推荐方式</td>
                <td className="p-3">用户自己手工筛选</td>
                <td className="p-3 text-amber-400 font-semibold">Top 5 自动精选推荐 + 风险提示</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e8ecf1]">下注流程</td>
                <td className="p-3">繁琐 (切平台手动敲单)</td>
                <td className="p-3 text-amber-400 font-semibold">一键 Copy to Sportsbook 复制</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
