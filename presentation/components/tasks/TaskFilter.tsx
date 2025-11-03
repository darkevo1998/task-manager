'use client';

import { TaskStatus } from '../../../domain/entities/Task';

interface TaskFilterProps {
  currentStatus?: TaskStatus;
  onFilterChange: (status: TaskStatus | undefined) => void;
}

export function TaskFilter({ currentStatus, onFilterChange }: TaskFilterProps) {
  const handleFilterChange = (status: TaskStatus | undefined) => {
    onFilterChange(status);
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <button
        onClick={() => handleFilterChange(undefined)}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          !currentStatus
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
      >
        All Tasks
      </button>
      <button
        onClick={() => handleFilterChange('to do')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          currentStatus === 'to do'
            ? 'bg-gray-600 text-white'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
      >
        To Do
      </button>
      <button
        onClick={() => handleFilterChange('in progress')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          currentStatus === 'in progress'
            ? 'bg-yellow-600 text-white'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
      >
        In Progress
      </button>
      <button
        onClick={() => handleFilterChange('done')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          currentStatus === 'done'
            ? 'bg-green-600 text-white'
            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
        }`}
      >
        Done
      </button>
    </div>
  );
}

