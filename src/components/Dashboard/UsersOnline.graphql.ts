import { gql } from '@apollo/client';

export const USERS_ACTIVE_COUNT = gql`
  query UsersActiveCount {
    usersActiveCount
  }
`;

export interface UsersActiveCountQuery {
  usersActiveCount: number;
}
