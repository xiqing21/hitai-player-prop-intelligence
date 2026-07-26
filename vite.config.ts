import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// 开发环境下由 Vite 代理注入密钥（生产环境走 /api Vercel Edge Functions），
// 密钥永远不进入前端 bundle。
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api/deepseek': {
          target: 'https://api.deepseek.com',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api\/deepseek/, ''),
          headers: {
            Authorization: `Bearer ${env.DEEPSEEK_API_KEY || ''}`,
          },
        },
        '/api/sportsdata': {
          target: 'https://api.sportsdata.io',
          changeOrigin: true,
          rewrite: (p) => {
            const stripped = p.replace(/^\/api\/sportsdata/, '');
            const sep = stripped.includes('?') ? '&' : '?';
            return `${stripped}${sep}key=${env.SPORTSDATAIO_API_KEY || ''}`;
          },
        },
      },
    },
  };
});
