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
          rewrite: () => '/chat/completions',
          headers: {
            Authorization: `Bearer ${env.DEEPSEEK_API_KEY || ''}`,
          },
        },
        '/api/sportsdata': {
          target: 'https://api.sportsdata.io',
          changeOrigin: true,
          rewrite: (p) => {
            // 前端传 /api/sportsdata?path=/v3/...，解出上游路径并附加密钥
            const u = new URL(p, 'http://localhost');
            const path = u.searchParams.get('path') || '';
            return `${path}?key=${env.SPORTSDATAIO_API_KEY || ''}`;
          },
        },
      },
    },
  };
});
