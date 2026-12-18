import { ReactNode } from 'react';
import { AuthContext } from '../../src/context/AuthProvider';

type AuthContextType = {
  accessToken: string | null;
  setAccessToken: (t: string | null) => void;
  logout: () => Promise<void>;
};

const defaultMock: AuthContextType = {
  accessToken: 'mock-jwt-token',
  setAccessToken: () => {
    /** noop */
  },
  logout: async () => {
    /** noop */
  },
};

export const MockAuthProvider = ({
  children,
  value = defaultMock,
}: {
  children: ReactNode;
  value?: AuthContextType;
}): ReactNode => {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
