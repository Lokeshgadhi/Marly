# MARLY - System Architecture & Data Flow

## System Overview

MARLY is a conversational data intelligence platform that enables non-technical users to interact with complex databases using natural language. The system combines RAG (Retrieval-Augmented Generation), vector search, and dynamic SQL generation to provide intelligent data insights.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                        │
│  (Next.js App Router, React Components, Tailwind CSS)       │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Chat UI    │  │   Wizard     │  │   Settings   │      │
│  │   Component  │  │   Component  │  │   Component  │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                   │                  │              │
│         └───────────────────┼──────────────────┘              │
│                             │                                 │
└─────────────────────────────┼─────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       API ROUTES                             │
│  /api/chat  •  /api/config  •  /api/datasources             │
└───────────────────────┬─────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ LLM Factory  │ │  Knowledge   │ │   AppConfig  │
│ (Provider    │ │   Engine     │ │    Store     │
│  Selection)  │ │  (RAG)       │ │  (Zustand)   │
└──────┬───────┘ └──────┬───────┘ └──────────────┘
       │                │
       │                ▼
       │         ┌──────────────┐
       │         │   pgvector   │
       │         │ (Embeddings) │
       │         └──────────────┘
       │
       ▼
┌──────────────────────────┐
│    LLM Providers         │
│  • OpenAI                │
│  • Anthropic             │
│  • Local LLM             │
│  • Mock (Testing)        │
└──────────────────────────┘
```

## Detailed Data Flow

### 1. User Query Processing

```
User Input ("Show me top customers")
    ↓
Chat Interface Component
    ↓
POST /api/chat
    ↓
Clean & Validate Messages
    ↓
Knowledge Engine Search
```

### 2. RAG Pipeline (Retrieval-Augmented Generation)

#### Step 1: Context Retrieval
```typescript
// Knowledge Engine Search
async search(query: string) {
  // 1. Extract keywords from query
  const keywords = extractKeywords(query)
  
  // 2. Search schema metadata (mock/vector)
  const relevantTables = MOCK_SCHEMA_DEFINITIONS.filter(
    table => matchesQuery(table, keywords)
  )
  
  // 3. Format context
  return formatSchemaContext(relevantTables)
}
```

**Output Example:**
```
[
  "Table: customers (id, name, email, total_purchases)",
  "Table: orders (id, customer_id, amount, date)"
]
```

#### Step 2: Prompt Construction
```typescript
const systemPrompt = `You are MARLY, an AI Data Analyst.

CONTEXT from the database:
${context.join("\n")}

If the user asks for visualization, return JSON with 'visual' field.`

const messagesWithContext = [
  { role: 'system', content: systemPrompt },
  ...userMessages
]
```

#### Step 3: LLM Processing
```typescript
const provider = LLMFactory.getProvider() // OpenAI/Anthropic/Local/Mock
const response = await provider.chat(messagesWithContext)

// Response structure
{
  content: "Here are the top customers...",
  visual?: {
    type: "bar",
    title: "Top Customers",
    data: [...],
    xAxisKey: "name",
    dataKey: "purchases"
  }
}
```

### 3. Response Rendering

```
LLM Response
    ↓
Check for 'visual' field
    ↓
┌─────────────┬─────────────┐
│   Text      │   Chart     │
│   Bubble    │   Renderer  │
└─────────────┴─────────────┘
    ↓
Display in Chat Interface
```

## Component Architecture

### Frontend Components

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Root redirect
│   ├── onboarding/        # Setup wizard
│   ├── dashboard/
│   │   ├── page.tsx       # Dashboard home
│   │   ├── chat/          # Chat interface
│   │   ├── connect/       # Data connection wizard
│   │   ├── ddup/          # Deduplication
│   │   └── settings/      # Configuration
│   └── api/
│       └── chat/          # Chat API endpoint
│
├── components/
│   ├── ui/                # Shadcn UI primitives
│   ├── layout/            # Sidebar, Header
│   └── dashboard/         # Feature components
│       ├── SystemStatus.tsx
│       ├── UsageMonitor.tsx
│       ├── chat/
│       │   ├── ChatInterface.tsx
│       │   ├── MessageBubble.tsx
│       │   └── ChartRenderer.tsx
│       └── wizard/
│           ├── SourceSelection.tsx
│           ├── AuthForm.tsx
│           └── ConfigForm.tsx
│
├── lib/
│   ├── llm/               # LLM abstractions
│   │   ├── types.ts       # Interfaces
│   │   ├── factory.ts     # Provider factory
│   │   └── providers/     # Implementations
│   ├── vector/            # Knowledge Engine
│   └── data/              # Schema introspection
│
└── store/
    └── appConfig.ts       # Global state (Zustand)
```

## State Management Flow

### Global Configuration (Zustand)

```typescript
interface AppConfigState {
  llmConfig: {
    provider: 'openai' | 'anthropic' | 'local' | 'mock'
    apiKey?: string
    customEndpoint?: string
    model?: string
  }
  dataSources: DataSourceConfig[]
  onboardingComplete: boolean
}

// Persisted to localStorage
// Hydrated on app load
```

### State Updates
```
User Action (Settings Page)
    ↓
setLLMConfig({ provider: 'openai', apiKey: '...' })
    ↓
Zustand Store Update
    ↓
localStorage Sync
    ↓
UI Re-render
```

## Database Schema

### Mock E-Commerce Schema
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  country VARCHAR(50),
  plan VARCHAR(20)
);

-- Orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total_amount DECIMAL(10,2),
  status VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200),
  price DECIMAL(10,2),
  stock INTEGER
);
```

### Vector Embeddings (Future)
```sql
-- Schema embeddings for RAG
CREATE TABLE schema_embeddings (
  id SERIAL PRIMARY KEY,
  table_name VARCHAR(100),
  description TEXT,
  embedding vector(1536),  -- pgvector
  metadata JSONB
);

-- Create index for similarity search
CREATE INDEX ON schema_embeddings 
USING ivfflat (embedding vector_cosine_ops);
```

## Security Architecture

### API Key Management
1. **Storage**: Encrypted in localStorage (client-side)
2. **Transmission**: HTTPS only
3. **Server-side**: Environment variables for production keys
4. **Validation**: Server-side API key verification

### Data Access
1. **Database**: Read-only replicas for queries
2. **Row-Level Security**: Supabase RLS policies
3. **API Rate Limiting**: Per-user quotas
4. **Input Sanitization**: SQL injection prevention

## Scalability Considerations

### Horizontal Scaling
- **Web App**: Multiple Next.js instances behind load balancer
- **Database**: Read replicas for query distribution
- **Vector Store**: Dedicated pgvector instance

### Caching Strategy
- **Static Assets**: CDN distribution
- **API Responses**: Redis cache (future)
- **Schema Metadata**: In-memory cache with TTL

### Performance Optimizations
- **Server Components**: Reduce client-side JavaScript
- **Streaming**: Progressive rendering of LLM responses
- **Lazy Loading**: Dynamic imports for heavy components
- **Code Splitting**: Route-based chunking

## Deployment Architecture

### Docker Compose Setup
```yaml
services:
  web:
    - Next.js application
    - Port 3000
    - Environment variables from .env
  
  db_mock:
    - PostgreSQL 15 with pgvector
    - Port 5432
    - Volume for data persistence
  
  Networks:
    - Isolated network
    - Web can access DB
    - External access via 3000
```

### Production Deployment Options
1. **Vercel**: Automatic Next.js deployment
2. **AWS ECS/Fargate**: Container orchestration
3. **Google Cloud Run**: Serverless containers
4. **Traditional VPS**: Docker Compose on single server

## Monitoring & Observability

### Application Metrics
- Token usage per request
- API latency tracking
- Error rates by endpoint
- User session analytics

### System Health
- Database connection status
- Vector store availability
- LLM provider uptime
- Memory/CPU usage

## Future Enhancements

1. **Real Vector Search**: Replace mock with actual embeddings
2. **SQL Execution**: Connect to real databases and run queries
3. **Result Streaming**: Progressive table rendering
4. **Multi-tenancy**: Workspace isolation
5. **Collaboration**: Shared chats and dashboards
