import type { Task, TaskRequest, ApiError, SortOption } from '../types/task';

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Custom error class for API errors
 */
export class ApiException extends Error {
  public status: number;
  public fieldErrors?: Record<string, string>;
  
  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = 'ApiException';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

/**
 * Handle API response and throw on error
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData: ApiError = await response.json().catch(() => ({
      timestamp: new Date().toISOString(),
      status: response.status,
      error: response.statusText,
      message: 'An error occurred',
      path: '',
    }));
    
    throw new ApiException(
      errorData.message || 'An error occurred',
      response.status,
      errorData.fieldErrors
    );
  }
  
  // Handle 204 No Content
  if (response.status === 204) {
    return undefined as T;
  }
  
  return response.json();
}

/**
 * Task API service
 */
export const taskApi = {
  /**
   * Get all tasks with optional sorting
   */
  async getAllTasks(sortBy?: SortOption): Promise<Task[]> {
    const url = new URL(`${API_BASE_URL}/tasks`);
    if (sortBy && sortBy !== 'none') {
      url.searchParams.append('sortBy', sortBy);
    }
    
    const response = await fetch(url.toString());
    return handleResponse<Task[]>(response);
  },

  /**
   * Get a task by ID
   */
  async getTaskById(id: number): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`);
    return handleResponse<Task>(response);
  },

  /**
   * Create a new task
   */
  async createTask(task: TaskRequest): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(task),
    });
    return handleResponse<Task>(response);
  },

  /**
   * Update an existing task
   */
  async updateTask(id: number, task: TaskRequest): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(task),
    });
    return handleResponse<Task>(response);
  },

  /**
   * Delete a task
   */
  async deleteTask(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<void>(response);
  },
};
