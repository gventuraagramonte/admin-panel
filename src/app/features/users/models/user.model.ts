export type UserRole = 'admin' | 'manager' | 'user';

export interface User {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
}
