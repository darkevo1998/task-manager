import { SignUpUseCase } from '../../../../domain/use-cases/auth/SignUpUseCase';
import { UserRepository } from '../../../../domain/repositories/UserRepository';
import { User } from '../../../../domain/entities/User';
import bcrypt from 'bcryptjs';

describe('SignUpUseCase', () => {
  let mockUserRepository: jest.Mocked<UserRepository>;
  let signUpUseCase: SignUpUseCase;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };
    signUpUseCase = new SignUpUseCase(mockUserRepository);
  });

  describe('execute', () => {
    it('should successfully create a new user with valid credentials', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: 'password123' };
      mockUserRepository.findByEmail.mockResolvedValue(null);
      mockUserRepository.create.mockResolvedValue({
        id: 'user_1',
        email: params.email,
        password: 'hashed_password',
        createdAt: new Date(),
      });

      // Act
      const result = await signUpUseCase.execute(params);

      // Assert
      expect(result.success).toBe(true);
      expect(result.error).toBeUndefined();
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(params.email);
      expect(mockUserRepository.create).toHaveBeenCalled();
      expect(mockUserRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          email: params.email,
          password: expect.any(String),
        })
      );
    });

    it('should return error for invalid email format', async () => {
      // Arrange
      const params = { email: 'invalid-email', password: 'password123' };

      // Act
      const result = await signUpUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email format');
      expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });

    it('should return error for password shorter than 6 characters', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: '12345' };

      // Act
      const result = await signUpUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Password must be at least 6 characters');
      expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });

    it('should return error if user already exists', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: 'password123' };
      const existingUser: User = {
        id: 'user_1',
        email: params.email,
        password: 'hashed_password',
        createdAt: new Date(),
      };
      mockUserRepository.findByEmail.mockResolvedValue(existingUser);

      // Act
      const result = await signUpUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('User with this email already exists');
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(params.email);
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });
  });
});

