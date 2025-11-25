package com.taskmanager.service;

import com.taskmanager.dto.TaskRequest;
import com.taskmanager.dto.TaskResponse;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.model.Task;
import com.taskmanager.repository.TaskRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service class containing business logic for task operations.
 */
@Service
@Transactional
public class TaskService {

    private static final Logger log = LoggerFactory.getLogger(TaskService.class);
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    /**
     * Retrieve all tasks.
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks() {
        log.debug("Fetching all tasks");
        return taskRepository.findAll().stream()
                .map(TaskResponse::fromEntity)
                .toList();
    }

    /**
     * Retrieve all tasks sorted by due date.
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasksSortedByDueDate() {
        log.debug("Fetching all tasks sorted by due date");
        return taskRepository.findAllByOrderByDueDateAsc().stream()
                .map(TaskResponse::fromEntity)
                .toList();
    }

    /**
     * Retrieve all tasks sorted by status.
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasksSortedByStatus() {
        log.debug("Fetching all tasks sorted by status");
        return taskRepository.findAllByOrderByStatusAsc().stream()
                .map(TaskResponse::fromEntity)
                .toList();
    }

    /**
     * Retrieve a task by its ID.
     */
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long id) {
        log.debug("Fetching task with id: {}", id);
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
        return TaskResponse.fromEntity(task);
    }

    /**
     * Create a new task.
     */
    public TaskResponse createTask(TaskRequest request) {
        log.debug("Creating new task: {}", request.getTitle());
        
        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus())
                .dueDate(request.getDueDate())
                .build();
        
        Task savedTask = taskRepository.save(task);
        log.info("Created task with id: {}", savedTask.getId());
        
        return TaskResponse.fromEntity(savedTask);
    }

    /**
     * Update an existing task.
     */
    public TaskResponse updateTask(Long id, TaskRequest request) {
        log.debug("Updating task with id: {}", id);
        
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
        
        existingTask.setTitle(request.getTitle());
        existingTask.setDescription(request.getDescription());
        existingTask.setStatus(request.getStatus());
        existingTask.setDueDate(request.getDueDate());
        
        Task updatedTask = taskRepository.save(existingTask);
        log.info("Updated task with id: {}", updatedTask.getId());
        
        return TaskResponse.fromEntity(updatedTask);
    }

    /**
     * Delete a task by its ID.
     */
    public void deleteTask(Long id) {
        log.debug("Deleting task with id: {}", id);
        
        if (!taskRepository.existsById(id)) {
            throw new ResourceNotFoundException("Task", id);
        }
        
        taskRepository.deleteById(id);
        log.info("Deleted task with id: {}", id);
    }
}
