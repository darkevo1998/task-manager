import { UpdateTaskUseCase } from '../../../../domain/use-cases/tasks/UpdateTaskUseCase';
import { TaskRepository } from '../../../../domain/repositories/TaskRepository';
import { Task } from '../../../../domain/entities/Task';

describe('UpdateTaskUseCase', () => {
  let mockTaskRepository: jest.Mocked<TaskRepository>;
  let updateTaskUseCase: UpdateTaskUseCase;

  beforeEach(() => {
    mockTaskRepository = {
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findByUserIdAndStatus: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    updateTaskUseCase = new UpdateTaskUseCase(mockTaskRepository);
  });

  describe('execute', () => {
    it('should successfully update a task', async () => {
      // Arrange
      const existingTask: Task = {
        id: 'task_1',
        title: 'Original Title',
        description: 'Original Description',
        status: 'to do',
        userId: 'user_1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const updateParams = {
        id: 'task_1',
        title: 'Updated Title',
        status: 'in progress' as const,
      };
      const updatedTask: Task = {
        ...existingTask,
        ...updateParams,
        updatedAt: new Date(),
      };
      mockTaskRepository.findById.mockResolvedValue(existingTask);
      mockTaskRepository.update.mockResolvedValue(updatedTask);

      // Act
      const result = await updateTaskUseCase.execute(updateParams);

      // Assert
      expect(result.success).toBe(true);
      expect(result.task).toEqual(updatedTask);
      expect(mockTaskRepository.findById).toHaveBeenCalledWith(updateParams.id);
      expect(mockTaskRepository.update).toHaveBeenCalledWith(updateParams);
    });

    it('should return error if task does not exist', async () => {
      // Arrange
      const updateParams = {
        id: 'task_1',
        title: 'Updated Title',
      };
      mockTaskRepository.findById.mockResolvedValue(null);

      // Act
      const result = await updateTaskUseCase.execute(updateParams);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
      expect(mockTaskRepository.update).not.toHaveBeenCalled();
    });

    it('should return error if title is empty', async () => {
      // Arrange
      const existingTask: Task = {
        id: 'task_1',
        title: 'Original Title',
        description: 'Original Description',
        status: 'to do',
        userId: 'user_1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const updateParams = {
        id: 'task_1',
        title: '',
      };
      mockTaskRepository.findById.mockResolvedValue(existingTask);

      // Act
      const result = await updateTaskUseCase.execute(updateParams);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Title cannot be empty');
      expect(mockTaskRepository.update).not.toHaveBeenCalled();
    });

    it('should return error if title is too long', async () => {
      // Arrange
      const existingTask: Task = {
        id: 'task_1',
        title: 'Original Title',
        description: 'Original Description',
        status: 'to do',
        userId: 'user_1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const updateParams = {
        id: 'task_1',
        title: 'a'.repeat(201),
      };
      mockTaskRepository.findById.mockResolvedValue(existingTask);

      // Act
      const result = await updateTaskUseCase.execute(updateParams);

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Title must be less than 200 characters');
      expect(mockTaskRepository.update).not.toHaveBeenCalled();
    });
  });
});

