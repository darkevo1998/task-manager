import { TaskRepository } from '../../repositories/TaskRepository';
import { TaskStatus } from '../../entities/Task';

export class GetTasksUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(userId: string, status?: TaskStatus): Promise<{ success: boolean; tasks: any[] }> {
    let tasks;
    
    if (status) {
      tasks = await this.taskRepository.findByUserIdAndStatus(userId, status);
    } else {
      tasks = await this.taskRepository.findByUserId(userId);
    }

    return { success: true, tasks };
  }
}

