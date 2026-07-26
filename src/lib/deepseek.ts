// DeepSeek AI 客户端 — 通过 /api/deepseek 代理调用（开发走 Vite proxy，生产走 Vercel Edge）。
// 全部调用支持失败回退：调用方拿到 null / 抛错时应降级到本地 mock。

export interface ChatMsg {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const ENDPOINT = '/api/deepseek/chat/completions';
// DeepSeek v4 系列：flash 低延迟，pro 深推理。默认关闭 thinking 保证流式首字延迟。
const MODEL = 'deepseek-v4-flash';

/** 流式对话：每收到一段增量文本调用 onDelta，结束后 resolve 完整文本 */
export async function streamChat(
  messages: ChatMsg[],
  onDelta: (fullText: string) => void,
  opts: { temperature?: number; maxTokens?: number; signal?: AbortSignal } = {}
): Promise<string> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: opts.signal,
    body: JSON.stringify({
      model: MODEL,
      thinking: { type: 'disabled' },
      messages,
      stream: true,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.maxTokens ?? 1600,
    }),
  });

  if (!res.ok || !res.body) {
    throw new Error(`DeepSeek API ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === '[DONE]') continue;
      try {
        const json = JSON.parse(payload);
        const delta = json.choices?.[0]?.delta?.content;
        if (delta) {
          fullText += delta;
          onDelta(fullText);
        }
      } catch {
        // 忽略不完整的 SSE 分片
      }
    }
  }

  return fullText;
}

/** 单次非流式调用（用于串关生成等需要完整 JSON 的场景） */
export async function chatOnce(
  messages: ChatMsg[],
  opts: { temperature?: number; maxTokens?: number; jsonMode?: boolean } = {}
): Promise<string> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      thinking: { type: 'disabled' },
      messages,
      stream: false,
      temperature: opts.temperature ?? 0.5,
      max_tokens: opts.maxTokens ?? 2000,
      ...(opts.jsonMode ? { response_format: { type: 'json_object' } } : {}),
    }),
  });

  if (!res.ok) {
    throw new Error(`DeepSeek API ${res.status}`);
  }

  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? '';
}
