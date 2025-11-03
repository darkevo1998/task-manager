import { TaskRepository } from '../../repositories/TaskRepository';
import { UpdateTaskParams } from '../../entities/Task';

export class UpdateTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(params: UpdateTaskParams): Promise<{ success: boolean; task?: any; error?: string }> {
    // Check if task exists
    const existingTask = await this.taskRepository.findById(params.id);
    if (!existingTask) {
      return { success: false, error: 'Task not found' };
    }

    // Validate title if provided
    if (params.title !== undefined) {
      if (params.title.trim().length === 0) {
        return { success: false, error: 'Title cannot be empty' };
      }
      if (params.title.length > 200) {
        return { success: false, error: 'Title must be less than 200 characters' };
      }
    }

    // Validate description length if provided
    if (params.description !== undefined && params.description.length > 1000) {
      return { success: false, error: 'Description must be less than 1000 characters' };
    }

    // Update task
    const updatedTask = await this.taskRepository.update(params);

    return { success: true, task: updatedTask };
  }
}

