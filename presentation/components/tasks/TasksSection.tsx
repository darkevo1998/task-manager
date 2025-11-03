'use client';

import { useState, useEffect } from 'react';
import { Task } from '../../../domain/entities/Task';
import { TaskStatus } from '../../../domain/entities/Task';
import { TaskFilter } from './TaskFilter';
import { TaskList } from './TaskList';

interface TasksSectionProps {
  tasks: Task[];
}

export function TasksSection({ tasks }: TasksSectionProps) {
  const [filterStatus, setFilterStatus] = useState<TaskStatus | undefined>(undefined);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(tasks);

  useEffect(() => {
    if (filterStatus) {
      setFilteredTasks(tasks.filter(task => task.status === filterStatus));
    } else {
      setFilteredTasks(tasks);
    }
  }, [tasks, filterStatus]);

  return (
    <div className="lg:col-span-2">
      <div className="mb-6">
        <TaskFilter 
          currentStatus={filterStatus}
          onFilterChange={setFilterStatus}
        />
      </div>
      <TaskList tasks={filteredTasks} />
    </div>
  );
}

