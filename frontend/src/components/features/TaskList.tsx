import React from 'react';
import type { Task, TaskRequest, SortOption } from '../../types/task';
import { TaskItem } from './TaskItem';
import { Select } from '../ui/Select';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
  onStatusChange: (id: number, task: TaskRequest) => void;
}

const SORT_OPTIONS = [
  { value: 'none', label: 'Default order' },
  { value: 'status', label: 'Sort by Status' },
  { value: 'dueDate', label: 'Sort by Due Date' },
];

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  loading,
  sortBy,
  onSortChange,
  onEditTask,
  onDeleteTask,
  onStatusChange,
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading tasks...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Sort Controls */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''} found
        </p>
        <div className="w-48">
          <Select
            options={SORT_OPTIONS}
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          />
        </div>
      </div>

      {/* Task List */}
      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No tasks yet</h3>
          <p className="mt-1 text-gray-500">Get started by creating a new task.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
};
