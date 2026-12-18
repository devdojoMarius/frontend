import React, { createContext, useContext, useEffect, useState } from 'react';
import { authStore } from './authStore';
import { refreshToken, restClient } from '../client/rest/restClient';

type AuthContextType = {
  accessToken: string | null;
  setAccessToken: (t: string | null) => void;
  logout: () => Promise<void>;
  ready: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export { AuthContext };

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [accessToken, setAccessToken] = useState(() =>
    authStore.getAccessToken(),
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const bootstrap = async (): Promise<void> => {
      try {
        const token = await refreshToken();
        if (mounted) {
          setAccessToken(token);
        }
      } finally {
        if (mounted) {
          setReady(true);
        }
      }
    };

    void bootstrap();

    return (): void => {
      mounted = false;
    };
  }, []);

  const logout = async (): Promise<void> => {
    try {
      await restClient.post('/api/logout', null, {
        withCredentials: true,
      });
    } finally {
      setAccessToken(null);
      authStore.setAccessToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ accessToken, setAccessToken, logout, ready }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};
