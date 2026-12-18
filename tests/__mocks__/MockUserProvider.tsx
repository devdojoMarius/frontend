import React, { ReactNode } from 'react';
import { UserRole } from '../../src/types';
import { UserContext, UserContextType } from '../../src/context/UserProvider';

const mockUser = {
  id: '1',
  email: 'mock@example.com',
  name: 'Mock User',
  role: UserRole.USER,
  active: true,
  lastLogin: Date.now(),
};
const defaultMock: UserContextType = {
  user: mockUser,
  loading: false,
  error: null,
  reload: async () => {
    /**/
  },
  hasRole: () => false,
};

export const MockUserProvider = ({
  children,
  value = defaultMock,
}: {
  children: React.ReactNode;
  value?: UserContextType;
}): ReactNode => {
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
