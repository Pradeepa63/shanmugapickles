import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api/create-razorpay-order': {
        target: 'https://jkpxlsmrqskyulndjcoc.supabase.co/functions/v1/create-razorpay-order',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/create-razorpay-order/, ''),
      },
      '/api/verify-razorpay-payment': {
        target: 'https://jkpxlsmrqskyulndjcoc.supabase.co/functions/v1/verify-razorpay-payment',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/verify-razorpay-payment/, ''),
      },
    },
  },
})
