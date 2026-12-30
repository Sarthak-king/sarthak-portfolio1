import { buildSystemPrompt } from '../src/data/sarthakKnowledge.js';
import { resolveProvider } from './providers/index.js';

/**
 * =========================================================================
 *  /api/chat — Vercel Serverless Function (also mounted in Vite dev server)
 * =========================================================================
 *  - Keeps AI API keys strictly server-side (never exposed to browser JS).
 *  - Basic sliding-window IP rate limiting (15 requests / 60 seconds).
 *    Note: In-memory limits reset per serverless cold start. For multi-region
 *    production scale, swap the Map below with Upstash Redis / Vercel KV.
 *  - Strict input validation, message truncation, and timeout protection.
 */

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1200;
const PROVIDER_TIMEOUT_MS = 20_000;

const ipBuckets = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    ipBuckets.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  // Light memory hygiene
  if (ipBuckets.size > 2000) {
    for (const [key, list] of ipBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, fresh);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeMessages(raw) {
  if (!Array.isArray(raw)) return null;

  const cleaned = raw
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string'
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((item) => item.content.length > 0)
    .slice(-MAX_HISTORY_MESSAGES);

  if (cleaned.length === 0) return null;
  if (cleaned[cleaned.length - 1].role !== 'user') return null;

  return cleaned;
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }

  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64_000) {
        resolve(null);
      }
    });
    req.on('end', () => {
      if (!raw) return resolve(null);
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(
      res,
      405,
      { code: 'METHOD_NOT_ALLOWED', error: 'Only POST requests are supported.' },
      { Allow: 'POST, OPTIONS' }
    );
    return;
  }

  // Basic per-IP rate limiting
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    sendJson(
      res,
      429,
      {
        code: 'RATE_LIMITED',
        error: `Too many requests. Please wait ${limit.retryAfterSec} seconds before asking again.`,
      },
      { 'Retry-After': String(limit.retryAfterSec) }
    );
    return;
  }

  // Verify AI provider configuration (never return fake responses)
  const provider = resolveProvider();
  if (!provider.hasKey || !provider.run) {
    sendJson(res, 503, {
      code: 'AI_NOT_CONFIGURED',
      error:
        'Sarthak AI is not connected to a live AI API yet. Add GEMINI_API_KEY (or OPENAI_API_KEY) to your server environment variables (.env.local locally or Vercel Environment Variables) to enable real conversational responses.',
    });
    return;
  }

  // Validate request body
  const body = await readBody(req);
  const messages = sanitizeMessages(body?.messages);
  if (!messages) {
    sendJson(res, 400, {
      code: 'INVALID_REQUEST',
      error: 'Please provide a valid non-empty user message.',
    });
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);

  try {
    const systemPrompt = buildSystemPrompt();
    const result = await provider.run({
      messages,
      systemPrompt,
      signal: controller.signal,
    });

    sendJson(res, 200, {
      reply: result.reply,
      provider: result.provider,
      model: result.model,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      sendJson(res, 504, {
        code: 'TIMEOUT',
        error: 'Sarthak AI took too long to respond. Please try again.',
      });
      return;
    }

    const status = err?.status || 502;
    const code = err?.code || 'PROVIDER_ERROR';

    // Log diagnostic message server-side without exposing secrets to clients
    console.error('[api/chat error]', code, err?.message || err);

    sendJson(
      res,
      status,
      {
        code,
        error:
          status === 429
            ? 'The AI service is temporarily rate-limited. Please try again in a moment.'
            : 'Sarthak AI is temporarily unavailable right now. Please try again shortly.',
      }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
