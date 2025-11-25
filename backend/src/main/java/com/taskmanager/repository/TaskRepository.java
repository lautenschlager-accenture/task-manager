package com.taskmanager.repository;

import com.taskmanager.model.Task;
import com.taskmanager.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for Task entity operations.
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Find all tasks by status.
     */
    List<Task> findByStatus(TaskStatus status);

    /**
     * Find all tasks ordered by due date.
     */
    List<Task> findAllByOrderByDueDateAsc();

    /**
     * Find all tasks ordered by status.
     */
    List<Task> findAllByOrderByStatusAsc();
}
