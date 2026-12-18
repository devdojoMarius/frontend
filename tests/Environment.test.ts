import { afterEach, describe, expect, test, vi } from 'vitest';
import Environment from '../src/Environment';

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
(global as any).window = {
  __ENV__: {
    SUPABASE_URL: 'https://prod.supabase.url',
    SUPABASE_ANON_KEY: 'prod-anon-key',
  },
};

describe('Environment', () => {
  afterEach(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
    (global as any).window.__ENV__ = {
      SUPABASE_URL: 'https://prod.supabase.url',
      SUPABASE_ANON_KEY: 'prod-anon-key',
    };
  });

  test('development() returns true when VITE_DEV is "true"', () => {
    vi.stubEnv('VITE_DEV', 'true');
    expect(Environment._private.development()).toBe(true);
  });

  test('development() returns false when VITE_DEV is not "true"', () => {
    vi.stubEnv('VITE_DEV', 'false');
    expect(Environment._private.development()).toBe(false);

    vi.stubEnv('VITE_DEV', undefined);
    expect(Environment._private.development()).toBe(false);
  });
});
