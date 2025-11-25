/**
 * Task status values matching backend TaskStatus
 */
export const TaskStatus = {
  TODO: 'TODO',
  IN_PROGRESS: 'IN_PROGRESS',
  DONE: 'DONE',
} as const;

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];

/**
 * Task interface representing a task from the API
 */
export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: string | null;
}

/**
 * Request payload for creating/updating a task
 */
export interface TaskRequest {
  title: string;
  description?: string | null;
  status: TaskStatus;
  dueDate?: string | null;
}

/**
 * Sort options for tasks
 */
export type SortOption = 'none' | 'status' | 'dueDate';

/**
 * API error response structure
 */
export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string>;
}

/**
 * Status display configuration
 */
export const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string }> = {
  [TaskStatus.TODO]: { label: 'To Do', color: 'bg-gray-100 text-gray-800' },
  [TaskStatus.IN_PROGRESS]: { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
  [TaskStatus.DONE]: { label: 'Done', color: 'bg-green-100 text-green-800' },
};
