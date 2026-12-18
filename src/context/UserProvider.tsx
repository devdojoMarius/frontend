import React, { createContext, ReactNode, useState } from 'react';
import { gql, useMutation, useQuery } from '@apollo/client';
import { User, UserRole } from '../types/clientTypes';
import { useAuth } from './AuthProvider';

const USER_QUERY = gql`
  query Self {
    userSelf {
      id
      email
      name
      role
      active
      lastLogin
      profilePublic
    }
  }
`;

const UPDATE_PROFILE_VISIBILITY = gql`
  mutation UpdateUserVisibility($input: UpdateUserProfileVisibility!) {
    updateUserVisibility(input: $input) {
      id
      profilePublic
    }
  }
`;

type UpdateProfileVisibilityResponse = {
  updateUserVisibility: {
    __typename: 'User';
    id: string;
    profilePublic: boolean;
  };
};

type UpdateProfileVisibilityVariables = {
  input: {
    userId: string;
    profilePublic: boolean;
  };
};

type UserQueryResponse = { userSelf: User };

export interface UserContextType {
  user: User | null;
  hasRole: (requiredRoles: UserRole[]) => boolean;
  loading: boolean;
  reloading: boolean;
  error: Error | null;
  reload: () => Promise<void>;

  toggleProfileVisibility: () => Promise<void>;
  updatingProfileVisibility: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { ready, accessToken } = useAuth();
  const [reloading, setReloading] = useState(false);

  const { data, loading, error, refetch } = useQuery<UserQueryResponse>(
    USER_QUERY,
    { skip: !accessToken || !ready },
  );

  // Derive user directly from query data to avoid race condition
  const user = data?.userSelf ?? null;

  const [updateVisibility, { loading: updatingProfileVisibility }] =
    useMutation<
      UpdateProfileVisibilityResponse,
      UpdateProfileVisibilityVariables
    >(UPDATE_PROFILE_VISIBILITY);

  const reload = async (): Promise<void> => {
    setReloading(true);
    try {
      await refetch();
    } finally {
      setReloading(false);
    }
  };

  const toggleProfileVisibility = async (): Promise<void> => {
    if (!user) return;

    await updateVisibility({
      variables: {
        input: {
          userId: user.id,
          profilePublic: !user.profilePublic,
        },
      },

      optimisticResponse: {
        updateUserVisibility: {
          __typename: 'User',
          id: user.id,
          profilePublic: !user.profilePublic,
        },
      },

      update: (cache, { data }) => {
        if (!data?.updateUserVisibility) return;

        cache.modify({
          id: cache.identify({ __typename: 'User', id: user.id }),
          fields: {
            profilePublic: () => data.updateUserVisibility.profilePublic,
          },
        });
      },
    });
  };

  const hasRole = (requiredRoles: UserRole[]): boolean => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading: loading || !ready,
        error: error ?? null,
        reloading,
        reload,
        hasRole,
        toggleProfileVisibility,
        updatingProfileVisibility,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserContext };
