import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local dev-server middleware that mounts /api/chat (Vercel Serverless Function)
 * directly inside `npm run dev` — reading server-only env vars (.env / .env.local)
 * without exposing any API keys to browser JavaScript.
 */
function localApiChatPlugin() {
  return {
    name: 'local-api-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        // Load non-VITE_ env vars strictly into Node's process.env for this handler
        const env = loadEnv(server.config.mode || 'development', process.cwd(), '');
        for (const key of [
          'AI_PROVIDER',
          'GEMINI_API_KEY',
          'GEMINI_MODEL',
          'OPENAI_API_KEY',
          'OPENAI_MODEL',
        ]) {
          if (env[key]) {
            process.env[key] = env[key];
          }
        }

        const mod = await server.ssrLoadModule('/api/chat.js');
        await mod.default(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiChatPlugin()],
  server: {
    port: 5173,
    open: false,
  },
});
