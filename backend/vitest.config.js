import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: {
      NODE_NO_WARNINGS: '1',
    },
  },
});