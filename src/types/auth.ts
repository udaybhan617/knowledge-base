import type { BaseEntity, UserRole } from "./common";

export interface User extends BaseEntity {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface CurrentUser {
  id: string;
  role: UserRole;
}