import { User, CreateUserParams, UserId } from '../entities/User';

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: UserId): Promise<User | null>;
  create(params: CreateUserParams): Promise<User>;
}

