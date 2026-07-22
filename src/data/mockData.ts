export interface PlayerProp {
  id: string;
  rank: number;
  player: string;
  team: string;
  position: string;
  batOrStyle: string; // e.g. "右打 · 右外野 · 第3棒" or "控球后卫"
  opponent: string;
  opponentPitcherOrDef: string;
  sport: 'MLB' | 'NBA' | 'NFL' | 'NHL' | 'WNBA' | 'SOCCER';
  propType: string;
  propTypeKey: 'Hits' | 'TotalBases' | 'HomeRuns' | 'Points' | 'Rebounds' | 'Assists' | '3PM' | 'Strikeouts' | 'Runs';
  line: number;
  odds: string;
  bestBookmaker: string;
  aiScore: number;
  aiGrade: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  riskNote: string;
  valueAdvantage: string; // e.g. "+12%"
  aiReasoning: string;
  details: {
    l5: number; // percentage e.g. 100
    l10: number; // percentage e.g. 100
    l20: number; // percentage e.g. 85
    h2h: number; // percentage e.g. 75
    dvp: string; // e.g. ".320 BA" or "28th in Def"
    season: number;
    proj: number;
    diff: number;
    edge: number; // percentage
  };
  backtest: {
    wins: number;
    losses: number;
    history: ('win' | 'loss')[];
  };
  sharpMoney: {
    detected: boolean;
    movement: string;
    publicPct: number;
    sharpPct: number;
  };
}

export const TOP_5_PROPS: PlayerProp[] = [
  {
    id: 'prop-1',
    rank: 1,
    player: 'Jordan Walker',
    team: 'STL',
    position: '右外野手',
    batOrStyle: '右打 · 右外野 · 第3棒',
    opponent: 'SD',
    opponentPitcherOrDef: '右投 Michael King',
    sport: 'MLB',
    propType: 'Over 0.5 安打 (Hits)',
    propTypeKey: 'Hits',
    line: 0.5,
    odds: '-220',
    bestBookmaker: 'DraftKings',
    aiScore: 95,
    aiGrade: 'A+',
    riskLevel: 'Low',
    riskNote: '高置信度 · 样本充足',
    valueAdvantage: '+12% vs 市场',
    aiReasoning: '连击11场 · 近10场命中率100% · King对右打者被打击率.320 · 聪明钱推动赔率从-180上升至-220',
    details: {
      l5: 100,
      l10: 100,
      l20: 85,
      h2h: 75,
      dvp: '.320 BA',
      season: 78,
      proj: 0.92,
      diff: 0.42,
      edge: 12.4,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'loss', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率从 -180 逆向移动至 -220',
      publicPct: 64,
      sharpPct: 82,
    },
  },
  {
    id: 'prop-2',
    rank: 2,
    player: 'Tommy Edman',
    team: 'LAD',
    position: '游击手 / 外野手',
    batOrStyle: '左右开弓 · 第1棒',
    opponent: 'CIN',
    opponentPitcherOrDef: '右投 Nick Martinez',
    sport: 'MLB',
    propType: 'Over 0.5 总垒打 (Total Bases)',
    propTypeKey: 'TotalBases',
    line: 0.5,
    odds: '-164',
    bestBookmaker: 'FanDuel',
    aiScore: 89,
    aiGrade: 'A',
    riskLevel: 'Low',
    riskNote: '低风险 · 状态极佳',
    valueAdvantage: '+8% vs 市场',
    aiReasoning: '近10场8次覆盖总垒打盘口，面对辛辛那提红人牛棚生涯长打率.545',
    details: {
      l5: 80,
      l10: 80,
      l20: 75,
      h2h: 67,
      dvp: '.286 BA',
      season: 72,
      proj: 1.45,
      diff: 0.45,
      edge: 9.2,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率从 -140 缩窄至 -164',
      publicPct: 45,
      sharpPct: 74,
    },
  },
  {
    id: 'prop-3',
    rank: 3,
    player: 'Junior Caminero',
    team: 'TB',
    position: '三垒手',
    batOrStyle: '右打 · 第4棒',
    opponent: 'PHI',
    opponentPitcherOrDef: '左投 Ranger Suárez',
    sport: 'MLB',
    propType: 'Over 1.5 总垒打 (Total Bases)',
    propTypeKey: 'TotalBases',
    line: 1.5,
    odds: '+120',
    bestBookmaker: 'BetMGM',
    aiScore: 83,
    aiGrade: 'B+',
    riskLevel: 'Medium',
    riskNote: '中等风险 · 高赔率价值',
    valueAdvantage: '+18% 市场错价',
    aiReasoning: '面对左投长打率高达.615，Suárez近3场主场已被击出5支本垒打，存在+18%市场错价',
    details: {
      l5: 60,
      l10: 70,
      l20: 65,
      h2h: 50,
      dvp: '.333 BA',
      season: 62,
      proj: 1.82,
      diff: 0.32,
      edge: 18.5,
    },
    backtest: {
      wins: 6,
      losses: 4,
      history: ['win', 'loss', 'win', 'win', 'loss', 'win', 'win', 'loss', 'win', 'loss'],
    },
    sharpMoney: {
      detected: false,
      movement: '盘口平稳',
      publicPct: 32,
      sharpPct: 68,
    },
  },
  {
    id: 'prop-4',
    rank: 4,
    player: 'Chase DeLauter',
    team: 'CLE',
    position: '中外野手',
    batOrStyle: '左打 · 第2棒',
    opponent: 'PIT',
    opponentPitcherOrDef: '右投 Paul Skenes',
    sport: 'MLB',
    propType: 'Over 0.5 得分 (Runs)',
    propTypeKey: 'Runs',
    line: 0.5,
    odds: '+105',
    bestBookmaker: 'Caesars',
    aiScore: 78,
    aiGrade: 'A-',
    riskLevel: 'Medium',
    riskNote: '中等风险 · 连击推进',
    valueAdvantage: '+5% vs 市场',
    aiReasoning: '上垒率.410，克利夫兰守护者队近期一棒及二棒打席连续推进效率极高',
    details: {
      l5: 80,
      l10: 60,
      l20: 70,
      h2h: 40,
      dvp: '.250 BA',
      season: 65,
      proj: 0.68,
      diff: 0.18,
      edge: 7.4,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率从 +125 升至 +105',
      publicPct: 50,
      sharpPct: 62,
    },
  },
  {
    id: 'prop-5',
    rank: 5,
    player: 'Ernie Clement',
    team: 'TOR',
    position: '三垒手',
    batOrStyle: '右打 · 第6棒',
    opponent: 'BOS',
    opponentPitcherOrDef: '右投 Kutter Crawford',
    sport: 'MLB',
    propType: 'Over 0.5 安打 (Hits)',
    propTypeKey: 'Hits',
    line: 0.5,
    odds: '-175',
    bestBookmaker: 'DraftKings',
    aiScore: 76,
    aiGrade: 'B+',
    riskLevel: 'Low',
    riskNote: '低风险 · 速球破防',
    valueAdvantage: '+6% vs 市场',
    aiReasoning: '近5场均有安打，Crawford四缝线速球被击率全联盟后20%',
    details: {
      l5: 100,
      l10: 70,
      l20: 65,
      h2h: 80,
      dvp: '.294 BA',
      season: 68,
      proj: 0.84,
      diff: 0.34,
      edge: 6.1,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: false,
      movement: '微幅调整',
      publicPct: 40,
      sharpPct: 58,
    },
  },
];

export const PRO_SIGNAL_BOARD_PROPS: PlayerProp[] = [
  ...TOP_5_PROPS,
  {
    id: 'prop-6',
    rank: 6,
    player: 'Nikola Jokić',
    team: 'DEN',
    position: '中锋',
    batOrStyle: '核心主力中锋',
    opponent: 'LAL',
    opponentPitcherOrDef: '湖人内线防守线',
    sport: 'NBA',
    propType: 'Over 12.5 篮板 (Rebounds)',
    propTypeKey: 'Rebounds',
    line: 12.5,
    odds: '-125',
    bestBookmaker: 'DraftKings',
    aiScore: 92,
    aiGrade: 'A+',
    riskLevel: 'Low',
    riskNote: '高置信度 · 内线统治',
    valueAdvantage: '+14% vs 市场',
    aiReasoning: '对阵湖人近5场平均14.8篮板，浓眉受困犯规风险，Jokić二次进攻卡位率全联盟第1',
    details: {
      l5: 100,
      l10: 90,
      l20: 85,
      h2h: 100,
      dvp: '29th Def vs C',
      season: 88,
      proj: 14.2,
      diff: 1.7,
      edge: 14.2,
    },
    backtest: {
      wins: 9,
      losses: 1,
      history: ['win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '聪明钱大额买入 Over',
      publicPct: 72,
      sharpPct: 89,
    },
  },
  {
    id: 'prop-7',
    rank: 7,
    player: 'Shai Gilgeous-Alexander',
    team: 'OKC',
    position: '控球后卫',
    batOrStyle: '核心单打得分手',
    opponent: 'DAL',
    opponentPitcherOrDef: '独行侠外线防守',
    sport: 'NBA',
    propType: 'Over 30.5 得分 (Points)',
    propTypeKey: 'Points',
    line: 30.5,
    odds: '-115',
    bestBookmaker: 'FanDuel',
    aiScore: 88,
    aiGrade: 'A',
    riskLevel: 'Low',
    riskNote: '低风险 · 稳定输出',
    valueAdvantage: '+9% vs 市场',
    aiReasoning: '近10场8次得分30+，主场场均罚球11.2次，造犯规效率极高',
    details: {
      l5: 80,
      l10: 80,
      l20: 80,
      h2h: 75,
      dvp: '22nd Def vs PG',
      season: 82,
      proj: 33.4,
      diff: 2.9,
      edge: 9.5,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率从 -105 调至 -115',
      publicPct: 58,
      sharpPct: 76,
    },
  },
  {
    id: 'prop-8',
    rank: 8,
    player: 'Shohei Ohtani',
    team: 'LAD',
    position: '指定打击',
    batOrStyle: '左打 · 第1棒 DH',
    opponent: 'SF',
    opponentPitcherOrDef: '右投 Logan Webb',
    sport: 'MLB',
    propType: 'Over 0.5 本垒打 (Home Runs)',
    propTypeKey: 'HomeRuns',
    line: 0.5,
    odds: '+240',
    bestBookmaker: 'BetMGM',
    aiScore: 86,
    aiGrade: 'A-',
    riskLevel: 'Medium',
    riskNote: '高回报 · 爆力输出',
    valueAdvantage: '+22% 错价错估',
    aiReasoning: '对Webb生涯敲出4支本垒打，今日球场顺风12mph，出球初速全联盟领跑',
    details: {
      l5: 40,
      l10: 50,
      l20: 45,
      h2h: 60,
      dvp: '.310 ISO',
      season: 42,
      proj: 0.38,
      diff: 0.18,
      edge: 22.0,
    },
    backtest: {
      wins: 5,
      losses: 5,
      history: ['win', 'loss', 'win', 'loss', 'win', 'loss', 'win', 'loss', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率 +270 迅速下调至 +240',
      publicPct: 60,
      sharpPct: 81,
    },
  },
  {
    id: 'prop-9',
    rank: 9,
    player: 'Caitlin Clark',
    team: 'IND',
    position: '控球后卫',
    batOrStyle: '主控 · 超远三分',
    opponent: 'NYL',
    opponentPitcherOrDef: '自由人外线防守',
    sport: 'WNBA',
    propType: 'Over 3.5 三分球 (3PM)',
    propTypeKey: '3PM',
    line: 3.5,
    odds: '+110',
    bestBookmaker: 'DraftKings',
    aiScore: 85,
    aiGrade: 'B+',
    riskLevel: 'Medium',
    riskNote: '中风险 · 手感爆发',
    valueAdvantage: '+11% vs 市场',
    aiReasoning: '近10场8次命中4+三分，场均出手11.4次三分球，节奏极快',
    details: {
      l5: 80,
      l10: 80,
      l20: 70,
      h2h: 67,
      dvp: '25th 3P Def',
      season: 75,
      proj: 4.1,
      diff: 0.6,
      edge: 11.2,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'loss'],
    },
    sharpMoney: {
      detected: false,
      movement: '微调',
      publicPct: 68,
      sharpPct: 54,
    },
  },
  {
    id: 'prop-10',
    rank: 10,
    player: 'Patrick Mahomes',
    team: 'KC',
    position: '四分卫',
    batOrStyle: '传球核心',
    opponent: 'LV',
    opponentPitcherOrDef: '突袭者次要防守',
    sport: 'NFL',
    propType: 'Over 2.5 传球达阵 (Passing TDs)',
    propTypeKey: 'Passing TDs' as any,
    line: 2.5,
    odds: '+135',
    bestBookmaker: 'Caesars',
    aiScore: 87,
    aiGrade: 'A-',
    riskLevel: 'Medium',
    riskNote: '中风险 · 红区统治',
    valueAdvantage: '+15% 错价',
    aiReasoning: '主场面对突袭者近4场传出13次达阵，红区达阵率78.5%',
    details: {
      l5: 60,
      l10: 70,
      l20: 65,
      h2h: 100,
      dvp: '30th Pass Def',
      season: 70,
      proj: 2.85,
      diff: 0.35,
      edge: 15.0,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '机构买入 Over 达阵',
      publicPct: 52,
      sharpPct: 77,
    },
  },
];

export const MOCK_PRESET_QUESTIONS = [
  '今天有什么高价值的 MLB 安打推荐？',
  '推荐几个高胜率低风险的道具投注',
  'Shohei Ohtani 今日本垒打 AI 评分是多少？',
  '显示过去30天胜率最高的前3名球员信号',
];

export const MOCK_AI_RESPONSES: Record<string, string> = {
  '今天有什么高价值的 MLB 安打推荐？': `🎯 **AI 顶级 recommendation 为您生成！**

经过 12 维 Signal Engine 筛选，今日最具价值的 MLB 安打道具为：
1. **Jordan Walker (STL)** — Over 0.5 安打 (-220) | **AI 评分: 95 (A+)**
   - *亮点*: 11场连续安打，对右投 Michael King 打击率 .320，聪明钱强力推高盘口。
2. **Ernie Clement (TOR)** — Over 0.5 安打 (-175) | **AI 评分: 76 (B+)**
   - *亮点*: 连续5场命中，专门抓 Kutter Crawford 的高位四缝速球。

💡 *小贴士: 点击卡片“一键复制”可直接加入您的注单，或者切换到 Pro 模式查看深度 DvP 拆解。*`,

  '推荐几个高胜率低风险的道具投注': `🛡️ **为您精选 2 条低风险·高置信度 (Low Risk / High Confidence) 道具：**

1. **Jordan Walker (STL)** — Over 0.5 安打 | **AI 评分 95/100** (置信度 A+)
   - 样本: L10 命中率 100%，历史对战胜率 75%。
2. **Tommy Edman (LAD)** — Over 0.5 总垒打 | **AI 评分 89/100** (置信度 A)
   - 样本: L10 命中率 80%，对阵辛辛那提牛棚长打率 .545。

推荐分配仓位: 建议各投注 1.5 - 2.0 单位 (Unit)。`,

  'Shohei Ohtani 今日本垒打 AI 评分是多少？': `⚾ **Shohei Ohtani (大谷翔平) 今日本垒打 AI 评分: 86 / 100 (A-)**

- **盘口**: Over 0.5 本垒打 (Home Runs)
- **最优赔率**: +240 (BetMGM)
- **市场价值优势**: **+22%** (极其显著的市场错价错估)
- **AI 理由**: 大谷面对旧金山巨人先发 Logan Webb 生涯击出 4 支本垒打！今日道奇球场顺风 12 mph，出球初速 114+ mph。
- **风险提示**: 中等风险 (High Reward / Medium Risk)，建议 0.5 - 1.0 单位小注。`,
  
  '默认': `🤖 **HitAI 智能分析引擎就绪！**

为您扫描到今日 28 场比赛中 **5 条特级高价值信号**。
建议优先关注 **★1 Jordan Walker (AI 评分 95)** 和 **★2 Tommy Edman (AI 评分 89)**。
您也可以直接询问具体球员（如 "Jokic 篮板" 或 "Ohtani 本垒打"）。`
};
