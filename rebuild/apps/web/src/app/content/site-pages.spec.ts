import { describe, expect, it } from 'vitest';

import { routes } from '../app.routes';
import { sitePages } from './site-pages';

describe('JoinHook site map', () => {
  it('does not contain duplicate page paths', () => {
    const paths = sitePages.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('registers every editorial page in the Angular router', () => {
    const routerPaths = new Set(
      routes
        .map((route) => route.path)
        .filter((path): path is string => typeof path === 'string'),
    );

    for (const page of sitePages) {
      expect(routerPaths.has(page.path), `Missing route: /${page.path}`).toBe(true);
    }
  });

  it('points each call to action to a registered route', () => {
    const routerPaths = new Set(
      routes
        .map((route) => route.path)
        .filter((path): path is string => typeof path === 'string'),
    );

    for (const page of sitePages) {
      if (!page.ctaPath) continue;
      const normalizedPath = page.ctaPath.replace(/^\/+/, '');
      expect(
        routerPaths.has(normalizedPath),
        `Invalid CTA target on /${page.path}: ${page.ctaPath}`,
      ).toBe(true);
    }
  });
});
