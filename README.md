# Task Manager - Clean Architecture Implementation

A Next.js application for collaborative task management, built following Clean Architecture principles with proper separation of Domain, Data, and Presentation layers.

## 🏗️ Architecture Overview

This application follows **Clean Architecture** principles, ensuring:

- **Domain Layer Independence**: Business logic is completely independent of frameworks and UI
- **Dependency Inversion**: Inner layers define interfaces that outer layers implement
- **Testability**: Domain logic is easily testable without dependencies on external systems
- **Scalability**: Easy to extend with new features (projects, notifications, etc.)

### Architecture Layers

```
┌─────────────────────────────────────────────────────────┐
│                  Presentation Layer                      │
│  (UI Components, Pages, Hooks, Client Components)       │
└───────────────────┬─────────────────────────────────────┘
                    │ Uses
┌───────────────────▼─────────────────────────────────────┐
│                    Data Layer                           │
│  (Server Actions, Repository Implementations)          │
└───────────────────┬─────────────────────────────────────┘
                    │ Implements
┌───────────────────▼─────────────────────────────────────┐
│                   Domain Layer                          │
│  (Entities, Use Cases, Repository Interfaces)          │
└─────────────────────────────────────────────────────────┘
```

### Project Structure

```
task-manager/
├── domain/                          # Domain Layer (Business Logic)
│   ├── entities/                    # Domain entities
│   │   ├── User.ts                  # User entity
│   │   └── Task.ts                  # Task entity
│   ├── repositories/                # Repository interfaces (Dependency Inversion)
│   │   ├── UserRepository.ts
│   │   └── TaskRepository.ts
│   └── use-cases/                   # Business use cases
│       ├── auth/
│       │   ├── SignUpUseCase.ts
│       │   └── SignInUseCase.ts
│       └── tasks/
│           ├── CreateTaskUseCase.ts
│           ├── UpdateTaskUseCase.ts
│           ├── DeleteTaskUseCase.ts
│           └── GetTasksUseCase.ts
│
├── data/                            # Data Layer (Infrastructure)
│   ├── repositories/                # Repository implementations
│   │   ├── UserRepositoryImpl.ts
│   │   └── TaskRepositoryImpl.ts
│   └── server-actions/              # Next.js server actions
│       ├── auth-actions.ts
│       └── task-actions.ts
│
├── presentation/                    # Presentation Layer (UI)
│   ├── components/
│   │   ├── auth/
│   │   │   ├── SignInForm.tsx
│   │   │   ├── SignUpForm.tsx
│   │   │   └── SignOutButton.tsx
│   │   └── tasks/
│   │       ├── TaskList.tsx
│   │       ├── TaskItem.tsx
│   │       ├── CreateTaskForm.tsx
│   │       └── TaskFilter.tsx
│   └── hooks/
│       └── useAuth.ts
│
├── app/                             # Next.js App Router
│   ├── signin/
│   ├── signup/
│   └── tasks/
│
└── __tests__/                       # Unit Tests
    └── domain/
        └── use-cases/
```

## 🔑 Key Features

### Authentication
- User signup with email & password
- User login with JWT-based authentication
- Secure password hashing using bcryptjs
- Session management with HTTP-only cookies

### Task Management
- Create tasks with title, description, and status
- Edit existing tasks
- Delete tasks
- List all tasks for the current user
- Filter tasks by status (to do / in progress / done)

### Future Scalability
The architecture is designed to easily support:
- **Multiple Projects**: Add `Project` entity and repository
- **Notifications**: Add notification use cases and repository
- **Database**: Swap in-memory storage with database implementation
- **Real-time Updates**: Add WebSocket support without changing domain logic

## 🛠️ Technical Choices

### Why Clean Architecture?
- **Testability**: Domain logic can be tested in isolation
- **Maintainability**: Clear separation of concerns
- **Flexibility**: Easy to swap implementations (e.g., database, UI framework)
- **Scalability**: New features don't break existing code

### Technology Stack
- **Next.js 16**: App Router with Server Actions
- **TypeScript**: Type safety across all layers
- **Tailwind CSS**: Modern, responsive UI
- **JWT**: Secure authentication
- **bcryptjs**: Password hashing
- **Jest**: Unit testing framework

### Data Storage
Currently uses in-memory storage (Map-based) for simplicity. This can be easily replaced with:
- PostgreSQL/MySQL
- MongoDB
- Redis
- Any other database by implementing the repository interfaces

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ 
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   JWT_SECRET=your-secret-key-change-in-production
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building for Production

```bash
npm run build
npm start
```

## 🐳 Docker Deployment

### Using Docker Compose

1. **Build and run the application**
   ```bash
   docker-compose up --build
   ```

2. **Set environment variables** (optional)
   Create a `.env` file:
   ```env
   JWT_SECRET=your-secret-key-change-in-production
   ```

3. **Access the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Using Docker directly

```bash
# Build the image
docker build -t task-manager .

# Run the container
docker run -p 3000:3000 -e JWT_SECRET=your-secret-key task-manager
```

## 📝 Usage Guide

### Sign Up
1. Navigate to `/signup`
2. Enter your email and password (minimum 6 characters)
3. Click "Sign Up"
4. You'll be redirected to the sign-in page

### Sign In
1. Navigate to `/signin`
2. Enter your credentials
3. Click "Sign In"
4. You'll be redirected to the tasks page

### Managing Tasks
1. **Create a task**: Fill in the form on the left side
2. **Edit a task**: Click "Edit" on any task card
3. **Delete a task**: Click "Delete" on any task card
4. **Filter tasks**: Use the filter buttons at the top

## 🧪 Testing

The project includes comprehensive unit tests for all Domain use cases:

- **SignUpUseCase**: Tests email validation, password validation, and user creation
- **SignInUseCase**: Tests authentication logic
- **CreateTaskUseCase**: Tests task creation with validation
- **UpdateTaskUseCase**: Tests task updates with validation
- **DeleteTaskUseCase**: Tests task deletion
- **GetTasksUseCase**: Tests task retrieval and filtering

Test coverage focuses on the Domain layer, ensuring business logic is thoroughly tested.

## 📊 Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Pages      │  │  Components  │  │    Hooks     │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                 │                  │                │
│         └─────────────────┼──────────────────┘                │
│                           │                                    │
└───────────────────────────┼────────────────────────────────────┘
                            │ Calls
┌───────────────────────────▼────────────────────────────────────┐
│                      DATA LAYER                                │
│  ┌──────────────────┐        ┌──────────────────┐            │
│  │ Server Actions   │───────▶│  Repositories     │            │
│  │  (Next.js API)   │        │  (Implementations)│            │
│  └──────────────────┘        └────────┬──────────┘            │
│                                       │                        │
└───────────────────────────────────────┼────────────────────────┘
                                        │ Implements
┌───────────────────────────────────────▼────────────────────────┐
│                       DOMAIN LAYER                             │
│  ┌──────────────────┐        ┌──────────────────┐            │
│  │    Entities      │        │   Use Cases       │            │
│  │  (User, Task)    │        │  (Business Logic) │            │
│  └──────────────────┘        └────────┬──────────┘            │
│                                       │                        │
│  ┌───────────────────────────────────▼──────────┐            │
│  │        Repository Interfaces                  │            │
│  │  (Dependency Inversion Principle)             │            │
│  └───────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

## 🔐 Security Considerations

- Passwords are hashed using bcryptjs (10 rounds)
- JWT tokens stored in HTTP-only cookies
- Input validation at the Domain layer
- Authentication required for all task operations

## 🚧 Future Enhancements

The architecture supports easy addition of:

1. **Multiple Projects**
   - Add `Project` entity
   - Create project use cases
   - Extend task entity with project relationship

2. **Notifications**
   - Add `Notification` entity
   - Create notification use cases
   - Implement notification repository

3. **Database Integration**
   - Implement repository interfaces with database
   - Add database migrations
   - Configure connection pooling

4. **Real-time Updates**
   - Add WebSocket support
   - Implement event-driven architecture
   - Add server-sent events

## 📄 License

This project is a technical test implementation.

## 👤 Author

Task Manager - Clean Architecture Implementation

---

**Note**: This is a demonstration project showing Clean Architecture principles. For production use, consider:
- Replacing in-memory storage with a proper database
- Adding rate limiting
- Implementing proper error logging
- Adding monitoring and analytics
- Setting up CI/CD pipelines
- Adding integration tests
