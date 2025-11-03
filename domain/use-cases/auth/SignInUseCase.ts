import { UserRepository } from '../../repositories/UserRepository';
import bcrypt from 'bcryptjs';

export interface SignInParams {
  email: string;
  password: string;
}

export class SignInUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(params: SignInParams): Promise<{ success: boolean; user?: { id: string; email: string }; error?: string }> {
    // Find user by email
    const user = await this.userRepository.findByEmail(params.email);
    if (!user) {
      return { success: false, error: 'Invalid email or password' };
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(params.password, user.password);
    if (!isPasswordValid) {
      return { success: false, error: 'Invalid email or password' };
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}

