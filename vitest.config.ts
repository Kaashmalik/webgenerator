import { getViteConfig } from 'astro/config';

export default getViteConfig({
  test: { include: ['packages/**/*.test.ts', 'tests/components/**/*.test.ts'] },
} as Parameters<typeof getViteConfig>[0]);
