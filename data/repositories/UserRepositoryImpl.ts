import { UserRepository } from '../../domain/repositories/UserRepository';
import { User, CreateUserParams, UserId } from '../../domain/entities/User';

// In-memory store (in production, this would be a database)
const users: Map<UserId, User> = new Map();

export class UserRepositoryImpl implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    for (const user of users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findById(id: UserId): Promise<User | null> {
    return users.get(id) || null;
  }

  async create(params: CreateUserParams): Promise<User> {
    const user: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      email: params.email,
      password: params.password,
      createdAt: new Date(),
    };
    users.set(user.id, user);
    return user;
  }
}

