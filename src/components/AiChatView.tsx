import React, { useEffect, useRef, useState } from 'react';
import { MOCK_PRESET_QUESTIONS, MOCK_AI_RESPONSES, TOP_5_PROPS, ALL_PLAYER_PROPS, PlayerProp } from '../data/mockData';
import { Button } from './ui/button';
import { Sparkles, Send, Bot, User, ArrowRight, Copy } from 'lucide-react';
import { useToast } from './ui/toast-manager';
import { streamChat, ChatMsg } from '../lib/deepseek';

// 把今日盘口池压缩为 DeepSeek 的系统上下文（按 AI Score 取前 14 条）
function buildSystemPrompt(): string {
  const top = [...ALL_PLAYER_PROPS].sort((a, b) => b.aiScore - a.aiScore).slice(0, 14);
  const lines = top.map(
    (p) =>
      `${p.player}(${p.team},${p.sport}) ${p.propType}@${p.odds}[${p.bestBookmaker}] Score:${p.aiScore} 风险:${p.riskLevel} L5:${p.details.l5}% L10:${p.details.l10}% L20:${p.details.l20}% 赛季:${p.details.season}% H2H:${p.details.h2h}% 对位:${p.details.dvp} Edge:${p.details.edge}% 聪明钱:${p.sharpMoney.detected ? '是' : '否'} | ${p.aiReasoning}`
  );
  return (
    '你是 HitAI 自然语言决策助手，一位顶级体育道具投注(player props)分析师。' +
    '基于下面今日盘口数据用中文回答用户问题，风格：简洁、量化、有明确结论，适当用 emoji，不超过 300 字。' +
    '若用户问推荐，给出具体腿+理由+风险提示；若问串关，强调相关性结构与 EV 纪律；不要编造数据之外的盘口。' +
    '始终提醒：投注有风险，AI 分析仅供参考。\n\n【今日盘口数据】\n' +
    lines.join('\n')
  );
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  recommendedProps?: PlayerProp[];
  timestamp: string;
}

interface AiChatViewProps {
  initialQuery?: string;
  onOpenContext: (prop: PlayerProp) => void;
}

export const AiChatView: React.FC<AiChatViewProps> = ({ initialQuery = '', onOpenContext }) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: '👋 你好！我是 HitAI 自然语言决策助手（DeepSeek 实时驱动）。你可以问我关于 MLB/NBA/NFL 的任何道具投注分析，或让我帮你设计串关。',
      timestamp: '09:00',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const historyRef = useRef<ChatMsg[]>([]);
  const initFiredRef = useRef(false);

  // 根据关键词从盘口池挑推荐卡片（附在 AI 回复下方）
  const pickRecommendations = (text: string): PlayerProp[] => {
    let recs: PlayerProp[] = [];
    if (text.includes('安打') || text.includes('MLB')) {
      recs = TOP_5_PROPS.filter((p) => p.propTypeKey === 'Hits');
    } else if (text.includes('低风险') || text.includes('高胜率') || text.includes('稳')) {
      recs = TOP_5_PROPS.filter((p) => p.riskLevel === 'Low');
    } else if (text.includes('Ohtani') || text.includes('本垒打')) {
      recs = TOP_5_PROPS.filter((p) => p.propTypeKey === 'HomeRuns' || p.player.includes('Ohtani'));
    } else {
      recs = TOP_5_PROPS.slice(0, 2);
    }
    return recs.length > 0 ? recs.slice(0, 2) : TOP_5_PROPS.slice(0, 2);
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isAnalyzing) return;

    const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsAnalyzing(true);

    const aiMsgId = Math.random().toString();
    historyRef.current.push({ role: 'user', content: textToSend });

    try {
      // DeepSeek 实时流式回复（带今日盘口上下文 + 多轮历史）
      let streamStarted = false;
      const fullText = await streamChat(
        [
          { role: 'system', content: buildSystemPrompt() },
          ...historyRef.current.slice(-8),
        ],
        (full) => {
          if (!streamStarted) {
            streamStarted = true;
            setIsAnalyzing(false);
            setMessages((prev) => [
              ...prev,
              { id: aiMsgId, sender: 'ai', text: full, timestamp: now() },
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) => (m.id === aiMsgId ? { ...m, text: full } : m))
            );
          }
        },
        { temperature: 0.7, maxTokens: 900 }
      );

      historyRef.current.push({ role: 'assistant', content: fullText });
      // 流结束后附上推荐卡片
      setMessages((prev) =>
        prev.map((m) =>
          m.id === aiMsgId ? { ...m, recommendedProps: pickRecommendations(textToSend) } : m
        )
      );
    } catch {
      // DeepSeek 不可用 → 降级到本地脚本回复
      const aiReplyText = MOCK_AI_RESPONSES[textToSend] || MOCK_AI_RESPONSES['默认'];
      setMessages((prev) => [
        ...prev,
        {
          id: aiMsgId,
          sender: 'ai',
          text: `（离线模式）${aiReplyText}`,
          recommendedProps: pickRecommendations(textToSend),
          timestamp: now(),
        },
      ]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 从顶栏搜索进入时自动发起首问
  useEffect(() => {
    if (initialQuery && !initFiredRef.current) {
      initFiredRef.current = true;
      handleSend(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const handleCopyCard = (prop: PlayerProp) => {
    const textToCopy = `${prop.player} ${prop.propType} @ ${prop.odds} | HitAI Score: ${prop.aiScore}`;
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: '已复制 AI 推荐注单！',
      description: `${prop.player} ${prop.propType} ${prop.odds}`,
      type: 'success',
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto w-full bg-[#0d1218] border border-[#232d3a] rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-[#151b24] border-b border-[#232d3a] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#e8ecf1]">Ask HitAI · 自然语言决策引擎</h3>
            <span className="text-[10px] text-[#64748b]">输入任意体育问答或道具分析指令</span>
          </div>
        </div>

        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          AI Model Online
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                msg.sender === 'user'
                  ? 'bg-amber-500 text-black'
                  : 'bg-violet-600 text-white shadow-violet-glow'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className="space-y-3">
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500/15 border border-amber-500/30 text-[#e8ecf1] rounded-tr-none'
                    : 'bg-[#151b24] border border-[#232d3a] text-[#e8ecf1] rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className="text-[10px] text-[#64748b] font-mono mt-2 text-right">
                  {msg.timestamp}
                </div>
              </div>

              {/* Recommended Cards attachments if any */}
              {msg.recommendedProps && msg.recommendedProps.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {msg.recommendedProps.map((prop) => (
                    <div
                      key={prop.id}
                      onClick={() => onOpenContext(prop)}
                      className="p-3.5 rounded-xl bg-[#151b24] border border-[#232d3a] hover:border-amber-500/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#e8ecf1] group-hover:text-amber-400">
                          {prop.player}
                        </span>
                        <span className="text-xs font-mono font-bold text-amber-400">
                          ★{prop.rank} (Score {prop.aiScore})
                        </span>
                      </div>
                      <div className="text-[11px] text-[#94a3b8] mt-1">{prop.propType} @ {prop.odds}</div>
                      
                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#232d3a]">
                        <span className="text-[10px] text-emerald-400 font-mono">
                          {prop.valueAdvantage}
                        </span>
                        <Button
                          variant="amber"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyCard(prop);
                          }}
                          className="h-6 text-[10px] px-2"
                        >
                          <Copy className="w-3 h-3 mr-1" />
                          复制
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isAnalyzing && (
          <div className="flex gap-3 items-center text-xs text-[#94a3b8]">
            <div className="w-8 h-8 rounded-lg bg-violet-600/20 text-violet-400 flex items-center justify-center">
              <Bot className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-[#151b24] p-3 rounded-xl border border-[#232d3a] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
              HitAI 信号引擎正实时计算概率及 12 维数据...
            </div>
          </div>
        )}
      </div>

      {/* Preset Pills */}
      <div className="px-4 py-2 bg-[#151b24]/50 border-t border-[#232d3a] flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[10px] text-[#64748b] font-mono shrink-0">快捷提问:</span>
        {MOCK_PRESET_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1 rounded-full bg-[#151b24] hover:bg-[#1e2630] border border-[#232d3a] text-[11px] text-[#94a3b8] hover:text-[#e8ecf1] whitespace-nowrap transition-colors flex items-center gap-1"
          >
            <span>{q}</span>
            <ArrowRight className="w-3 h-3 text-[#64748b]" />
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-3 bg-[#151b24] border-t border-[#232d3a] flex items-center gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(inputVal)}
          placeholder="问 AI：比如 'Jordan Walker 今天安打概率几成？'"
          className="flex-1 bg-[#0d1218] border border-[#232d3a] focus:border-amber-500/50 rounded-xl px-4 py-2.5 text-xs text-[#e8ecf1] placeholder-[#64748b] outline-none"
        />
        <Button
          variant="amber"
          onClick={() => handleSend(inputVal)}
          disabled={!inputVal.trim()}
          className="h-10 px-4 rounded-xl"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
