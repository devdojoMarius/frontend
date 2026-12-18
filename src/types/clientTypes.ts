export enum UserRole {
  GUEST = 'GUEST',
  USER = 'USER',
  STUDENT = 'STUDENT',
  PROFESSOR = 'PROFESSOR',
  ADMIN = 'ADMIN',
}

export const UserRoles = Object.values(UserRole) as UserRole[];

export type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  lastLogin: number;
  profilePublic: boolean;
};
