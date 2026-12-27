import { defineConfig } from 'vitest/config';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter({ fallback: 'index.html' }),
      alias: { $lib: 'src/lib' },
    }),
  ],
  // Prevent vite from obscuring Rust compiler errors
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true
  },
  test: {
    environment: 'jsdom',
    include: ['src/tests/**/*.test.ts'],
    globals: true,
  },
});
