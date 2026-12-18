import { describe, expect, it, vi } from 'vitest';
import type * as ApolloClientModule from '@apollo/client';

vi.stubEnv('VITE_DEV', 'true');
vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'public-anon-key');
vi.stubEnv('VITE_GRAPHQL_URL', 'https://example.com/graphql');

vi.mock('@apollo/client', async () => {
  const actual: typeof ApolloClientModule =
    await vi.importActual('@apollo/client');
  return {
    ...actual,
    ApolloClient: vi
      .fn()
      .mockImplementation(
        (config: ConstructorParameters<typeof actual.ApolloClient>[0]) => ({
          ...config,
        }),
      ),
  };
});

describe('ApolloClient config', async () => {
  const mod = await import('../../../src/client'); // dynamischer Import
  it('should initialize with correct uri from env', () => {
    expect(mod.graphqlUrl).toBe('https://example.com/graphql');
  });
});
