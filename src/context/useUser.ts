import { useContext } from 'react';
import { UserContextType } from './UserProvider';
import { UserContext } from './UserProvider';

export const useUser = (): UserContextType => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return ctx;
};
