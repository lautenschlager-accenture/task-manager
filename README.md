# Task Manager Application

A full-stack Task Manager web application with CRUD operations built with React/TypeScript frontend and Spring Boot backend.

## Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** TailwindCSS
- **State Management:** React Hooks (useState, useEffect, useCallback)

### Backend
- **Framework:** Spring Boot 3.2.0 (Java 17+)
- **Build Tool:** Maven
- **Database:** H2 (in-memory)
- **Validation:** Bean Validation (Jakarta Validation)

## Features

- **Create Tasks:** Add new tasks with title, description, status, and due date
- **Read Tasks:** View all tasks in a responsive list
- **Update Tasks:** Edit task details or change status via dropdown
- **Delete Tasks:** Remove tasks with confirmation dialog
- **Sorting:** Sort tasks by status or due date
- **Validation:** Client-side and server-side validation
- **Error Handling:** User-friendly error messages
- **Overdue Indicators:** Visual warning for overdue tasks

## Project Structure

```
task-manager/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── ui/           # Reusable UI components (Button, Input, etc.)
│   │   │   └── features/     # Feature components (TaskList, TaskForm, etc.)
│   │   ├── hooks/            # Custom React hooks (useTasks)
│   │   ├── services/         # API client services
│   │   ├── types/            # TypeScript type definitions
│   │   └── App.tsx           # Main application component
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/taskmanager/
│   │   ├── controller/       # REST controllers
│   │   ├── service/          # Business logic
│   │   ├── repository/       # Data access layer
│   │   ├── model/            # Entity classes
│   │   ├── dto/              # Data transfer objects
│   │   ├── config/           # CORS configuration
│   │   └── exception/        # Custom exceptions & global handler
│   ├── src/main/resources/
│   │   └── application.yml   # Application configuration
│   ├── src/test/java/        # Integration tests
│   └── pom.xml
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Retrieve all tasks (optional: `?sortBy=status` or `?sortBy=dueDate`) |
| GET | `/api/tasks/{id}` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update an existing task |
| DELETE | `/api/tasks/{id}` | Delete a task |

## Data Model

### Task Entity
```typescript
Task {
  id: number           // Auto-generated
  title: string        // Required, max 100 characters
  description: string  // Optional, max 500 characters
  status: TaskStatus   // "TODO" | "IN_PROGRESS" | "DONE"
  dueDate: string      // Optional, ISO date format
}
```

## Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 18+ (recommended)
- Maven

### Running the Backend

```bash
cd backend
./mvnw spring-boot:run
```

The backend will start at `http://localhost:8080`

### Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173`

### Running Tests

**Backend Tests:**
```bash
cd backend
./mvnw test
```

## AI-Assisted Development

This project was developed with the assistance of an agentic AI tool (Windsurf Cascade). The AI was involved in:

1. **Architecture Design:** Structuring the project following best practices (layered architecture, separation of concerns)
2. **Code Generation:** Creating all backend and frontend code
3. **API Design:** Designing RESTful endpoints with proper HTTP semantics
4. **Type Safety:** Implementing TypeScript types matching backend DTOs
5. **Validation:** Adding both client-side and server-side validation
6. **Error Handling:** Implementing global exception handling and user-friendly error messages
7. **Testing:** Writing integration tests for CRUD operations
8. **Documentation:** Creating this README

### Reflections on AI-Assisted Development

**Pros:**
- Rapid scaffolding of boilerplate code
- Consistent code style and patterns
- Comprehensive error handling out of the box
- Good separation of concerns

**Cons:**
- May generate more verbose code than necessary
- Requires human review for edge cases
- TypeScript strict mode required adjustments

## Configuration

### Backend (application.yml)
- Server runs on port 8080
- H2 console available at `/h2-console`
- CORS enabled for frontend origins

### Frontend (vite.config.ts)
- Development server runs on port 5173
- Proxy configuration available if needed

## License

This project is for educational purposes as part of an AI development exercise.
