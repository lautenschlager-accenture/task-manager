package com.taskmanager.dto;

import com.taskmanager.model.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

/**
 * DTO for creating and updating tasks.
 */
public class TaskRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 100, message = "Title must not exceed 100 characters")
    private String title;

    @Size(max = 500, message = "Description must not exceed 500 characters")
    private String description;

    @NotNull(message = "Status is required")
    private TaskStatus status;

    private LocalDate dueDate;

    public TaskRequest() {}

    public TaskRequest(String title, String description, TaskStatus status, LocalDate dueDate) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.dueDate = dueDate;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }

    public static TaskRequestBuilder builder() { return new TaskRequestBuilder(); }

    public static class TaskRequestBuilder {
        private String title;
        private String description;
        private TaskStatus status;
        private LocalDate dueDate;

        public TaskRequestBuilder title(String title) { this.title = title; return this; }
        public TaskRequestBuilder description(String description) { this.description = description; return this; }
        public TaskRequestBuilder status(TaskStatus status) { this.status = status; return this; }
        public TaskRequestBuilder dueDate(LocalDate dueDate) { this.dueDate = dueDate; return this; }

        public TaskRequest build() {
            return new TaskRequest(title, description, status, dueDate);
        }
    }
}
