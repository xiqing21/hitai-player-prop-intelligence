import React, { useState } from 'react';
import { TopBar, AppMode } from './components/TopBar';
import { SportTabs } from './components/SportTabs';
import { StatsHeader } from './components/StatsHeader';
import { HeroSimpleMode } from './components/HeroSimpleMode';
import { ProSignalBoard } from './components/ProSignalBoard';
import { AiContextDrawer } from './components/AiContextDrawer';
import { AiChatView } from './components/AiChatView';
import { PricingView } from './components/PricingView';
import { BotPreviewView } from './components/BotPreviewView';
import { StoryView } from './components/StoryView';
import { BettingTrackerView, TrackedBet } from './components/BettingTrackerView';
import { ParlayBuilderView } from './components/ParlayBuilderView';
import { ToastProvider, useToast } from './components/ui/toast-manager';
import { ALL_PLAYER_PROPS, PlayerProp } from './data/mockData';

const MainApp: React.FC = () => {
  const { toast } = useToast();
  const [currentMode, setCurrentMode] = useState<AppMode>('simple');
  const [selectedSport, setSelectedSport] = useState<string>('ALL');
  const [selectedPropType, setSelectedPropType] = useState<string>('ALL');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');

  // AI Drawer state
  const [contextProp, setContextProp] = useState<PlayerProp | null>(null);

  // AI Chat initial prompt
  const [chatPrompt, setChatPrompt] = useState<string>('');

  // Tracked bets list
  const [trackedBets, setTrackedBets] = useState<TrackedBet[]>([
    {
      prop: ALL_PLAYER_PROPS[0],
      addedAt: '21:30',
      status: 'pending',
      stakeUnit: 1.5,
    },
  ]);

  // Master Filter function
  const filterList = (list: PlayerProp[]) => {
    const filtered = list.filter((p) => {
      if (selectedSport !== 'ALL' && p.sport !== selectedSport) return false;
      if (selectedPropType !== 'ALL' && p.propTypeKey !== selectedPropType) return false;
      if (selectedRisk !== 'ALL' && p.riskLevel !== selectedRisk) return false;
      if (searchFilter.trim()) {
        const query = searchFilter.toLowerCase();
        const matchPlayer = p.player.toLowerCase().includes(query);
        const matchTeam = p.team.toLowerCase().includes(query);
        const matchProp = p.propType.toLowerCase().includes(query);
        const matchOpponent = p.opponent.toLowerCase().includes(query);
        const matchReasoning = p.aiReasoning.toLowerCase().includes(query);
        if (!matchPlayer && !matchTeam && !matchProp && !matchOpponent && !matchReasoning) return false;
      }
      return true;
    });

    // Sort by AI Score descending and re-assign ranks 1..N
    return [...filtered]
      .sort((a, b) => b.aiScore - a.aiScore)
      .map((item, index) => ({
        ...item,
        rank: index + 1,
      }));
  };

  const filteredMasterList = filterList(ALL_PLAYER_PROPS);
  const filteredSimpleList = filteredMasterList.slice(0, 6);
  const filteredProList = filteredMasterList;

  const handleTrackProp = (prop: PlayerProp) => {
    if (trackedBets.some((b) => b.prop.id === prop.id)) {
      setTrackedBets((prev) => prev.filter((b) => b.prop.id !== prop.id));
      toast({
        title: '已取消跟单记录',
        description: `${prop.player} ${prop.propType}`,
        type: 'info',
      });
    } else {
      setTrackedBets((prev) => [
        ...prev,
        { prop, addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'pending', stakeUnit: 1.0 },
      ]);
      toast({
        title: '已成功加入跟单列表！',
        description: `${prop.player} ${prop.propType} (可去【跟单】看战绩)`,
        type: 'success',
      });
    }
  };

  const handleSearchSubmit = (query: string) => {
    setChatPrompt(query);
    setCurrentMode('chat');
  };

  const trackedPropIds = trackedBets.map((b) => b.prop.id);

  return (
    <div className="min-h-screen bg-[#080c10] text-[#e8ecf1] flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-400">
      {/* Top Header Navigation */}
      <TopBar
        currentMode={currentMode}
        onModeChange={setCurrentMode}
        onSearchSubmit={handleSearchSubmit}
        trackedCount={trackedBets.length}
      />

      {/* Sport and Filter Tabs (Visible on Simple & Pro modes) */}
      {(currentMode === 'simple' || currentMode === 'pro' || currentMode === 'parlay') && (
        <SportTabs
          selectedSport={selectedSport}
          onSelectSport={setSelectedSport}
          selectedPropType={selectedPropType}
          onSelectPropType={setSelectedPropType}
          searchFilter={searchFilter}
          onSearchFilterChange={setSearchFilter}
          selectedRisk={selectedRisk}
          onSelectRisk={setSelectedRisk}
        />
      )}

      {/* Main Body View Switching */}
      <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
        {currentMode === 'simple' && (
          <div className="space-y-6">
            <StatsHeader />
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#e8ecf1]">
                  {selectedSport === 'ALL' ? '今日全赛事' : selectedSport} AI 顶级精选 ({filteredSimpleList.length} 条)
                </h2>
                <p className="text-xs text-[#64748b]">傻瓜模式 · 12维算法归一化精选 · 5秒极速决策</p>
              </div>
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 hidden sm:inline">
                +12% Average EDGE
              </span>
            </div>
            <HeroSimpleMode
              propsList={filteredSimpleList}
              onOpenContext={(p) => setContextProp(p)}
              onTrackProp={handleTrackProp}
              trackedPropIds={trackedPropIds}
            />
          </div>
        )}

        {currentMode === 'pro' && (
          <div className="space-y-6">
            <ProSignalBoard
              propsList={filteredProList}
              onOpenContext={(p) => setContextProp(p)}
              onTrackProp={handleTrackProp}
              onOpenPricing={() => setCurrentMode('pricing')}
            />
          </div>
        )}

        {currentMode === 'parlay' && (
          <ParlayBuilderView
            propsList={filteredMasterList}
            onOpenContext={(p) => setContextProp(p)}
          />
        )}

        {currentMode === 'chat' && (
          <AiChatView
            initialQuery={chatPrompt}
            onOpenContext={(p) => setContextProp(p)}
          />
        )}

        {currentMode === 'bots' && (
          <BotPreviewView onOpenContext={(p) => setContextProp(p)} />
        )}

        {currentMode === 'story' && (
          <StoryView onGoToApp={() => setCurrentMode('simple')} />
        )}

        {currentMode === 'pricing' && <PricingView />}

        {currentMode === 'tracker' && (
          <BettingTrackerView
            trackedBets={trackedBets}
            onRemoveBet={(id) => setTrackedBets((prev) => prev.filter((b) => b.prop.id !== id))}
            onUpdateStatus={(id, status) =>
              setTrackedBets((prev) =>
                prev.map((b) => (b.prop.id === id ? { ...b, status } : b))
              )
            }
            onClearAll={() => setTrackedBets([])}
          />
        )}
      </main>

      {/* AI Context Drawer Side Modal */}
      <AiContextDrawer
        prop={contextProp}
        onClose={() => setContextProp(null)}
        onTrackProp={handleTrackProp}
        isTracked={contextProp ? trackedPropIds.includes(contextProp.id) : false}
      />
    </div>
  );
};

export function App() {
  return (
    <ToastProvider>
      <MainApp />
    </ToastProvider>
  );
}

export default App;
