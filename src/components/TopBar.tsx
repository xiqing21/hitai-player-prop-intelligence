import React, { useState } from 'react';
import { Sparkles, Search, Layers, Zap, Bot, DollarSign, BookmarkCheck, BookOpen, Link2 } from 'lucide-react';
import { Button } from './ui/button';

export type AppMode = 'simple' | 'pro' | 'parlay' | 'chat' | 'bots' | 'story' | 'pricing' | 'tracker';

interface TopBarProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onSearchSubmit: (query: string) => void;
  trackedCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentMode,
  onModeChange,
  onSearchSubmit,
  trackedCount,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0d1218]/90 backdrop-blur-md border-b border-[#232d3a] px-4 md:px-6 h-16 flex items-center justify-between gap-4">
      {/* Logo */}
      <div 
        onClick={() => onModeChange('simple')} 
        className="flex items-center gap-2 cursor-pointer group shrink-0"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 via-amber-600 to-violet-600 flex items-center justify-center text-black font-bold text-base shadow-amber-glow">
          H
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 font-bold text-base tracking-tight text-[#e8ecf1]">
            <span>Hit</span>
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-violet-400 bg-clip-text text-transparent">AI</span>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">v4.0</span>
          </div>
          <span className="text-[10px] text-[#64748b] hidden sm:inline">AI-Powered Player Prop Intelligence</span>
        </div>
      </div>

      {/* Center AI Search input */}
      <form onSubmit={handleSubmit} className="flex-1 max-w-xl mx-2 hidden md:block">
        <div className="relative flex items-center bg-[#151b24] rounded-full border border-[#232d3a] focus-within:border-amber-500/60 focus-within:ring-1 focus-within:ring-amber-500/30 transition-all">
          <Sparkles className="w-4 h-4 text-violet-400 ml-3.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="试试问AI：今天有什么高价值的安打推荐？"
            className="w-full bg-transparent px-3 py-2 text-xs text-[#e8ecf1] placeholder-[#64748b] outline-none"
          />
          <button
            type="submit"
            className="mr-1.5 p-1.5 rounded-full bg-amber-500 text-black hover:bg-amber-400 transition-colors shadow-amber-glow"
            title="发送 AI 查询"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      {/* Right Mode Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
        <div className="flex items-center gap-1 bg-[#151b24] p-1 rounded-full border border-[#232d3a]">
          <button
            onClick={() => onModeChange('simple')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentMode === 'simple'
                ? 'bg-amber-500 text-black font-semibold shadow-amber-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>傻瓜模式</span>
          </button>

          <button
            onClick={() => onModeChange('pro')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentMode === 'pro'
                ? 'bg-amber-500 text-black font-semibold shadow-amber-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>进阶表格</span>
          </button>

          <button
            onClick={() => onModeChange('parlay')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentMode === 'parlay'
                ? 'bg-amber-500 text-black font-semibold shadow-amber-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>串关引擎</span>
          </button>

          <button
            onClick={() => onModeChange('chat')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentMode === 'chat'
                ? 'bg-violet-600 text-white font-semibold shadow-violet-glow'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-300" />
            <span className="hidden sm:inline">Ask AI</span>
          </button>

          <button
            onClick={() => onModeChange('tracker')}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentMode === 'tracker'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-[#94a3b8] hover:text-[#e8ecf1]'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">跟单</span>
            {trackedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-500 text-black font-bold text-[10px] flex items-center justify-center ml-0.5">
                {trackedCount}
              </span>
            )}
          </button>
        </div>

        {/* Secondary options */}
        <div className="hidden lg:flex items-center gap-1 ml-2">
          <Button
            variant={currentMode === 'story' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => onModeChange('story')}
            className="gap-1 text-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>故事</span>
          </Button>

          <Button
            variant={currentMode === 'bots' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => onModeChange('bots')}
            className="gap-1 text-xs"
          >
            <Bot className="w-3.5 h-3.5 text-violet-400" />
            <span>多端 Bot</span>
          </Button>

          <Button
            variant={currentMode === 'pricing' ? 'amber' : 'outline'}
            size="sm"
            onClick={() => onModeChange('pricing')}
            className="gap-1 text-xs font-semibold"
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>会员定价</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
