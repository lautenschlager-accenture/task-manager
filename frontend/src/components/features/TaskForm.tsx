import React, { useState, useEffect } from 'react';
import type { Task, TaskRequest } from '../../types/task';
import { TaskStatus } from '../../types/task';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (task: TaskRequest) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  fieldErrors?: Record<string, string> | null;
}

const STATUS_OPTIONS = [
  { value: TaskStatus.TODO, label: 'To Do' },
  { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
  { value: TaskStatus.DONE, label: 'Done' },
];

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  isSubmitting = false,
  fieldErrors,
}) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState<string>(task?.status || TaskStatus.TODO);
  const [dueDate, setDueDate] = useState(task?.dueDate || '');
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
      setDueDate(task.dueDate || '');
    }
  }, [task]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length > 100) {
      newErrors.title = 'Title must not exceed 100 characters';
    }

    if (description.length > 500) {
      newErrors.description = 'Description must not exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;

    const taskRequest: TaskRequest = {
      title: title.trim(),
      description: description.trim() || null,
      status: status as TaskRequest['status'],
      dueDate: dueDate || null,
    };

    await onSubmit(taskRequest);
  };

  const getError = (field: string): string | undefined => {
    return errors[field] || fieldErrors?.[field];
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={getError('title')}
        placeholder="Enter task title"
        maxLength={100}
        disabled={isSubmitting}
      />

      <TextArea
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={getError('description')}
        placeholder="Enter task description (optional)"
        maxLength={500}
        rows={4}
        disabled={isSubmitting}
      />

      <Select
        label="Status *"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        options={STATUS_OPTIONS}
        error={getError('status')}
        disabled={isSubmitting}
      />

      <Input
        label="Due Date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        error={getError('dueDate')}
        disabled={isSubmitting}
      />

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};
