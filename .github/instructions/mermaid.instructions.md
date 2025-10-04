---
applyTo: "**"
---

# Mermaid Diagram Instructions

## When to Create Diagrams

Create Mermaid diagrams automatically when:

1. **Task Completion** - After completing complex features or workflows
2. **Architecture Documentation** - When implementing new systems or integrations
3. **Workflow Explanation** - When explaining multi-step processes
4. **API Integration** - When connecting to external services
5. **User Flows** - When implementing authentication, checkout, or multi-step forms
6. **AI Agent Tasks** - When documenting AI agent decision flows and actions

## Diagram Types to Use

### 1. Sequence Diagrams

**Use for:** API calls, authentication flows, user interactions, agent task execution

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Backend
    participant Database

    User->>Frontend: Action
    Frontend->>Backend: API Request
    Backend->>Database: Query
    Database-->>Backend: Result
    Backend-->>Frontend: Response
    Frontend-->>User: Update UI
```

### 2. Flowcharts

**Use for:** Decision trees, business logic, conditional flows

```mermaid
flowchart TD
    Start([Start]) --> Input[Get User Input]
    Input --> Validate{Valid?}
    Validate -->|Yes| Process[Process Data]
    Validate -->|No| Error[Show Error]
    Process --> Save[Save to DB]
    Save --> Success([Success])
    Error --> Input
```

### 3. State Diagrams

**Use for:** Application states, user states, workflow stages

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Processing: Start Task
    Processing --> Success: Complete
    Processing --> Failed: Error
    Success --> [*]
    Failed --> Retry
    Retry --> Processing
```

### 4. Entity Relationship Diagrams

**Use for:** Database schemas, data models

```mermaid
erDiagram
    USER ||--o{ SESSION : has
    USER ||--o{ POST : creates
    USER {
        string id PK
        string email
        string name
        boolean isActive
    }
    SESSION {
        string id PK
        string userId FK
        datetime expiresAt
    }
```

## Best Practices for Sequence Diagrams

### Structure

1. **Actors** - Use `actor` for human users
2. **Participants** - Use `participant` for systems/services
3. **Order** - List participants from left to right in order of interaction
4. **Arrows** - Use solid arrows (`->`) for requests, dashed (`-->`) for responses

### Naming Conventions

- Use clear, concise names
- Capitalize system names (Frontend, Backend, Database)
- Use verbs for actions (Submit, Validate, Save)
- Group related steps with notes or boxes

### AI Agent Task Workflows

When documenting AI agent task completion:

```mermaid
sequenceDiagram
    actor User
    participant Agent as AI Agent
    participant System
    participant Tools
    participant Output

    User->>Agent: Request Task

    Note over Agent: Analyze Request
    Agent->>System: Access Context
    System-->>Agent: Context Data

    loop Task Execution
        Agent->>Tools: Use Tool
        Tools-->>Agent: Tool Result
        Agent->>Agent: Process Result
    end

    Agent->>Output: Generate Response

    Note over Agent,Output: Task Complete
    Output-->>User: Final Result
```

### Authentication Flow Example

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js Frontend
    participant NextAuth
    participant Backend as Backend API
    participant DB as Database

    User->>Browser: Click Login
    Browser->>NextJS: Navigate to /login
    NextJS-->>Browser: Show Login Form

    User->>Browser: Enter Credentials
    Browser->>NextAuth: Submit Form

    Note over NextAuth: Validate Input

    NextAuth->>Backend: POST /api/auth/login
    Backend->>DB: Query User
    DB-->>Backend: User Data

    alt Valid Credentials
        Backend-->>NextAuth: Success + Tokens
        NextAuth->>NextAuth: Create Session
        NextAuth-->>Browser: Set Cookie
        Browser->>NextJS: Redirect to /dashboard
        NextJS-->>User: Show Dashboard
    else Invalid Credentials
        Backend-->>NextAuth: Error
        NextAuth-->>Browser: Error Message
        Browser-->>User: Show Error Toast
    end
```

### Google OAuth Flow Example

```mermaid
sequenceDiagram
    actor User
    participant App as Next.js App
    participant NextAuth
    participant Google
    participant Backend as Backend API
    participant DB

    User->>App: Click "Sign in with Google"
    App->>NextAuth: signIn('google')
    NextAuth->>Google: Redirect to OAuth

    User->>Google: Authorize App
    Google-->>NextAuth: Callback with Code

    NextAuth->>Google: Exchange Code for Token
    Google-->>NextAuth: Access Token + User Info

    NextAuth->>Backend: POST /api/auth/oauth/google
    Backend->>DB: Find or Create User
    DB-->>Backend: User Data
    Backend-->>NextAuth: User + Tokens

    NextAuth->>NextAuth: Create Session
    NextAuth-->>App: Redirect to Dashboard
    App-->>User: Show Dashboard
```

## Advanced Patterns

### Parallel Processing

```mermaid
sequenceDiagram
    participant Main
    participant Service1
    participant Service2
    participant Service3

    Main->>Service1: Request 1
    Main->>Service2: Request 2
    Main->>Service3: Request 3

    par Parallel Execution
        Service1-->>Main: Response 1
    and
        Service2-->>Main: Response 2
    and
        Service3-->>Main: Response 3
    end

    Main->>Main: Aggregate Results
```

### Error Handling

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant DB

    Client->>Server: Request

    alt Success Path
        Server->>DB: Query
        DB-->>Server: Data
        Server-->>Client: 200 OK
    else Validation Error
        Server-->>Client: 400 Bad Request
    else Auth Error
        Server-->>Client: 401 Unauthorized
    else Server Error
        Server->>DB: Query
        DB-->>Server: Connection Failed
        Server-->>Client: 500 Internal Error
    end
```

### Retry Logic

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant DB

    Client->>Server: Request

    loop Retry up to 3 times
        Server->>DB: Query
        alt Success
            DB-->>Server: Data
            Server-->>Client: Success
        else Failure
            DB-->>Server: Error
            Note over Server: Wait & Retry
        end
    end

    alt All Retries Failed
        Server-->>Client: Service Unavailable
    end
```

## When to Create Diagrams

### Automatic Creation

After completing tasks that involve:

1. **Multi-step workflows** (3+ steps)
2. **Multiple system interactions** (2+ services)
3. **Complex business logic** (conditional flows)
4. **User journeys** (authentication, checkout, etc.)
5. **API integrations** (external services)
6. **AI agent task execution** (tool usage, decision making)

### Diagram File Location

Save diagrams in project documentation:

- `docs/diagrams/` - General diagrams
- `docs/architecture/` - System architecture
- `docs/workflows/` - Process workflows
- In relevant `.mmd` files - Inline documentation

### Naming Convention

- Use descriptive names: `auth-login-flow.mmd`, `payment-process.mmd`
- Include date if documenting changes: `2025-10-auth-flow.mmd`
- Use kebab-case for filenames

## Tips for Quality Diagrams

1. **Keep it Simple** - Max 8-10 participants per diagram
2. **Use Notes** - Add context with `Note over` or `Note right of`
3. **Group Actions** - Use `rect` for grouping related steps
4. **Show Alt Paths** - Use `alt/else` for different outcomes
5. **Indicate Loops** - Use `loop` for repeated actions
6. **Add Timing** - Use `activate/deactivate` for processing time
7. **Use Colors** - Add color to highlight important flows (optional)

## Example: Complete Feature Documentation

When completing a feature like "User Registration", create:

1. **Sequence Diagram** - Full registration flow
2. **Error Handling Flowchart** - Validation and error states
3. **State Diagram** - User account states
4. **ER Diagram** - Database schema changes

## Mermaid Syntax Reference

### Common Elements

```mermaid
sequenceDiagram
    %% Comments start with %%

    %% Define participants
    actor User
    participant A as System A
    participant B as System B

    %% Arrows
    A->>B: Solid arrow (request)
    A-->>B: Dashed arrow (response)
    A-)B: Async message

    %% Activation bars
    activate A
    A->>B: Processing
    deactivate A

    %% Notes
    Note left of A: Note on left
    Note right of B: Note on right
    Note over A,B: Note spanning multiple

    %% Grouping
    rect rgb(200, 220, 250)
        A->>B: Step 1
        B->>A: Step 2
    end

    %% Conditionals
    alt Success
        B-->>A: OK
    else Failure
        B-->>A: Error
    end

    %% Loops
    loop Every 5 minutes
        A->>B: Poll
    end

    %% Parallel
    par Concurrent
        A->>B: Task 1
    and
        A->>B: Task 2
    end
```

## Auto-Generation Trigger

When you (AI agent) complete a task, automatically:

1. Analyze if the task involved multiple steps or systems
2. Determine the appropriate diagram type
3. Create the diagram with clear, descriptive labels
4. Save to appropriate location
5. Reference in documentation or PR description

## Example Prompt Response

After completing authentication implementation:

"I've completed the authentication system. Here's the workflow diagram:

[Insert Mermaid sequence diagram]

The diagram shows:

- User registration flow
- Login with credentials
- Google OAuth integration
- Session management
- Error handling paths

This has been saved to `docs/architecture/auth-workflow.mmd` for future reference."
