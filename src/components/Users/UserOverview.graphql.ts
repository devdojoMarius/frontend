import { gql } from '@apollo/client';
import { UserRole } from '../../types';

const GET_USERS = gql`
  query Users {
    users {
      id
      email
      name
      role
      active
    }
  }
`;

const GET_USER = gql`
  query User($userId: ID!) {
    user(input: { userId: $userId }) {
      id
      email
      name
      role
      active
    }
  }
`;

export const UPDATE_USER_ROLE = gql`
  mutation UpdateUserRole($id: ID!, $role: UserRole!) {
    updateUserRole(input: { userId: $id, role: $role }) {
      id
      name
      role
    }
  }
`;

export { GET_USERS, GET_USER };

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
}

export interface GetUser {
  user: User;
}

export interface UserData {
  users: User[];
}

export interface UserRoleVariables {
  id: string;
  role: UserRole;
}
