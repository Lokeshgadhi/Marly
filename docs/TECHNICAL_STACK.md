# MARLY - Technical Stack Documentation

## Frontend Technologies

### Core Framework
- **Next.js 16.1.1** - React framework with App Router
  - Server Components for optimal performance
  - API Routes for backend functionality
  - Turbopack for fast builds
  - Standalone output for Docker deployment

### UI Framework & Styling
- **React 19.2.3** - UI library
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Shadcn UI** - Component library built on Radix UI
  - `@radix-ui/react-avatar` - Avatar components
  - `@radix-ui/react-checkbox` - Checkbox components
  - `@radix-ui/react-label` - Label components
  - `@radix-ui/react-progress` - Progress indicators
  - `@radix-ui/react-scroll-area` - Custom scrollbars
  - `@radix-ui/react-separator` - Dividers
  - `@radix-ui/react-slot` - Composition utilities
  - `@radix-ui/react-select` - Dropdown selects
  - `@radix-ui/react-tabs` - Tab components

### State Management
- **Zustand 5.0.9** - Lightweight state management
  - Global app configuration
  - LLM provider settings
  - Data source connections
  - Persistent storage via middleware

### Animation & Interactions
- **Framer Motion 12.25.0** - Animation library
  - Page transitions
  - Wizard step animations
  - Micro-interactions
  - Gesture handling

### Data Visualization
- **Recharts 3.6.0** - Composable chart library
  - Bar charts
  - Line charts
  - Custom tooltips
  - Responsive containers

### Icons
- **Lucide React 0.562.0** - Modern icon set
  - 1000+ icons
  - Tree-shakeable
  - Consistent design

## Backend Technologies

### Database
- **PostgreSQL 15** - Primary database
  - `pgvector` extension for vector embeddings
  - Full-text search capabilities
  - ACID compliance

### Vector Store
- **Supabase** - Backend-as-a-Service
  - `@supabase/supabase-js 2.90.1` - Client library
  - Real-time subscriptions
  - Row-level security
  - Vector similarity search

### AI/LLM Integration

#### Supported Providers
1. **OpenAI**
   - GPT-4, GPT-3.5-turbo
   - Function calling
   - Streaming responses

2. **Anthropic**
   - Claude 3 (Opus, Sonnet, Haiku)
   - 200K context window
   - Constitutional AI

3. **Local LLM**
   - LM Studio compatible
   - Ollama support
   - Custom endpoints

4. **Mock Provider** (Development)
   - Simulated responses
   - Testing without API costs

#### LLM Service Architecture
```typescript
interface LLMProvider {
  id: string
  chat(messages: LLMMessage[]): Promise<LLMResponse>
  isAvailable(): Promise<boolean>
}
```

## Development Tools

### TypeScript
- **TypeScript 5.x** - Type safety
  - Strict mode enabled
  - Path aliases (`@/*`)
  - Incremental compilation

### Linting & Formatting
- **ESLint 9** - Code linting
  - Next.js config
  - React hooks rules
  - Accessibility checks

### Build Tools
- **PostCSS** - CSS processing
  - Tailwind CSS integration
  - Auto-prefixing
  - Minification

## Deployment Stack

### Containerization
- **Docker** - Application containerization
  - Multi-stage builds
  - Optimized image size
  - Health checks

### Container Orchestration
- **Docker Compose** - Service orchestration
  - Web application
  - PostgreSQL database
  - Volume management
  - Network isolation

### Environment Management
- `.env` files for configuration
- Encrypted API key storage
- Runtime environment detection

## Utilities

### CSS Utilities
- **tailwind-merge 3.4.0** - Merge Tailwind classes
- **tailwindcss-animate 1.0.7** - Animation utilities
- **class-variance-authority 0.7.1** - Variant management
- **clsx 2.1.1** - Conditional classNames

## Package Manager
- **npm** - Package management
  - Lock file for reproducibility
  - Workspaces support
  - Security auditing

## Total Dependencies
- **Production**: 17 packages
- **Development**: 6 packages
- **Zero known vulnerabilities**

## Browser Support
- Modern browsers (ES2017+)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Node.js Requirements
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

## Performance Optimizations
1. **Code Splitting**: Automatic route-based splitting
2. **Image Optimization**: Next.js Image component
3. **Font Optimization**: Variable fonts from Google Fonts
4. **Tree Shaking**: Unused code elimination
5. **Compression**: Gzip/Brotli in production
6. **Caching**: Static asset caching
7. **Lazy Loading**: Components loaded on demand
