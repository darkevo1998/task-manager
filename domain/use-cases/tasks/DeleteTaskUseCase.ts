import { TaskRepository } from '../../repositories/TaskRepository';
import { TaskId } from '../../entities/Task';

export class DeleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(taskId: TaskId): Promise<{ success: boolean; error?: string }> {
    // Check if task exists
    const existingTask = await this.taskRepository.findById(taskId);
    if (!existingTask) {
      return { success: false, error: 'Task not found' };
    }

    // Delete task
    await this.taskRepository.delete(taskId);

    return { success: true };
  }
}

