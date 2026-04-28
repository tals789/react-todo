import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isProd = mode === 'production'

  return {
    base: isProd ? '/react-todo/' : '/',
    plugins: [react()],
    resolve: {
      // Настройка алиаса @/ → src/
      alias: [
        {
          find: '@',
          replacement: path.resolve('./src') + '/',
        },
      ],
    },
}
})
