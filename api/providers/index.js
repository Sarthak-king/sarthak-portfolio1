import { generateGeminiReply } from './gemini.js';
import { generateOpenAIReply } from './openai.js';

const PROVIDERS = {
  gemini: generateGeminiReply,
  openai: generateOpenAIReply,
};

/**
 * Resolves the active AI provider based on environment configuration.
 * - Explicit AI_PROVIDER ('gemini' | 'openai') takes priority.
 * - Otherwise auto-selects whichever API key is present on the server.
 */
export function resolveProvider() {
  const configured = (process.env.AI_PROVIDER || '').trim().toLowerCase();

  if (configured && PROVIDERS[configured]) {
    const hasKey =
      configured === 'gemini'
        ? Boolean(process.env.GEMINI_API_KEY)
        : Boolean(process.env.OPENAI_API_KEY);
    return { name: configured, run: PROVIDERS[configured], hasKey };
  }

  if (process.env.GEMINI_API_KEY) {
    return { name: 'gemini', run: PROVIDERS.gemini, hasKey: true };
  }
  if (process.env.OPENAI_API_KEY) {
    return { name: 'openai', run: PROVIDERS.openai, hasKey: true };
  }

  return { name: configured || 'gemini', run: null, hasKey: false };
}
