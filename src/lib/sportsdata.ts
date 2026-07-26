// SportsDataIO 实时数据层 — 通过 /api/sportsdata 代理调用。
// 注意：Trial 密钥部分姓名字段返回 "Scrambled"，但赔率/比分/赛程结构完整。

export interface LiveGame {
  gameId: number;
  sport: 'MLB' | 'NBA';
  status: string;
  awayTeam: string;
  homeTeam: string;
  dateTime: string;
  awayScore: number | null;
  homeScore: number | null;
  pointSpread: number | null;
  overUnder: number | null;
  awayMoneyLine: number | null;
  homeMoneyLine: number | null;
}

function todayStr(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

async function fetchJson(path: string): Promise<any> {
  const res = await fetch(`/api/sportsdata?path=${encodeURIComponent(path)}`);
  if (!res.ok) throw new Error(`SportsDataIO ${res.status}`);
  return res.json();
}

/** 拉取今日 MLB + NBA 实时赛程与盘口（失败时返回空数组，由调用方降级） */
export async function fetchTodayGames(): Promise<LiveGame[]> {
  const date = todayStr();
  const results = await Promise.allSettled([
    fetchJson(`/v3/mlb/scores/json/GamesByDate/${date}`),
    fetchJson(`/v3/nba/scores/json/GamesByDate/${date}`),
  ]);

  const games: LiveGame[] = [];

  if (results[0].status === 'fulfilled' && Array.isArray(results[0].value)) {
    for (const g of results[0].value) {
      games.push({
        gameId: g.GameID,
        sport: 'MLB',
        status: g.Status,
        awayTeam: g.AwayTeam,
        homeTeam: g.HomeTeam,
        dateTime: g.DateTime,
        awayScore: g.AwayTeamRuns,
        homeScore: g.HomeTeamRuns,
        pointSpread: g.PointSpread,
        overUnder: g.OverUnder,
        awayMoneyLine: g.AwayTeamMoneyLine,
        homeMoneyLine: g.HomeTeamMoneyLine,
      });
    }
  }

  if (results[1].status === 'fulfilled' && Array.isArray(results[1].value)) {
    for (const g of results[1].value) {
      games.push({
        gameId: g.GameID,
        sport: 'NBA',
        status: g.Status,
        awayTeam: g.AwayTeam,
        homeTeam: g.HomeTeam,
        dateTime: g.DateTime,
        awayScore: g.AwayTeamScore ?? null,
        homeScore: g.HomeTeamScore ?? null,
        pointSpread: g.PointSpread ?? null,
        overUnder: g.OverUnder ?? null,
        awayMoneyLine: g.AwayTeamMoneyLine ?? null,
        homeMoneyLine: g.HomeTeamMoneyLine ?? null,
      });
    }
  }

  return games;
}
