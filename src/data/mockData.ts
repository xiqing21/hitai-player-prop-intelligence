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

export const ALL_PLAYER_PROPS: PlayerProp[] = [
  // ==================== MLB 棒球 ====================
  {
    id: 'mlb-1',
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
    id: 'mlb-2',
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
    id: 'mlb-3',
    rank: 3,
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
    aiReasoning: '对Webb生涯敲出4支本垒打！今日道奇球场顺风 12mph，出球初速全联盟领跑',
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
    id: 'mlb-4',
    rank: 4,
    player: 'Paul Skenes',
    team: 'PIT',
    position: '先发投手',
    batOrStyle: '右投 · 先发 ACE',
    opponent: 'CHC',
    opponentPitcherOrDef: '芝加哥小熊打线',
    sport: 'MLB',
    propType: 'Over 7.5 三振 (Strikeouts)',
    propTypeKey: 'Strikeouts',
    line: 7.5,
    odds: '-130',
    bestBookmaker: 'DraftKings',
    aiScore: 91,
    aiGrade: 'A+',
    riskLevel: 'Low',
    riskNote: '高置信度 · 三振机器',
    valueAdvantage: '+11% vs 市场',
    aiReasoning: '近5场先发4次突破 8+ 三振！小熊打线面对 98mph+ 快速球挥空率高达 34.2%',
    details: {
      l5: 80,
      l10: 90,
      l20: 85,
      h2h: 100,
      dvp: '34.2% Whiff',
      season: 88,
      proj: 9.1,
      diff: 1.6,
      edge: 11.5,
    },
    backtest: {
      wins: 9,
      losses: 1,
      history: ['win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '机构重仓三振 Over',
      publicPct: 70,
      sharpPct: 88,
    },
  },
  {
    id: 'mlb-5',
    rank: 5,
    player: 'Tarik Skubal',
    team: 'DET',
    position: '先发投手',
    batOrStyle: '左投 · 赛扬热门',
    opponent: 'CWS',
    opponentPitcherOrDef: '芝加哥白袜打线',
    sport: 'MLB',
    propType: 'Over 6.5 三振 (Strikeouts)',
    propTypeKey: 'Strikeouts',
    line: 6.5,
    odds: '-145',
    bestBookmaker: 'Caesars',
    aiScore: 88,
    aiGrade: 'A',
    riskLevel: 'Low',
    riskNote: '低风险 · 压制力极强',
    valueAdvantage: '+9% vs 市场',
    aiReasoning: '白袜打线全联盟被三振率第1高，Skubal变速球本赛季打者打击率仅 .128',
    details: {
      l5: 100,
      l10: 80,
      l20: 80,
      h2h: 85,
      dvp: '28.5% K-Rate',
      season: 82,
      proj: 8.2,
      diff: 1.7,
      edge: 9.8,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '盘口持续上调',
      publicPct: 62,
      sharpPct: 78,
    },
  },
  {
    id: 'mlb-6',
    rank: 6,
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

  // ==================== NBA 篮球 ====================
  {
    id: 'nba-1',
    rank: 1,
    player: 'Nikola Jokić',
    team: 'DEN',
    position: '中锋',
    batOrStyle: '核心主力中锋',
    opponent: 'LAL',
    opponentPitcherOrDef: '湖人内线防守',
    sport: 'NBA',
    propType: 'Over 12.5 篮板 (Rebounds)',
    propTypeKey: 'Rebounds',
    line: 12.5,
    odds: '-125',
    bestBookmaker: 'DraftKings',
    aiScore: 94,
    aiGrade: 'A+',
    riskLevel: 'Low',
    riskNote: '高置信度 · 内线统治',
    valueAdvantage: '+14% vs 市场',
    aiReasoning: '对阵湖人近5场场均 14.8 篮板！浓眉受困犯规风险，Jokić二次进攻卡位率全联盟第1',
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
    id: 'nba-2',
    rank: 2,
    player: 'Luka Dončić',
    team: 'LAL',
    position: '控球后卫',
    batOrStyle: '组织发动机',
    opponent: 'PHX',
    opponentPitcherOrDef: '太阳外线防守',
    sport: 'NBA',
    propType: 'Over 8.5 助攻 (Assists)',
    propTypeKey: 'Assists',
    line: 8.5,
    odds: '-135',
    bestBookmaker: 'FanDuel',
    aiScore: 90,
    aiGrade: 'A+',
    riskLevel: 'Low',
    riskNote: '低风险 · 组织核心',
    valueAdvantage: '+10% vs 市场',
    aiReasoning: '近10场8次助攻上双，挡拆潜在助攻次数场均 18.4 次，太阳防守挡拆失分全联盟前5高',
    details: {
      l5: 80,
      l10: 80,
      l20: 85,
      h2h: 90,
      dvp: '26th vs PG AST',
      season: 84,
      proj: 10.4,
      diff: 1.9,
      edge: 10.2,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率从 -115 调至 -135',
      publicPct: 65,
      sharpPct: 84,
    },
  },
  {
    id: 'nba-3',
    rank: 3,
    player: 'Stephen Curry',
    team: 'GSW',
    position: '控球后卫',
    batOrStyle: '历史级射手',
    opponent: 'SAC',
    opponentPitcherOrDef: '国王外线防守',
    sport: 'NBA',
    propType: 'Over 4.5 三分球 (3PM)',
    propTypeKey: '3PM',
    line: 4.5,
    odds: '+115',
    bestBookmaker: 'BetMGM',
    aiScore: 89,
    aiGrade: 'A',
    riskLevel: 'Medium',
    riskNote: '爆发力极强 · 顺风爆发',
    valueAdvantage: '+16% 价值错价',
    aiReasoning: '对阵国王生涯场均命中 5.2 记三分！国王防守无球掩护限制排名倒数第 3',
    details: {
      l5: 80,
      l10: 70,
      l20: 75,
      h2h: 80,
      dvp: '28th 3P Def',
      season: 72,
      proj: 5.3,
      diff: 0.8,
      edge: 16.4,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '聪明钱扫盘 Over',
      publicPct: 58,
      sharpPct: 80,
    },
  },
  {
    id: 'nba-4',
    rank: 4,
    player: 'Shai Gilgeous-Alexander',
    team: 'OKC',
    position: '得分后卫',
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
    aiReasoning: '近10场8次得分 30+，主场场均造犯规 11.2 次，中距离单打命中率 54.5%',
    details: {
      l5: 80,
      l10: 80,
      l20: 80,
      h2h: 75,
      dvp: '22nd Def vs SG',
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
    id: 'nba-5',
    rank: 5,
    player: 'Victor Wembanyama',
    team: 'SAS',
    position: '大前锋 / 中锋',
    batOrStyle: '攻防一体神兽',
    opponent: 'HOU',
    opponentPitcherOrDef: '火箭内线防守',
    sport: 'NBA',
    propType: 'Over 10.5 篮板 (Rebounds)',
    propTypeKey: 'Rebounds',
    line: 10.5,
    odds: '-120',
    bestBookmaker: 'DraftKings',
    aiScore: 87,
    aiGrade: 'A-',
    riskLevel: 'Low',
    riskNote: '低风险 · 篮板收割机',
    valueAdvantage: '+8% vs 市场',
    aiReasoning: '场均上场 32 分钟抓 11.8 篮板，火箭打法偏快投篮挥霍多二次篮板机会',
    details: {
      l5: 80,
      l10: 90,
      l20: 80,
      h2h: 75,
      dvp: '25th REB Def',
      season: 80,
      proj: 12.1,
      diff: 1.6,
      edge: 8.4,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: false,
      movement: '盘口平稳',
      publicPct: 52,
      sharpPct: 65,
    },
  },

  // ==================== NFL 橄榄球 ====================
  {
    id: 'nfl-1',
    rank: 1,
    player: 'Patrick Mahomes',
    team: 'KC',
    position: '四分卫',
    batOrStyle: '传球核心',
    opponent: 'LV',
    opponentPitcherOrDef: '突袭者次要防守',
    sport: 'NFL',
    propType: 'Over 2.5 传球达阵 (Passing TDs)',
    propTypeKey: 'Points',
    line: 2.5,
    odds: '+135',
    bestBookmaker: 'Caesars',
    aiScore: 87,
    aiGrade: 'A-',
    riskLevel: 'Medium',
    riskNote: '中风险 · 红区统治',
    valueAdvantage: '+15% 错价',
    aiReasoning: '主场面对突袭者近4场传出13次达阵，红区达阵效率 78.5%',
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
  {
    id: 'nfl-2',
    rank: 2,
    player: 'Christian McCaffrey',
    team: 'SF',
    position: '跑卫',
    batOrStyle: '全能战术核心',
    opponent: 'ARI',
    opponentPitcherOrDef: '红雀地面防守',
    sport: 'NFL',
    propType: 'Over 85.5 冲球码数 (Rushing Yards)',
    propTypeKey: 'Points',
    line: 85.5,
    odds: '-115',
    bestBookmaker: 'DraftKings',
    aiScore: 89,
    aiGrade: 'A',
    riskLevel: 'Low',
    riskNote: '低风险 · 地面霸主',
    valueAdvantage: '+11% vs 市场',
    aiReasoning: '对阵红雀近3场平均冲出 112 码，对方防跑码数全联盟倒数第 2',
    details: {
      l5: 80,
      l10: 80,
      l20: 85,
      h2h: 100,
      dvp: '31st Run Def',
      season: 85,
      proj: 98.4,
      diff: 12.9,
      edge: 11.2,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '机构持续关注',
      publicPct: 65,
      sharpPct: 82,
    },
  },

  // ==================== WNBA 女篮 ====================
  {
    id: 'wnba-1',
    rank: 1,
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
    aiReasoning: '近10场8次命中4+三分，场均出手 11.4 次三分球，比赛节奏极快',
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
    id: 'wnba-2',
    rank: 2,
    player: 'Angel Reese',
    team: 'CHI',
    position: '大前锋',
    batOrStyle: '篮板怪物',
    opponent: 'LAS',
    opponentPitcherOrDef: '火花内线防守',
    sport: 'WNBA',
    propType: 'Over 11.5 篮板 (Rebounds)',
    propTypeKey: 'Rebounds',
    line: 11.5,
    odds: '-125',
    bestBookmaker: 'FanDuel',
    aiScore: 88,
    aiGrade: 'A',
    riskLevel: 'Low',
    riskNote: '低风险 · 前场篮板收割',
    valueAdvantage: '+10% vs 市场',
    aiReasoning: '连续 15 场两双刷新纪录，前场进攻篮板卡位占全队 42%',
    details: {
      l5: 100,
      l10: 90,
      l20: 85,
      h2h: 80,
      dvp: '28th REB Def',
      season: 86,
      proj: 13.2,
      diff: 1.7,
      edge: 10.4,
    },
    backtest: {
      wins: 9,
      losses: 1,
      history: ['win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '机构重仓篮板 Over',
      publicPct: 70,
      sharpPct: 84,
    },
  },

  // ==================== SOCCER 足球 ====================
  {
    id: 'soccer-1',
    rank: 1,
    player: 'Kylian Mbappé',
    team: 'RM',
    position: '前锋',
    batOrStyle: '皇马核心射手',
    opponent: 'BAR',
    opponentPitcherOrDef: '巴萨后防线',
    sport: 'SOCCER',
    propType: 'Over 1.5 射正 (Shots on Target)',
    propTypeKey: 'Points',
    line: 1.5,
    odds: '-130',
    bestBookmaker: 'BetMGM',
    aiScore: 86,
    aiGrade: 'A-',
    riskLevel: 'Low',
    riskNote: '低风险 · 顶级反击触达',
    valueAdvantage: '+8% vs 市场',
    aiReasoning: '国家德比近3次交手均有 2+ 射正，巴萨高位防线防反击漏洞极大',
    details: {
      l5: 80,
      l10: 80,
      l20: 75,
      h2h: 100,
      dvp: 'High Line Def',
      season: 80,
      proj: 2.3,
      diff: 0.8,
      edge: 8.5,
    },
    backtest: {
      wins: 8,
      losses: 2,
      history: ['win', 'win', 'win', 'win', 'loss', 'win', 'win', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '赔率稳步推高',
      publicPct: 60,
      sharpPct: 75,
    },
  },
  {
    id: 'soccer-2',
    rank: 2,
    player: 'Erling Haaland',
    team: 'MCI',
    position: '中锋',
    batOrStyle: '曼城进球机器',
    opponent: 'ARS',
    opponentPitcherOrDef: '阿森纳后防',
    sport: 'SOCCER',
    propType: 'Over 0.5 进球 (Goals)',
    propTypeKey: 'Points',
    line: 0.5,
    odds: '+105',
    bestBookmaker: 'DraftKings',
    aiScore: 87,
    aiGrade: 'A-',
    riskLevel: 'Medium',
    riskNote: '爆力进球 · 主场加成',
    valueAdvantage: '+12% vs 市场',
    aiReasoning: '主场进球效率 1.2 目标/场，曼城边路横传包抄到位率 84%',
    details: {
      l5: 60,
      l10: 70,
      l20: 70,
      h2h: 67,
      dvp: '3rd vs ST',
      season: 72,
      proj: 0.85,
      diff: 0.35,
      edge: 12.1,
    },
    backtest: {
      wins: 7,
      losses: 3,
      history: ['win', 'win', 'loss', 'win', 'win', 'win', 'loss', 'win', 'win', 'loss'],
    },
    sharpMoney: {
      detected: true,
      movement: '聪明钱博进球',
      publicPct: 55,
      sharpPct: 78,
    },
  },
];

// Helper to calculate top 5 for any sport view
export const getTopPicksBySport = (sport: string): PlayerProp[] => {
  let filtered = ALL_PLAYER_PROPS;
  if (sport !== 'ALL') {
    filtered = ALL_PLAYER_PROPS.filter((p) => p.sport === sport);
  }
  return [...filtered].sort((a, b) => b.aiScore - a.aiScore).map((item, index) => ({
    ...item,
    rank: index + 1,
  }));
};

export const TOP_5_PROPS: PlayerProp[] = getTopPicksBySport('ALL').slice(0, 5);

export const PRO_SIGNAL_BOARD_PROPS: PlayerProp[] = ALL_PLAYER_PROPS;

export const MOCK_PRESET_QUESTIONS = [
  '今天有什么高价值的 MLB 安打推荐？',
  '推荐几个高胜率低风险的 NBA/MLB 道具',
  'Shohei Ohtani 今日本垒打 AI 评分是多少？',
  'Nikola Jokic 今晚篮板盘口推荐吗？',
  'Paul Skenes 三振 Over 7.5 AI 怎么看？',
  '显示过去30天胜率最高的前3名球员信号',
];

export const MOCK_AI_RESPONSES: Record<string, string> = {
  '今天有什么高价值的 MLB 安打推荐？': `🎯 **AI 顶级推荐为您生成！**

经过 12 维 Signal Engine 筛选，今日最具价值的 MLB 安打道具为：
1. **Jordan Walker (STL)** — Over 0.5 安打 (-220) | **AI 评分: 95 (A+)**
   - *亮点*: 11场连续安打，对右投 Michael King 打击率 .320，聪明钱强力推高盘口。
2. **Ernie Clement (TOR)** — Over 0.5 安打 (-175) | **AI 评分: 76 (B+)**
   - *亮点*: 连续5场命中，专门抓 Kutter Crawford 的高位四缝速球。

💡 *小贴士: 点击卡片“一键复制”可直接加入您的注单，或者切换到 Pro 模式查看深度 DvP 拆解。*`,

  '推荐几个高胜率低风险的 NBA/MLB 道具': `🛡️ **为您精选 3 条低风险·高置信度 (Low Risk / High Confidence) 道具：**

1. **Jordan Walker (STL - MLB)** — Over 0.5 安打 | **AI 评分 95/100** (置信度 A+)
   - 样本: L10 命中率 100%，历史对战胜率 75%。
2. **Nikola Jokić (DEN - NBA)** — Over 12.5 篮板 | **AI 评分 94/100** (置信度 A+)
   - 样本: 对阵湖人近5场平均 14.8 篮板，二次进攻卡位率全联盟第1。
3. **Paul Skenes (PIT - MLB)** — Over 7.5 三振 | **AI 评分 91/100** (置信度 A+)
   - 样本: 近5场先发4次突破 8+ 三振，小熊打线面对 98mph+ 快速球挥空率 34.2%。

推荐分配仓位: 建议各投注 1.5 - 2.0 单位 (Unit)。`,

  'Shohei Ohtani 今日本垒打 AI 评分是多少？': `⚾ **Shohei Ohtani (大谷翔平) 今日本垒打 AI 评分: 86 / 100 (A-)**

- **盘口**: Over 0.5 本垒打 (Home Runs)
- **最优赔率**: +240 (BetMGM)
- **市场价值优势**: **+22%** (极其显著的市场错价错估)
- **AI 理由**: 大谷面对旧金山巨人先发 Logan Webb 生涯击出 4 支本垒打！今日道奇球场顺风 12 mph，出球初速 114+ mph。
- **风险提示**: 中等风险 (High Reward / Medium Risk)，建议 0.5 - 1.0 单位小注。`,

  'Nikola Jokic 今晚篮板盘口推荐吗？': `🏀 **Nikola Jokić (金块) 篮板盘口深度 AI 拆解**

- **盘口**: Over 12.5 篮板 (Rebounds)
- **赔率**: -125 (DraftKings)
- **AI 评分**: **94 / 100 (A+)** [特级低风险推荐]
- **深度优势**:
  - 对阵湖人近 5 场平均抓 14.8 个篮板！
  - 浓眉受困犯规风险，Jokić 二次进攻卡位率全联盟第 1。
  - AI 模型预测值 14.2 个，存在 +14.2% 的市场 EDGE 优势！`,

  'Paul Skenes 三振 Over 7.5 AI 怎么看？': `⚾ **Paul Skenes (海盗) 三振盘口 AI 拆解**

- **盘口**: Over 7.5 三振 (Strikeouts)
- **赔率**: -130 (DraftKings)
- **AI 评分**: **91 / 100 (A+)**
- **深度优势**:
  - 近 5 场先发 4 次突破 8+ 三振！
  - 小熊队打线面对 98mph+ 高位快速球挥空率高达 34.2%。
  - 聪明钱流量占比 88%，机构重仓推高三振盘口。`,

  '默认': `🤖 **HitAI 智能分析引擎就绪！**

为您实时扫描到今日 MLB / NBA / NFL / WNBA / Soccer 比赛中 **多条特级高价值信号**。
您可以点击顶部运动标签（如 ⚾ MLB、🏀 NBA、🏈 NFL、⚽ Soccer）或筛选具体盘口（如三振、得分、篮板、助攻、三分球）。
随时在此提问任意球员或比赛盘口！`
};
