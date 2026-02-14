import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test-setup.ts',
        '**/*.spec.ts',
        '**/*.test.ts'
      ]
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@app': resolve(__dirname, './src/app'),
      '@spartan-ng/helm/button': resolve(__dirname, './libs/ui/button/src/index.ts'),
      '@spartan-ng/helm/card': resolve(__dirname, './libs/ui/card/src/index.ts'),
      '@spartan-ng/helm/field': resolve(__dirname, './libs/ui/field/src/index.ts'),
      '@spartan-ng/helm/icon': resolve(__dirname, './libs/ui/icon/src/index.ts'),
      '@spartan-ng/helm/input': resolve(__dirname, './libs/ui/input/src/index.ts'),
      '@spartan-ng/helm/item': resolve(__dirname, './libs/ui/item/src/index.ts'),
      '@spartan-ng/helm/label': resolve(__dirname, './libs/ui/label/src/index.ts'),
      '@spartan-ng/helm/separator': resolve(__dirname, './libs/ui/separator/src/index.ts'),
      '@spartan-ng/helm/sonner': resolve(__dirname, './libs/ui/sonner/src/index.ts'),
      '@spartan-ng/helm/textarea': resolve(__dirname, './libs/ui/textarea/src/index.ts'),
      '@spartan-ng/helm/utils': resolve(__dirname, './libs/ui/utils/src/index.ts'),
    }
  }
});
