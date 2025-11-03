import { UserRepository } from '../../repositories/UserRepository';
import { CreateUserParams } from '../../entities/User';
import bcrypt from 'bcryptjs';

export class SignUpUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(params: CreateUserParams): Promise<{ success: boolean; error?: string }> {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(params.email)) {
      return { success: false, error: 'Invalid email format' };
    }

    // Validate password length
    if (params.password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(params.email);
    if (existingUser) {
      return { success: false, error: 'User with this email already exists' };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(params.password, 10);

    // Create user
    await this.userRepository.create({
      email: params.email,
      password: hashedPassword,
    });

    return { success: true };
  }
}

