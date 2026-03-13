# MARLY - Project Context & Documentation

> **Status**: Production Ready (Phase 5 Complete)
> **Theme**: Supabase-like (Black & Green)
> **Core**: Next.js 14, Supabase, Modular LLM, Zustand State

## 1. System Overview
MARLY is an AI-powered data intelligence platform. It bridges the gap between raw database tables and non-technical business users via a conversational interface.

### Key Functional Components
1.  **Conversational Interface**: The primary interaction point. Users chat with data.
2.  **Knowledge Engine**: The semantic brain. It stores the *meaning* of data using vector embeddings.
3.  **Visualizer**: Automatically converts data responses into charts (Bar, Line, Pie).
4.  **DDUP (Data Deduplication)**: AI-powered duplicate detection with confidence scores and semantic reasoning.
5.  **Configuration Hub**: Centralized settings for LLM providers, API keys, and data sources.
6.  **Usage Analytics**: Real-time token tracking and cost monitoring for LLM consumption.
7.  **Data Activation (Braze)**: Export capabilities to external marketing platforms.
8.  **Semantic Metrics**: Knowledgebase of business logic formulas (Churn, LTV) injected into AI context.

## 2. Architecture Decisions
-   **Frontend**: Next.js 14 (App Router). Server Components for efficiency.
-   **State Management**: Zustand for global config (LLM settings, data sources).
-   **Styling**: Tailwind CSS with Supabase-inspired dark theme.
    -   *Primary Color*: `#00ff88` (Green)
    -   *Background*: `#0f0f0f` (Black)
    -   *Surface*: `#1c1c1c` (Dark Grey)
-   **Database Strategy**:
    -   **Supabase (PostgreSQL)** with `pgvector` extension.
    -   **Schema Extraction**: Dynamic mapping via `information_schema`.
    -   **AI Enrichment**: LLM-analysis of raw schema to generate human-readable metadata (`enrich.ts`).
    -   **Vector Search**: Semantic matching for relevant tables/columns.

## 3. Data Flow (The "Brain" Logic)
1.  **User Question**: "Show me high value customers in NY."
2.  **Intent Classification**: LLM decides if this is a *Query* (needs data) or *Chat* (general).
3.  **Schema Retrieval** (If Query): System searches Vector DB for relevant tables.
4.  **Semantic Context**: System retrieves relevant Business Metrics (e.g., definition of "High Value").
5.  **Context Injection**: Schema + Metrics fed into system prompt via RAG pipeline.
6.  **SQL Generation**: LLM constructs query based on matched schema and metric formulas.
7.  **Execution**: Query runs against secure read-replica.
8.  **Response**: Data formatted as JSON, rendered as Table/Chart + Explanation.
9.  **Activation**: Option to export results to Braze (`/api/integrations/braze`).

## 4. Configuration Management (Phase 5)

### AppConfig Store
Global application state managed via Zustand with persistence:
- **LLM Configuration**: Provider selection, API keys, custom endpoints
- **Data Sources**: Connected databases with status tracking
- **Onboarding State**: First-time setup completion flag

### Settings Page (`/dashboard/settings`)
Three-tab interface:
1.  **LLM Configuration**: Provider selection (OpenAI/Anthropic/Local), API key management, connection testing
2.  **Data Sources**: List of connected sources, add/remove functionality
3.  **Advanced**: Theme settings, danger zone (reset config)

### Schema Management (`/dashboard/data/schema`)
-   **Semantic Mapping**: UI to view and edit AI-generated table descriptions.
-   **Auto-Enrichment**: Trigger AI analysis of raw database tables.

### Onboarding Flow (`/onboarding`)
Guided 3-step wizard for new users:
1.  **Welcome**: Platform capabilities overview
2.  **Configure AI**: LLM provider and API key setup
3.  **Connect Data**: Optional first data source connection

## 5. Monitoring & Analytics

### Usage Monitor
Real-time tracking of:
- Total token consumption
- Cost breakdown (per day/month)
- Monthly quota progress
- Daily usage history
- Per-conversation analytics (future)

### System Status
Enhanced health monitoring:
- Database connection & latency
- Vector store index count
- LLM provider status & response time
- Token quota remaining

## 6. Connection Wizard Strategy
The "Connect Data" flow is a core "Wizard" experience:
1.  **Source Selection**: Grid of providers (BigQuery, Salesforce, Postgres, CSV).
2.  **Auth Handshake**:
    -   *BigQuery*: Service Account JSON upload.
    -   *Salesforce*: OAuth2 Flow.
    -   *Postgres*: Credentials Form.
    -   *CSV*: Drag & Drop file upload.
3.  **Scope**: Select tables/objects to index.
4.  **Enrich**: AI automatically generates descriptions for selected tables.
5.  **Verify & Index**: Test connection → Background schema introspection.

## 7. Docker Deployment

### Production Setup
```bash
docker-compose up --build
```

Services:
1.  **Web App**: Next.js application on port 3000
2.  **Database**: PostgreSQL with `pgvector` extension
3.  **Environment**: Secure API key handling via mounted `.env`

### Environment Variables
Required configuration:
```env
# LLM Provider (set via UI or env)
LLM_PROVIDER=openai|anthropic|local|mock
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
DATABASE_URL=postgresql://user:pass@host:port/db

# Integrations
BRAZE_API_KEY=your-braze-key
BRAZE_INSTANCE_URL=https://rest.iad-01.braze.com
```

## 8. Development Standards
-   **Structure**: `src/app` (routes), `src/components` (atomic), `src/lib` (core logic), `src/store` (global state).
-   **Integrations**: Place external service connectors in `src/lib/integrations`.
-   **Knowledge Base**: Metric definitions reside in `src/lib/knowledge`.
-   **Testing**: E2E tests for critical "Chat → Data" capability.
-   **Future Proofing**: `LLMProvider` interface allows swapping AI providers without code changes.
-   **Security**: API keys encrypted in localStorage, server-side validation.
