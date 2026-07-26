export const config = { runtime: 'edge' };

// 生产环境 SportsDataIO 代理：前端以 /api/sportsdata?path=/v3/... 传上游路径。
// 密钥保存在 Vercel 环境变量 SPORTSDATAIO_API_KEY；仅放行 /v3/ 前缀防开放代理滥用。
export default async function handler(req) {
  if (!process.env.SPORTSDATAIO_API_KEY) {
    return new Response(JSON.stringify({ error: 'SPORTSDATAIO_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const url = new URL(req.url);
  const path = url.searchParams.get('path') || '';

  if (!path.startsWith('/v3/')) {
    return new Response(JSON.stringify({ error: 'Invalid path' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const upstream = await fetch(
    `https://api.sportsdata.io${path}?key=${process.env.SPORTSDATAIO_API_KEY}`
  );

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('content-type') || 'application/json',
      'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
    },
  });
}
