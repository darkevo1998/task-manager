import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { Task, CreateTaskParams, UpdateTaskParams, TaskId, TaskStatus } from '../../domain/entities/Task';

// In-memory store (in production, this would be a database)
const tasks: Map<TaskId, Task> = new Map();

export class TaskRepositoryImpl implements TaskRepository {
  async findById(id: TaskId): Promise<Task | null> {
    return tasks.get(id) || null;
  }

  async findByUserId(userId: string): Promise<Task[]> {
    return Array.from(tasks.values()).filter(task => task.userId === userId);
  }

  async findByUserIdAndStatus(userId: string, status: TaskStatus): Promise<Task[]> {
    return Array.from(tasks.values())
      .filter(task => task.userId === userId && task.status === status);
  }

  async create(params: CreateTaskParams): Promise<Task> {
    const now = new Date();
    const task: Task = {
      id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: params.title,
      description: params.description || '',
      status: params.status || 'to do',
      userId: params.userId,
      createdAt: now,
      updatedAt: now,
    };
    tasks.set(task.id, task);
    return task;
  }

  async update(params: UpdateTaskParams): Promise<Task> {
    const existingTask = tasks.get(params.id);
    if (!existingTask) {
      throw new Error('Task not found');
    }

    const updatedTask: Task = {
      ...existingTask,
      title: params.title !== undefined ? params.title : existingTask.title,
      description: params.description !== undefined ? params.description : existingTask.description,
      status: params.status !== undefined ? params.status : existingTask.status,
      updatedAt: new Date(),
    };

    tasks.set(params.id, updatedTask);
    return updatedTask;
  }

  async delete(id: TaskId): Promise<void> {
    tasks.delete(id);
  }
}

