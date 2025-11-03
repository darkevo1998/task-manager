import { SignInUseCase } from '../../../../domain/use-cases/auth/SignInUseCase';
import { UserRepository } from '../../../../domain/repositories/UserRepository';
import { User } from '../../../../domain/entities/User';
import bcrypt from 'bcryptjs';

describe('SignInUseCase', () => {
  let mockUserRepository: jest.Mocked<UserRepository>;
  let signInUseCase: SignInUseCase;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };
    signInUseCase = new SignInUseCase(mockUserRepository);
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true as never);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('execute', () => {
    it('should successfully sign in with valid credentials', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: 'password123' };
      const user: User = {
        id: 'user_1',
        email: params.email,
        password: 'hashed_password',
        createdAt: new Date(),
      };
      mockUserRepository.findByEmail.mockResolvedValue(user);

      // Act
      const result = await signInUseCase.execute(params);

      // Assert
      expect(result.success).toBe(true);
      expect(result.user).toEqual({ id: user.id, email: user.email });
      expect(result.error).toBeUndefined();
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(params.email);
      expect(bcrypt.compare).toHaveBeenCalledWith(params.password, user.password);
    });

    it('should return error if user does not exist', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: 'password123' };
      mockUserRepository.findByEmail.mockResolvedValue(null);

      // Act
      const result = await signInUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email or password');
      expect(result.user).toBeUndefined();
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(params.email);
    });

    it('should return error if password is incorrect', async () => {
      // Arrange
      const params = { email: 'test@example.com', password: 'wrong_password' };
      const user: User = {
        id: 'user_1',
        email: params.email,
        password: 'hashed_password',
        createdAt: new Date(),
      };
      mockUserRepository.findByEmail.mockResolvedValue(user);
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(false as never);

      // Act
      const result = await signInUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid email or password');
      expect(result.user).toBeUndefined();
      expect(bcrypt.compare).toHaveBeenCalledWith(params.password, user.password);
    });
  });
});

