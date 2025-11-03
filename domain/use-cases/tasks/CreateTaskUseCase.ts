import { TaskRepository } from '../../repositories/TaskRepository';
import { CreateTaskParams } from '../../entities/Task';

export class CreateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(params: CreateTaskParams): Promise<{ success: boolean; task?: any; error?: string }> {
    // Validate title
    if (!params.title || params.title.trim().length === 0) {
      return { success: false, error: 'Title is required' };
    }

    if (params.title.length > 200) {
      return { success: false, error: 'Title must be less than 200 characters' };
    }

    // Validate description length
    if (params.description && params.description.length > 1000) {
      return { success: false, error: 'Description must be less than 1000 characters' };
    }

    // Create task with default status if not provided
    const task = await this.taskRepository.create({
      ...params,
      status: params.status || 'to do',
    });

    return { success: true, task };
  }
}

