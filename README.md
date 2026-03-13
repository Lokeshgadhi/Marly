# MARLY - AI-Powered Data Intelligence Platform

![MARLY Logo](https://via.placeholder.com/800x200/0f0f0f/00ff88?text=MARLY)

> **Transform data into insights with natural language**

MARLY is a conversational data intelligence platform that empowers non-technical users to interact with complex databases using natural language. Built with Next.js, powered by RAG (Retrieval-Augmented Generation), and designed with a premium Supabase-inspired dark theme.

## ✨ Features

### 🤖 Conversational AI
- **Natural Language Queries**: Ask questions like "Show me top customers" without writing SQL
- **Context-Aware**: RAG pipeline retrieves relevant schema information automatically
- **Multi-Provider Support**: OpenAI, Anthropic, Local LLMs, or Mock mode

### 📊 Smart Visualizations
- **Auto-Generated Charts**: Bar, line, and pie charts from query results
- **Export Capabilities**: Download charts as images or CSV
- **Responsive Design**: Mobile-friendly dashboards

### 🧹 Data Hygiene (DDUP)
- **AI-Powered Deduplication**: Semantic matching with confidence scores
- **Smart Reasoning**: Explains why records are duplicates
- **Batch Operations**: Merge or archive multiple records

### ⚙️ Configuration Management
- **Guided Onboarding**: 3-step wizard for first-time setup
- **Settings Dashboard**: Manage LLM providers, API keys, and data sources
- **Usage Analytics**: Track token consumption and costs

### 🧠 Semantic Intelligence (New)
- **AI Schema Recognition**: Automatically labels tables and columns with business-friendly names.
- **Metric Store**: Teach the AI how to calculate "Churn" or "LTV" using defined SQL logic.
- **Manual Mapping**: interactive UI (`/dashboard/data/schema`) to refine AI's understanding.

### 🔌 Integrations & Connectivity
- **Data Activation**: Export cohorts directly to **Braze User Attributes**.
- **Data Connectors**: PostgreSQL, BigQuery, Salesforce, CSV/Excel.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- Docker (optional, for containerized deployment)

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/marly.git
cd marly

# Install dependencies
cd web
npm install

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and complete the onboarding wizard.

**Mock Mode**: No API keys needed! Use the mock provider to explore features without costs.

### Docker Deployment

```bash
# Build and run
docker-compose up --build

# Access at http://localhost:3000
```

## 📚 Documentation

Comprehensive documentation is available in the `/docs` directory:

- **[Technical Stack](docs/TECHNICAL_STACK.md)** - Technologies, dependencies, and tools
- **[Architecture](docs/ARCHITECTURE.md)** - System design and data flow
- **[Design System](docs/DESIGN_SYSTEM.md)** - UI/UX specifications and components
- **[Setup Guide](docs/SETUP_GUIDE.md)** - Installation and configuration
- **[Integration Guide](docs/INTEGRATION_GUIDE.md)** - APIs and third-party integrations
- **[Project Context](PROJECT_CONTEXT.md)** - Overview and development standards

## 🏗️ Project Structure

```
marly/
├── web/                      # Next.js application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   │   ├── dashboard/   # Main application
│   │   │   ├── onboarding/  # Setup wizard
│   │   │   └── api/         # API routes
│   │   ├── components/      # React components
│   │   │   ├── ui/          # Shadcn UI primitives
│   │   │   ├── layout/      # Sidebar, Header
│   │   │   └── dashboard/   # Feature components
│   │   ├── lib/             # Core logic
│   │   │   ├── llm/         # LLM providers
│   │   │   ├── vector/      # Knowledge Engine
│   │   │   └── data/        # Schema introspection
│   │   └── store/           # Global state (Zustand)
│   ├── public/              # Static assets
│   └── package.json
├── mock_data/               # Sample database schema
├── docs/                    # Documentation
├── docker-compose.yml       # Container orchestration
└── README.md
```

## 🎨 Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - Component library
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Zustand** - State management

### Backend
- **Next.js API Routes** - Server-side logic
- **PostgreSQL** - Primary database
- **pgvector** - Vector embeddings
- **Supabase** - Backend-as-a-Service

### AI/LLM
- **OpenAI GPT-4** - Primary LLM
- **Anthropic Claude** - Alternative LLM
- **Local LLM** - Self-hosted models
- **Mock Provider** - Testing without API costs

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Service orchestration
- **TypeScript** - Type safety
- **ESLint** - Code linting

## 🌟 Key Features Explained

### RAG Pipeline (Retrieval-Augmented Generation)

MARLY uses a sophisticated RAG pipeline to provide contextually relevant responses:

1. **User Query**: "Show me customers from NewYork"
2. **Context Retrieval**: Knowledge Engine searches schema metadata for relevant tables
3. **Prompt Construction**: System prompt injected with schema context
4. **LLM Processing**: AI generates response based on actual database structure
5. **Visualization**: Auto-detect if charts are needed and render them

### Onboarding Wizard

First-time users are guided through a 3-step setup:

1. **Welcome**: Platform capabilities overview
2. **Configure AI**: Select LLM provider (OpenAI/Anthropic/Local/Mock)
3. **Connect Data**: (Optional) Link first database or upload CSV

### Settings Dashboard

Manage all configurations in one place:

- **LLM Configuration**: Switch providers, update API keys, test connections
- **Data Sources**: View connected databases, add/remove sources
- **Advanced**: Theme settings, export/import config, reset app

### Usage Monitor

Track your AI consumption:

- Daily token usage charts
- Cost breakdown by provider
- Monthly quota progress
- Per-conversation analytics (coming soon)

## 🔐 Security

- **API Key Encryption**: Secure storage in localStorage
- **Environment Variables**: Sensitive data in .env files (git-ignored)
- **HTTPS Only**: TLS required in production
- **Row-Level Security**: Supabase RLS policies
- **Input Sanitization**: SQL injection prevention

## 🚢 Deployment

### Vercel (Recommended for Next.js)

1. Connect GitHub repository to Vercel
2. Set environment variables in dashboard
3. Deploy automatically on push to main

### Docker (Self-Hosted)

```bash
# Production build and run
docker-compose up --build -d

# Check running containers
docker ps

# Access at http://localhost:3000

# Stop containers
docker-compose down
```

### Traditional VPS

```bash
# Build application
npm run build

# Start with PM2
pm2 start npm --name "marly" -- start
```

## 🧪 Testing

```bash
# Run linter
npm run lint

# Run type check
npm run type-check

# Run unit tests (when available)
npm test
```

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Bundle Size**: < 200KB (gzipped)

## 🗺️ Roadmap

### Phase 6: Advanced Features (Q2 2026)
- [ ] Real-time collaboration (shared chats)
- [ ] Scheduled reports and alerts
- [ ] Advanced chart types (scatter, heatmaps)
- [ ] Query history and favorites
- [ ] Multi-language support

### Phase 7: Enterprise (Q3 2026)
- [ ] Teams and workspaces
- [ ] Role-based access control
- [ ] Audit logs
- [ ] SSO integration (SAML, OAuth)
- [ ] On-premise deployment option

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) (coming soon) for guidelines.

### Development Setup

```bash
# Install dependencies
npm install

# Run dev server with hot reload
npm run dev

# Build for production
npm run build
```

## 📝 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 💬 Support

- **Documentation**: Check `/docs` folder
- **Issues**: [GitHub Issues](https://github.com/yourusername/marly/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/marly/discussions)
- **Email**: phillu@customerik.com
- **Team**: mitra@customerik.com

## 🙏 Acknowledgments

MARLY is developed in the AI labs of **Customerik Team Dubai**.

- **Supabase** - Design inspiration
- **Shadcn** - Component library
- **Vercel** - Hosting and deployment
- **OpenAI & Anthropic** - LLM providers

**Special Thanks:**
- **mayank@customerik.com** for valuable inputs
- **mahi@customerik.com** for funding this project

---

**Developed with love by ApacheTurtle**

[Website](https://marly.ai) · [Documentation](docs/) · [GitHub](https://github.com/apacheturtle/Marly)
#   M a r l y  
 