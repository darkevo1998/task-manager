import { GetTasksUseCase } from '../../../../domain/use-cases/tasks/GetTasksUseCase';
import { TaskRepository } from '../../../../domain/repositories/TaskRepository';
import { Task } from '../../../../domain/entities/Task';

describe('GetTasksUseCase', () => {
  let mockTaskRepository: jest.Mocked<TaskRepository>;
  let getTasksUseCase: GetTasksUseCase;

  beforeEach(() => {
    mockTaskRepository = {
      findById: jest.fn(),
      findByUserId: jest.fn(),
      findByUserIdAndStatus: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };
    getTasksUseCase = new GetTasksUseCase(mockTaskRepository);
  });

  describe('execute', () => {
    it('should return all tasks for a user when no status filter is provided', async () => {
      // Arrange
      const userId = 'user_1';
      const tasks: Task[] = [
        {
          id: 'task_1',
          title: 'Task 1',
          description: 'Description 1',
          status: 'to do',
          userId,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'task_2',
          title: 'Task 2',
          description: 'Description 2',
          status: 'in progress',
          userId,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      mockTaskRepository.findByUserId.mockResolvedValue(tasks);

      // Act
      const result = await getTasksUseCase.execute(userId);

      // Assert
      expect(result.success).toBe(true);
      expect(result.tasks).toEqual(tasks);
      expect(mockTaskRepository.findByUserId).toHaveBeenCalledWith(userId);
      expect(mockTaskRepository.findByUserIdAndStatus).not.toHaveBeenCalled();
    });

    it('should return filtered tasks when status is provided', async () => {
      // Arrange
      const userId = 'user_1';
      const status = 'to do' as const;
      const tasks: Task[] = [
        {
          id: 'task_1',
          title: 'Task 1',
          description: 'Description 1',
          status: 'to do',
          userId,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      mockTaskRepository.findByUserIdAndStatus.mockResolvedValue(tasks);

      // Act
      const result = await getTasksUseCase.execute(userId, status);

      // Assert
      expect(result.success).toBe(true);
      expect(result.tasks).toEqual(tasks);
      expect(mockTaskRepository.findByUserIdAndStatus).toHaveBeenCalledWith(userId, status);
      expect(mockTaskRepository.findByUserId).not.toHaveBeenCalled();
    });
  });
});

