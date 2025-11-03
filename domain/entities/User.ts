export type UserId = string;

export interface User {
  id: UserId;
  email: string;
  password: string; // hashed password
  createdAt: Date;
}

export interface CreateUserParams {
  email: string;
  password: string;
}

