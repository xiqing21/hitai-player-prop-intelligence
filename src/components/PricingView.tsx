import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Sparkles, Zap, ShieldCheck, Crown, MessageSquare, Send, Mail, Code } from 'lucide-react';
import { useToast } from './ui/toast-manager';

export const PricingView: React.FC = () => {
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = (planName: string) => {
    setSelectedPlan(planName);
    toast({
      title: `已成功选择【${planName}】订阅！`,
      description: '提示：当前为模拟演示模式，已即时为你开通全部 Pro 权限！',
      type: 'success',
    });
  };

  const PLANS = [
    {
      name: '免费版',
      price: '¥0',
      period: '/永久免费',
      description: '适合刚接触道具投注的新手体验 AI 评分',
      features: [
        '每日 3 条 AI 推荐 (15分钟延迟)',
        '仅支持单项运动 (MLB)',
        '基础胜率与 H2H 数据',
        'Web 端浏览界面',
      ],
      cta: '当前使用中',
      variant: 'outline' as const,
      popular: false,
    },
    {
      name: '基础版 (Basic)',
      price: '¥99',
      period: '/月 ($14.99)',
      description: '日常投注者的实操决策利器',
      features: [
        '每日 15 条 AI 高价值推荐',
        '支持 NBA + MLB 棒球/篮球',
        'Discord 社群实时信号推送',
        '命中率分解 & DvP 防守拆解',
        '一键复制到博彩平台',
      ],
      cta: '选择基础版',
      variant: 'secondary' as const,
      popular: false,
    },
    {
      name: '专业版 (Pro)',
      price: '¥199',
      period: '/月 ($29.99)',
      description: '全量 SignalBoard + 12维 AI 决策引擎',
      features: [
        '全量无限 AI 推荐 (0延迟)',
        '支持 6+ 运动 (MLB/NBA/NFL/NHL/WNBA/Soccer)',
        'Ask AI 自然语言交互问答',
        'Sharp Money 聪明钱流向报警',
        '跨平台 Polymarket 套利信号',
        'Discord + Telegram 机器人双端推送',
      ],
      cta: '立即开启专业版',
      variant: 'amber' as const,
      popular: true,
    },
    {
      name: '精英版 (Elite)',
      price: '¥499',
      period: '/月 ($79.99)',
      description: '面向机构与高频量化博彩团队',
      features: [
        '包含 Pro 全部权益',
        'REST API 接口原始信号接入',
        '凯利公式智能资金分配模拟器',
        '自定义 LLM AI 提示词与报警',
        '1 对 1 专属研究员支持',
      ],
      cta: '联系团队开通',
      variant: 'violet' as const,
      popular: false,
    },
  ];

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto w-full py-4">
      {/* Title Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>限时开放体验 · 提升 5 倍决策效率</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#e8ecf1] tracking-tight">
          选择适合您的 <span className="bg-gradient-to-r from-amber-400 to-violet-400 bg-clip-text text-transparent">HitAI 会员方案</span>
        </h1>
        <p className="text-sm text-[#94a3b8] max-w-xl mx-auto">
          从免费体验到量化 API 接入，全方位解决道具投注数据割裂与决策过载问题。
        </p>
      </div>

      {/* Plans Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all ${
              plan.popular
                ? 'bg-gradient-to-b from-[#181d26] via-[#0d1218] to-[#120d18] border-2 border-amber-500 shadow-amber-glow scale-[1.02] z-10'
                : 'bg-[#0d1218] border border-[#232d3a] hover:border-[#334155]'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                <Crown className="w-3 h-3 fill-black" />
                推荐方案
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#e8ecf1]">{plan.name}</h3>
                {plan.popular && <Badge variant="amber">热门</Badge>}
              </div>
              <p className="text-xs text-[#64748b] mt-1 min-h-[32px]">{plan.description}</p>

              <div className="my-5 flex items-baseline gap-1 font-mono">
                <span className="text-3xl font-bold text-[#e8ecf1]">{plan.price}</span>
                <span className="text-xs text-[#94a3b8]">{plan.period}</span>
              </div>

              <div className="space-y-2.5 border-t border-[#232d3a] pt-4">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#94a3b8]">
                    <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4">
              <Button
                variant={plan.variant}
                onClick={() => handleSubscribe(plan.name)}
                className="w-full font-semibold"
              >
                {plan.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Multi-channel distribution */}
      <div className="bg-[#0d1218] border border-[#232d3a] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-lg font-bold text-[#e8ecf1]">全场景多端信号分发 (Multi-Channel Distribution)</h2>
          <p className="text-xs text-[#94a3b8]">无论桌面端、移动端还是 Telegram / Discord，HitAI 信号随处触达</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#151b24] p-4 rounded-xl border border-[#232d3a] flex flex-col items-center text-center gap-2 hover:border-violet-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-semibold text-[#e8ecf1]">Discord Bot 机器人</h4>
            <p className="text-[11px] text-[#64748b]">实时卡片推送 + 社群指令交互</p>
          </div>

          <div className="bg-[#151b24] p-4 rounded-xl border border-[#232d3a] flex flex-col items-center text-center gap-2 hover:border-amber-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-semibold text-[#e8ecf1]">Telegram 专有频道</h4>
            <p className="text-[11px] text-[#64748b]">极速毫秒级离线通知</p>
          </div>

          <div className="bg-[#151b24] p-4 rounded-xl border border-[#232d3a] flex flex-col items-center text-center gap-2 hover:border-emerald-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-semibold text-[#e8ecf1]">每日早报 (7AM ET)</h4>
            <p className="text-[11px] text-[#64748b]">咖啡时间前发送 Top 5 简报</p>
          </div>

          <div className="bg-[#151b24] p-4 rounded-xl border border-[#232d3a] flex flex-col items-center text-center gap-2 hover:border-violet-500/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 flex items-center justify-center">
              <Code className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-semibold text-[#e8ecf1]">REST API 接口</h4>
            <p className="text-[11px] text-[#64748b]">给机构量化策略直接对接</p>
          </div>
        </div>
      </div>
    </div>
  );
};
