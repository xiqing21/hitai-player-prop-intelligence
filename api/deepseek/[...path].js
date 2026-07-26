export const config = { runtime: 'edge' };

// 生产环境 DeepSeek 代理：密钥保存在 Vercel 环境变量 DEEPSEEK_API_KEY，
// 前端调用 /api/deepseek/chat/completions，支持 SSE 流式透传。
export default async function handler(req) {
  const url = new URL(req.url);
  const upstreamPath = url.pathname.replace(/^\/api\/deepseek/, '');

  if (!process.env.DEEPSEEK_API_KEY) {
    return new Response(JSON.stringify({ error: 'DEEPSEEK_API_KEY not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = req.method === 'POST' ? await req.text() : undefined;

  const upstream = await fetch(`https://api.deepseek.com${upstreamPath}${url.search}`, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body,
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('content-type') || 'application/json',
      'Cache-Control': 'no-cache',
    },
  });
}
