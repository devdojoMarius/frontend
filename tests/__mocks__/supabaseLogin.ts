import { vi } from 'vitest';

export const mockSignInWithPassword = vi.fn();
export const mockSetUser = vi.fn();

vi.mock('../../src/supabase/SupabaseHook.ts', () => ({
  useSupabase: (): {
    supabase: { auth: { signInWithPassword: typeof mockSignInWithPassword } };
    user: null;
    setUser: typeof mockSetUser;
  } => ({
    supabase: {
      auth: {
        signInWithPassword: mockSignInWithPassword,
      },
    },
    user: null,
    setUser: mockSetUser,
  }),
}));
