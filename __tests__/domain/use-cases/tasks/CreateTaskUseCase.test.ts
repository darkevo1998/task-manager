import { CreateTaskUseCase } from '../../../../domain/use-cases/tasks/CreateTaskUseCase';
import { TaskRepository } from '../../../../domain/repositories/TaskRepository';
import { Task } from '../../../../domain/entities/Task';

describe('CreateTaskUseCase', () => {
  let mockTaskRepository: jest.Mocked<TaskRepository>;
  let createTaskUseCase: CreateTaskUseCase;

  beforeEach(() => {
    mockTaskRepository = {
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findByUserIdAndStatus: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    createTaskUseCase = new CreateTaskUseCase(mockTaskRepository);
  });

  describe('execute', () => {
    it('should successfully create a task with valid data', async () => {
      // Arrange
      const params = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'to do' as const,
        userId: 'user_1',
      };
      const createdTask: Task = {
        id: 'task_1',
        ...params,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockTaskRepository.create.mockResolvedValue(createdTask);

      // Act
      const result = await createTaskUseCase.execute(params);

      // Assert
      expect(result.success).toBe(true);
      expect(result.task).toEqual(createdTask);
      expect(result.error).toBeUndefined();
      expect(mockTaskRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          title: params.title,
          description: params.description,
          status: params.status,
          userId: params.userId,
        })
      );
    });

    it('should use default status "to do" if not provided', async () => {
      // Arrange
      const params = {
        title: 'Test Task',
        description: 'Test Description',
        userId: 'user_1',
      };
      const createdTask: Task = {
        id: 'task_1',
        title: params.title,
        description: params.description,
        status: 'to do',
        userId: params.userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockTaskRepository.create.mockResolvedValue(createdTask);

      // Act
      const result = await createTaskUseCase.execute(params);

      // Assert
      expect(result.success).toBe(true);
      expect(mockTaskRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'to do',
        })
      );
    });

    it('should return error if title is empty', async () => {
      // Arrange
      const params = {
        title: '',
        description: 'Test Description',
        userId: 'user_1',
      };

      // Act
      const result = await createTaskUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Title is required');
      expect(mockTaskRepository.create).not.toHaveBeenCalled();
    });

    it('should return error if title is too long', async () => {
      // Arrange
      const params = {
        title: 'a'.repeat(201),
        description: 'Test Description',
        userId: 'user_1',
      };

      // Act
      const result = await createTaskUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Title must be less than 200 characters');
      expect(mockTaskRepository.create).not.toHaveBeenCalled();
    });

    it('should return error if description is too long', async () => {
      // Arrange
      const params = {
        title: 'Test Task',
        description: 'a'.repeat(1001),
        userId: 'user_1',
      };

      // Act
      const result = await createTaskUseCase.execute(params);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Description must be less than 1000 characters');
      expect(mockTaskRepository.create).not.toHaveBeenCalled();
    });
  });
});

