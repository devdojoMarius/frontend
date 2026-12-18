import { vi } from 'vitest';

export const mockSignUp = vi.fn();
export const mockSetUser = vi.fn();

vi.mock('../../src/supabase/SupabaseHook.ts', () => ({
  useSupabase: (): {
    supabase: { auth: { signUp: typeof mockSignUp } };
    user: null;
    setUser: typeof mockSetUser;
  } => ({
    supabase: {
      auth: {
        signUp: mockSignUp,
      },
    },
    user: null,
    setUser: mockSetUser,
  }),
}));
