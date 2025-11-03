export type TaskId = string;
export type TaskStatus = 'to do' | 'in progress' | 'done';

export interface Task {
  id: TaskId;
  title: string;
  description: string;
  status: TaskStatus;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskParams {
  title: string;
  description: string;
  status?: TaskStatus;
  userId: string;
}

export interface UpdateTaskParams {
  id: TaskId;
  title?: string;
  description?: string;
  status?: TaskStatus;
}

