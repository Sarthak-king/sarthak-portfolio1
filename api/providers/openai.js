/**
 * OpenAI Provider Adapter (Modular REST API — zero SDK bloat).
 * Reads credentials strictly from server-side environment variables.
 */
export async function generateOpenAIReply({ messages, systemPrompt, signal }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    const err = new Error('OPENAI_API_KEY is not configured on the server.');
    err.code = 'AI_NOT_CONFIGURED';
    err.status = 503;
    throw err;
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.45,
      max_tokens: 700,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content,
        })),
      ],
    }),
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    const upstreamMsg = detail?.error?.message || `OpenAI API error (${res.status})`;
    const err = new Error(upstreamMsg);
    err.status = res.status === 429 ? 429 : 502;
    err.code = res.status === 429 ? 'RATE_LIMITED' : 'PROVIDER_ERROR';
    throw err;
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();

  if (!reply) {
    const err = new Error('The AI provider returned an empty response.');
    err.status = 502;
    err.code = 'EMPTY_RESPONSE';
    throw err;
  }

  return { reply, provider: 'openai', model };
}
