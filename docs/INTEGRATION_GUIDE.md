# MARLY - Integration Guide

## Overview

MARLY is designed to integrate with various data sources, LLM providers, and external systems. This guide covers all integration points and APIs.

## LLM Provider Integration

### Provider Interface

All LLM providers implement the`LLMProvider` interface:

```typescript
// src/lib/llm/types.ts

interface LLMMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface LLMResponse {
  content: string
  visual?: {
    type: 'bar' | 'line' | 'pie'
    title: string
    data: any[]
    xAxisKey: string
    dataKey: string
  }
}

interface LLMProvider {
  id: string
  chat(messages: LLMMessage[]): Promise<LLMResponse>
  isAvailable(): Promise<boolean>
}
```

### Adding a New Provider

Create a new provider implementation:

```typescript
// src/lib/llm/providers/custom-provider.ts

import { LLMProvider, LLMMessage, LLMResponse } from '../types'

export class CustomLLMProvider implements LLMProvider {
  id = 'custom'
  
  async chat(messages: LLMMessage[]): Promise<LLMResponse> {
    // 1. Format messages for your API
    const formattedMessages = this.formatMessages(messages)
    
    // 2. Call your LLM API
    const response = await fetch('https://your-api.com/chat', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.CUSTOM_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: formattedMessages,
        model: 'your-model-name',
        temperature: 0.7
      })
    })
    
    const data = await response.json()
    
    // 3. Parse response
    return this.parseResponse(data)
  }
  
  async isAvailable(): Promise<boolean> {
    try {
      const response = await fetch('https://your-api.com/health')
      return response.ok
    } catch {
      return false
    }
  }
  
  private formatMessages(messages: LLMMessage[]) {
    // Transform to your API's format
    return messages
  }
  
  private parseResponse(data: any): LLMResponse {
    // Extract content and check for visual data
    const content = data.choices[0].message.content
    
    // Optional: Parse visual data from response
    const visual = this.extractVisualData(content)
    
    return { content, visual }
  }
  
  private extractVisualData(content: string) {
    // Check if response contains visual JSON
    try {
      const match = content.match(/```json\n(.*?)\n```/s)
      if (match) {
        const json = JSON.parse(match[1])
        if (json.visual) return json.visual
      }
    } catch {}
    return undefined
  }
}
```

Register provider in factory:

```typescript
// src/lib/llm/factory.ts

import { CustomLLMProvider } from './providers/custom-provider'

export class LLMFactory {
  static getProvider(): LLMProvider {
    const provider = process.env.LLM_PROVIDER || 'mock'
    
    switch (provider) {
      case 'openai':
        return new OpenAIProvider()
      case 'anthropic':
        return new AnthropicProvider()
      case 'custom':
        return new CustomLLMProvider()  // Add here
      default:
        return new MockLLMProvider()
    }
  }
}
```

## Data Source Integration

### Database Connection

MARLY supports connecting to various databases:

#### PostgreSQL

```typescript
// Example integration in /api/datasources

import { Pool } from 'pg'

const pool = new Pool({
  host: process.env.DB_HOST,
  post: 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
})

// Test connection
export async function testPostgresConnection(config) {
  try {
    const client = await pool.connect()
    const result = await client.query('SELECT NOW()')
    client.release()
    return { success: true, timestamp: result.rows[0].now }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Introspect schema
export async function introspectSchema(tableName?: string) {
  const query = `
    SELECT 
      table_name, 
      column_name, 
      data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
    ${tableName ? `AND table_name = $1` : ''}
    ORDER BY table_name, ordinal_position
  `
  
  const result = tableName 
    ? await pool.query(query, [tableName])
    : await pool.query(query)
    
  return result.rows
}
```

#### BigQuery

```typescript
import { BigQuery } from '@google-cloud/bigquery'

const bigquery = new BigQuery({
  credentials: JSON.parse(process.env.BIGQUERY_CREDENTIALS)
})

export async function queryBigQuery(sql: string) {
  const [rows] = await bigquery.query({ query: sql })
  return rows
}

export async function listBigQueryTables(datasetId: string) {
  const [tables] = await bigquery.dataset(datasetId).getTables()
  return tables.map(t => ({
    id: t.id,
    name: t.metadata.friendlyName || t.id,
    schema: t.metadata.schema.fields
  }))
}
```

### CSV/Excel Upload

```typescript
// /api/upload endpoint

import { NextRequest } from 'next/server'
import { parse } from 'csv-parse/sync'

export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const file = formData.get('file') as File
  
  // Read file content
  const buffer = Buffer.from(await file.arrayBuffer())
  
  // Parse CSV
  const records = parse(buffer, {
    columns: true,
    skip_empty_lines: true
  })
  
  // Store in database or return for preview
  return Response.json({
    filename: file.name,
    rows: records.length,
    columns: Object.keys(records[0] || {}),
    preview: records.slice(0, 10)
  })
}
```

## API Endpoints

### Chat API

**Endpoint**: `POST /api/chat`

**Request**:
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Show me top customers"
    }
  ]
}
```

**Response**:
```json
{
  "content": "Here are the top customers by total purchases...",
  "visual": {
    "type": "bar",
    "title": "Top Customers",
    "data": [
      { "name": "John Doe", "value": 15000 },
      { "name": "Jane Smith", "value": 12000 }
    ],
    "xAxisKey": "name",
    "dataKey": "value"
  }
}
```

### Configuration API

**Endpoint**: `GET /api/config`

**Response**:
```json
{
  "llmProvider": "openai",
  "dataSources": [
    {
      "id": "prod-db",
      "name": "Production Database",
      "type": "postgres",
      "status": "connected"
    }
  ],
  "onboardingComplete": true
}
```

**Endpoint**: `POST /api/config`

**Request**:
```json
{
  "llmProvider": "anthropic",
  "apiKey": "sk-ant-...",
  "model": "claude-3-opus-20240229"
}
```

### Data Sources API

**Endpoint**: `POST /api/datasources/test`

Test database connection:

```json
{
  "type": "postgres",
  "host": "localhost",
  "port": 5432,
  "database": "my_db",
  "username": "postgres",
  "password": "***"
}
```

**Response**:
```json
{
  "success": true,
  "latency": 24,
  "version": "PostgreSQL 15.2"
}
```

## Webhook Integration

### Usage Alerts

Configure webhooks to receive alerts on token usage:

**Setup** (via Settings → Advanced):
```json
{
  "webhookUrl": "https://your-server.com/webhooks/marly",
  "events": ["token_limit_reached", "daily_summary"]
}
```

**Payload**:
```json
{
  "event": "token_limit_reached",
  "timestamp": "2026-01-23T13:00:00Z",
  "data": {
    "tokensUsed": 95000,
    "limit": 100000,
    "percentUsed": 95
  }
}
```

## Vector Store Integration

### Supabase Vector

```typescript
// src/lib/vector/supabase.ts

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Store embeddings
export async function storeEmbedding(
  text: string,
  embedding: number[],
  metadata: any
) {
  const { data, error } = await supabase
    .from('schema_embeddings')
    .insert({
      text,
      embedding,
      metadata
    })
  
  if (error) throw error
  return data
}

// Search similar
export async function searchSimilar(
  queryEmbedding: number[],
  limit: number = 5
) {
  const { data, error } = await supabase
    .rpc('match_schema_embeddings', {
      query_embedding: queryEmbedding,
      match_threshold: 0.7,
      match_count: limit
    })
  
  if (error) throw error
  return data
}
```

### Embedding Generation

```typescript
// Using OpenAI Embeddings

import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function generateEmbedding(text: string) {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text
  })
  
  return response.data[0].embedding
}
```

## Authentication Integration

### Supabase Auth (Future)

```typescript
// src/lib/auth.ts

import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Sign up
export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password
  })
  
  return { user: data.user, error }
}

// Sign in
export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  
  return { session: data.session, error }
}

// Get current user
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}
```

## Third-Party Integrations

### Slack Notifications

```typescript
export async function sendSlackNotification(message: string) {
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: message,
      channel: '#data-alerts'
    })
  })
}

// Usage: Alert when duplicate records exceed threshold
if (duplicateCount > 100) {
  await sendSlackNotification(
    `⚠️ MARLY Alert: ${duplicateCount} duplicate records detected`
  )
}
```

### Email Integration (Resend)

```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(to: string, subject: string, html: string) {
  await resend.emails.send({
    from: 'MARLY <noreply@marly.ai>',
    to,
    subject,
    html
  })
}

// Usage: Send weekly reports
await sendEmail(
  'user@company.com',
  'Weekly Data Insights from MARLY',
  `<h1>Your top insights this week</h1>...`
)
```

## Deployment Integrations

### Vercel

1. Connect GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main

### AWS ECS

```yaml
# task-definition.json
{
  "family": "marly-web",
  "containerDefinitions": [
    {
      "name": "web",
      "image": "your-ecr-repo/marly:latest",
      "portMappings": [
        {
          "containerPort": 3000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "NODE_ENV", "value": "production" },
        { "name": "LLM_PROVIDER", "value": "openai" }
      ],
      "secrets": [
        {
          "name": "OPENAI_API_KEY",
          "valueFrom": "arn:aws:secretsmanager:..."
        }
      ]
    }
  ]
}
```

## Monitoring Integration

### Error Tracking (Sentry)

```typescript
// src/lib/sentry.ts

import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV
})

// Usage in API routes
try {
  const result = await queryDatabase()
} catch (error) {
  Sentry.captureException(error)
  throw error
}
```

### Analytics (PostHog)

```typescript
// src/lib/analytics.ts

import posthog from 'posthog-js'

export function initAnalytics() {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    api_host: 'https://app.posthog.com'
  })
}

// Track events
posthog.capture('chat_message_sent', {
  provider: 'openai',
  hasVisualization: true
})
```

## Rate Limiting

```typescript
// src/middleware.ts

import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s')
})

export async function middleware(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'anonymous'
  const { success } = await ratelimit.limit(ip)
  
  if (!success) {
    return new Response('Rate limit exceeded', { status: 429 })
  }
}
```

## Testing Integrations

### Mock Providers (for CI/CD)

```typescript
// tests/setup.ts

process.env.LLM_PROVIDER = 'mock'
process.env.DATABASE_URL = 'postgres://test:test@localhost:5433/test_db'
```

### Integration Tests

```typescript
// tests/api/chat.test.ts

import { POST } from '@/app/api/chat/route'

describe('Chat API', () => {
  it('should return response with visualization', async () => {
    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'Show me sales data' }
        ]
      })
    })
    
    const response = await POST(request)
    const data = await response.json()
    
    expect(data.content).toBeDefined()
    expect(data.visual).toBeDefined()
  })
})
```

## Security Considerations

1. **API Keys**: Never log or expose in client-side code
2. **Rate Limiting**: Implement on all public endpoints
3. **Input Validation**: Sanitize user inputs before database queries
4. **CORS**: Configure allowed origins in production
5. **HTTPS**: Always use TLS in production

## Support

For integration assistance:
- Check `/docs` for additional guides
- Open GitHub issue for bugs
- Contact support@marly.ai
