'use server';

import { CreateTaskUseCase } from '../../domain/use-cases/tasks/CreateTaskUseCase';
import { UpdateTaskUseCase } from '../../domain/use-cases/tasks/UpdateTaskUseCase';
import { DeleteTaskUseCase } from '../../domain/use-cases/tasks/DeleteTaskUseCase';
import { GetTasksUseCase } from '../../domain/use-cases/tasks/GetTasksUseCase';
import { TaskRepositoryImpl } from '../repositories/TaskRepositoryImpl';
import { TaskStatus } from '../../domain/entities/Task';
import { getCurrentUserAction } from './auth-actions';

// Singleton instance
const taskRepository = new TaskRepositoryImpl();
const createTaskUseCase = new CreateTaskUseCase(taskRepository);
const updateTaskUseCase = new UpdateTaskUseCase(taskRepository);
const deleteTaskUseCase = new DeleteTaskUseCase(taskRepository);
const getTasksUseCase = new GetTasksUseCase(taskRepository);

export async function createTaskAction(title: string, description: string, status?: TaskStatus) {
  const userResult = await getCurrentUserAction();
  
  if (!userResult.success || !userResult.user) {
    return { success: false, error: 'Unauthorized' };
  }

  const result = await createTaskUseCase.execute({
    title,
    description,
    status,
    userId: userResult.user.id,
  });

  return result;
}

export async function updateTaskAction(
  id: string,
  title?: string,
  description?: string,
  status?: TaskStatus
) {
  const userResult = await getCurrentUserAction();
  
  if (!userResult.success || !userResult.user) {
    return { success: false, error: 'Unauthorized' };
  }

  const result = await updateTaskUseCase.execute({
    id,
    title,
    description,
    status,
  });

  return result;
}

export async function deleteTaskAction(id: string) {
  const userResult = await getCurrentUserAction();
  
  if (!userResult.success || !userResult.user) {
    return { success: false, error: 'Unauthorized' };
  }

  const result = await deleteTaskUseCase.execute(id);
  return result;
}

export async function getTasksAction(status?: TaskStatus) {
  const userResult = await getCurrentUserAction();
  
  if (!userResult.success || !userResult.user) {
    return { success: false, tasks: [] };
  }

  const result = await getTasksUseCase.execute(userResult.user.id, status);
  return result;
}

