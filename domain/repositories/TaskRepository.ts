import { Task, CreateTaskParams, UpdateTaskParams, TaskId, TaskStatus } from '../entities/Task';

export interface TaskRepository {
  findById(id: TaskId): Promise<Task | null>;
  findByUserId(userId: string): Promise<Task[]>;
  findByUserIdAndStatus(userId: string, status: TaskStatus): Promise<Task[]>;
  create(params: CreateTaskParams): Promise<Task>;
  update(params: UpdateTaskParams): Promise<Task>;
  delete(id: TaskId): Promise<void>;
}

