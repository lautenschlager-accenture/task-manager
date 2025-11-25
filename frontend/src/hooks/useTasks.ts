import { useState, useEffect, useCallback } from 'react';
import type { Task, TaskRequest, SortOption } from '../types/task';
import { taskApi, ApiException } from '../services/api';

interface UseTasksReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  createTask: (task: TaskRequest) => Promise<Task | null>;
  updateTask: (id: number, task: TaskRequest) => Promise<Task | null>;
  deleteTask: (id: number) => Promise<boolean>;
  refreshTasks: () => Promise<void>;
  fieldErrors: Record<string, string> | null;
  clearError: () => void;
}

/**
 * Custom hook for managing tasks state and operations
 */
export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string> | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('none');

  const clearError = useCallback(() => {
    setError(null);
    setFieldErrors(null);
  }, []);

  const handleError = useCallback((err: unknown) => {
    if (err instanceof ApiException) {
      setError(err.message);
      setFieldErrors(err.fieldErrors || null);
    } else if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('An unexpected error occurred');
    }
  }, []);

  const refreshTasks = useCallback(async () => {
    setLoading(true);
    clearError();
    try {
      const data = await taskApi.getAllTasks(sortBy);
      setTasks(data);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  }, [sortBy, clearError, handleError]);

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  const createTask = useCallback(async (task: TaskRequest): Promise<Task | null> => {
    clearError();
    try {
      const newTask = await taskApi.createTask(task);
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (err) {
      handleError(err);
      return null;
    }
  }, [clearError, handleError]);

  const updateTask = useCallback(async (id: number, task: TaskRequest): Promise<Task | null> => {
    clearError();
    try {
      const updatedTask = await taskApi.updateTask(id, task);
      setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
      return updatedTask;
    } catch (err) {
      handleError(err);
      return null;
    }
  }, [clearError, handleError]);

  const deleteTask = useCallback(async (id: number): Promise<boolean> => {
    clearError();
    try {
      await taskApi.deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      return true;
    } catch (err) {
      handleError(err);
      return false;
    }
  }, [clearError, handleError]);

  return {
    tasks,
    loading,
    error,
    sortBy,
    setSortBy,
    createTask,
    updateTask,
    deleteTask,
    refreshTasks,
    fieldErrors,
    clearError,
  };
}
