import { defineConfig } from 'vitest/config';

export default defineConfig({
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    },
  },
  test: {
    include: ['apps/api/**/*.spec.ts'],
    environment: 'node',
    clearMocks: true,
    restoreMocks: true,
    reporters: ['default'],
  },
});
