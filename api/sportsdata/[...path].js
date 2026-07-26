export const config = { runtime: 'edge' };

// 生产环境 SportsDataIO 代理：密钥保存在 Vercel 环境变量 SPORTSDATAIO_API_KEY，
// 前端调用 /api/sportsdata/v3/mlb/scores/json/GamesByDate/2026-07-26 等路径。
export default async function handler(req) {
  const url = new URL(req.url);
  const upstreamPath = url.pathname.replace(/^\/api\/sportsdata/, '');

  if (!process.env.SPORTSDATAIO_API_KEY) {
    return new Response(JSON.stringify({ error: 'SPORTSDATAIO_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const params = new URLSearchParams(url.search);
  params.set('key', process.env.SPORTSDATAIO_API_KEY);

  const upstream = await fetch(`https://api.sportsdata.io${upstreamPath}?${params.toString()}`, {
    method: 'GET',
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('content-type') || 'application/json',
      'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
    },
  });
}
