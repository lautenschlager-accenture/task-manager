import { useState } from 'react';
import type { Task, TaskRequest } from './types/task';
import { useTasks } from './hooks/useTasks';
import { TaskList } from './components/features/TaskList';
import { TaskForm } from './components/features/TaskForm';
import { Modal } from './components/ui/Modal';
import { Button } from './components/ui/Button';

function App() {
  const {
    tasks,
    loading,
    error,
    sortBy,
    setSortBy,
    createTask,
    updateTask,
    deleteTask,
    fieldErrors,
    clearError,
  } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    clearError();
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    clearError();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    clearError();
  };

  const handleSubmitTask = async (taskRequest: TaskRequest) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        const result = await updateTask(editingTask.id, taskRequest);
        if (result) handleCloseModal();
      } else {
        const result = await createTask(taskRequest);
        if (result) handleCloseModal();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  const handleStatusChange = async (id: number, taskRequest: TaskRequest) => {
    await updateTask(id, taskRequest);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage your tasks efficiently
              </p>
            </div>
            <Button onClick={handleOpenCreateModal}>
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Task
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-red-400 mr-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-red-800">{error}</p>
              <button
                onClick={clearError}
                className="ml-auto text-red-400 hover:text-red-600"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Task List */}
        <TaskList
          tasks={tasks}
          loading={loading}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onEditTask={handleOpenEditModal}
          onDeleteTask={handleDeleteTask}
          onStatusChange={handleStatusChange}
        />
      </main>

      {/* Task Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleSubmitTask}
          onCancel={handleCloseModal}
          isSubmitting={isSubmitting}
          fieldErrors={fieldErrors}
        />
      </Modal>
    </div>
  );
}

export default App;
