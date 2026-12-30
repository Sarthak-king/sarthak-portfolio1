/**
 * Google Gemini Provider Adapter (Modular REST API — zero SDK bloat).
 * Reads credentials strictly from server-side environment variables.
 */
export async function generateGeminiReply({ messages, systemPrompt, signal }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    err.code = 'AI_NOT_CONFIGURED';
    err.status = 503;
    throw err;
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  // Map conversation roles to Gemini's expected schema ('user' | 'model')
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const res = await fetch(endpoint, {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.45,
        topP: 0.9,
        maxOutputTokens: 700,
      },
    }),
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({}));
    const upstreamMsg = detail?.error?.message || `Gemini API error (${res.status})`;
    const err = new Error(upstreamMsg);
    err.status = res.status === 429 ? 429 : res.status === 401 || res.status === 403 ? 502 : 502;
    err.code = res.status === 429 ? 'RATE_LIMITED' : 'PROVIDER_ERROR';
    throw err;
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || '')
    .join('')
    .trim();

  if (!reply) {
    const err = new Error('The AI provider returned an empty response.');
    err.status = 502;
    err.code = 'EMPTY_RESPONSE';
    throw err;
  }

  return { reply, provider: 'gemini', model };
}
