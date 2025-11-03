import { DeleteTaskUseCase } from '../../../../domain/use-cases/tasks/DeleteTaskUseCase';
import { TaskRepository } from '../../../../domain/repositories/TaskRepository';
import { Task } from '../../../../domain/entities/Task';

describe('DeleteTaskUseCase', () => {
  let mockTaskRepository: jest.Mocked<TaskRepository>;
  let deleteTaskUseCase: DeleteTaskUseCase;

  beforeEach(() => {
    mockTaskRepository = {
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findByUserIdAndStatus: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    deleteTaskUseCase = new DeleteTaskUseCase(mockTaskRepository);
  });

  describe('execute', () => {
    it('should successfully delete a task', async () => {
      // Arrange
      const task: Task = {
        id: 'task_1',
        title: 'Test Task',
        description: 'Test Description',
        status: 'to do',
        userId: 'user_1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockTaskRepository.findById.mockResolvedValue(task);
      mockTaskRepository.delete.mockResolvedValue(undefined);

      // Act
      const result = await deleteTaskUseCase.execute('task_1');

      // Assert
      expect(result.success).toBe(true);
      expect(result.error).toBeUndefined();
      expect(mockTaskRepository.findById).toHaveBeenCalledWith('task_1');
      expect(mockTaskRepository.delete).toHaveBeenCalledWith('task_1');
    });

    it('should return error if task does not exist', async () => {
      // Arrange
      mockTaskRepository.findById.mockResolvedValue(null);

      // Act
      const result = await deleteTaskUseCase.execute('task_1');

      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Task not found');
      expect(mockTaskRepository.delete).not.toHaveBeenCalled();
    });
  });
});

