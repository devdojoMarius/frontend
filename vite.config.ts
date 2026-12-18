import { defineConfig as testConfig } from 'vitest/config';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const config = defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/graphql': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/ws': {
        target: 'ws://localhost:8080',
        ws: true,
      },
    },
  },
});

const tstConfig = testConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: [
      'src/**/*.test.{js,ts,jsx,tsx}',
      'tests/**/*.test.{js,ts,jsx,tsx}',
    ],
    exclude: ['node_modules/**', 'dist/**'],
    reporters: ['junit', 'verbose'],
    outputFile: './test-results/junit.xml',
    setupFiles: './tests/setupTests.ts',
    server: {
      deps: {
        inline: ['@mui/x-data-grid'],
      },
    },
  },
});

export default {
  ...config,
  ...tstConfig,
};
