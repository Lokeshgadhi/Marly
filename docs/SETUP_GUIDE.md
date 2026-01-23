# MARLY - Setup & Installation Guide

## Prerequisites

### System Requirements
- **Operating System**: Windows 10/11, macOS 11+, or Linux (Ubuntu 20.04+)
- **Node.js**: 18.x or higher ([Download](https://nodejs.org/))
- **npm**: 9.x or higher (comes with Node.js)
- **Docker** (Optional): For containerized deployment ([Download](https://www.docker.com/))
- **Git**: For version control ([Download](https://git-scm.com/))

### Recommended Tools
- **VS Code**: Code editor with TypeScript support
- **PostgreSQL**: For production database (optional for development)

## Quick Start (Development)

### 1. Clone the Repository

```bash
git clone https://github.com/your username/marly.git
cd marly
```

### 2. Install Dependencies

```bash
cd web
npm install
```

### 3. Configure Environment

Create `.env` file in the `web/` directory:

```bash
# Copy example env
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database (Optional for development)
DATABASE_URL=postgresql://postgres:password@localhost:5432/marly_mock

# Supabase (For production vector store)
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# LLM Provider (Start with 'mock' for testing)
LLM_PROVIDER=mock

# For OpenAI (Optional)
OPENAI_API_KEY=sk-...

# For Anthropic (Optional)
ANTHROPIC_API_KEY=sk-ant-...

# For Local LLM (Optional)
LOCAL_LLM_URL=http://localhost:1234/v1
LOCAL_LLM_MODEL=llama-2-7b-chat
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. First-Time Setup

On first visit, you'll see the **Onboarding Wizard**:

1. **Welcome Screen**: Overview of MARLY capabilities
2. **Configure AI**: Select LLM provider and enter API key
3. **Connect Data**: (Optional) Connect your first data source

**Skip to Mock Mode**: Click "Skip for Now" to use the mock provider without API keys.

## Production Setup

### Option 1: Docker (Recommended)

#### 1. Build and Run with Docker Compose

```bash
# From project root
docker-compose up --build
```

This starts:
- **Web Application**: http://localhost:3000
- **PostgreSQL Database**: localhost:5432 (with pgvector)

#### 2. Access the Application

Navigate to http://localhost:3000 and complete the onboarding wizard.

#### 3. Stop Services

```bash
docker-compose down

# To remove volumes (reset database)
docker-compose down -v
```

### Option 2: Manual Production Build

#### 1. Build the Project

```bash
cd web
npm run build
```

#### 2. Start Production Server

```bash
npm start
```

**Note**: If you have `output: "standalone"` in `next.config.mjs`, use:

```bash
node .next/standalone/server.js
```

## Configuration Wizard

### Accessing Settings

After installation, configure MARLY via:

**Dashboard → Settings** (`/dashboard/settings`)

### LLM Configuration

#### OpenAI Setup
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create API key
3. In MARLY Settings → LLM Configuration:
   - Provider: **OpenAI**
   - API Key: `sk-...`
   - Model: `gpt-4` or `gpt-3.5-turbo`
4. Click **Save Configuration**
5. Click **Test Connection**

#### Anthropic Setup
1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Generate API key
3. In MARLY Settings:
   - Provider: **Anthropic**
   - API Key: `sk-ant-...`
   - Model: `claude-3-opus-20240229`
4. Save and test

#### Local LLM Setup (LM Studio)
1. Install [LM Studio](https://lmstudio.ai/)
2. Download a model (e.g., Llama 2, Mistral)
3. Start local server (default: http://localhost:1234)
4. In MARLY Settings:
   - Provider: **Local LLM**
   - Custom Endpoint: `http://localhost:1234/v1`
   - Model: `your-model-name`
5. Save and test

### Data Source Connection

#### PostgreSQL
1. Navigate to **Dashboard → Connect Data**
2. Select **PostgreSQL**
3. Enter credentials:
   ```
   Host: localhost
   Port: 5432
   Database: your_db
   Username: postgres
   Password: ***
   ```
4. Click **Test Connection**
5. Select tables to index
6. Click **Complete Setup**

#### CSV Upload
1. Navigate to **Dashboard → Connect Data**
2. Select **CSV / Excel**
3. Drag and drop files or click to browse
4. Preview data
5. Confirm import

## Database Setup (Production)

### PostgreSQL with pgvector

#### 1. Install PostgreSQL 15+

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql-15

# macOS (Homebrew)
brew install postgresql@15
```

#### 2. Install pgvector Extension

```bash
# Clone pgvector
git clone https://github.com/pgvector/pgvector.git
cd pgvector

# Build and install
make
sudo make install
```

#### 3. Create Database

```sql
CREATE DATABASE marly_prod;
\c marly_prod

-- Enable pgvector
CREATE EXTENSION vector;
```

#### 4. Run Schema Migrations

```bash
# From project root
cd mock_data
psql -U postgres -d marly_prod -f schema.sql
psql -U postgres -d marly_prod -f seed.sql
```

## Environment Variables Reference

### Required
```env
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Supabase anon public key
DATABASE_URL=                     # PostgreSQL connection string
LLM_PROVIDER=                     # openai|anthropic|local|mock
```

### Optional (Provider-Specific)
```env
OPENAI_API_KEY=                   # OpenAI API key
ANTHROPIC_API_KEY=                # Anthropic API key
LOCAL_LLM_URL=                    # Local LLM endpoint
LOCAL_LLM_MODEL=                  # Model name
```

### Development
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Production
```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production
```

## Troubleshooting

### Build Errors

**Issue**: "Cannot find module '@/...'"
**Solution**: 
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Issue**: "Port 3000 is already in use"
**Solution**:
```bash
# Find and kill process
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Docker Issues

**Issue**: "Cannot connect to database"
**Solution**:
```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs db_mock

# Restart services
docker-compose restart
```

### API Connection Errors

**Issue**: "LLM Provider not available"
**Solution**:
1. Verify API key is correct
2. Check internet connection
3. Test connection in Settings
4. Check provider status page (OpenAI/Anthropic)

## Updating MARLY

### Pull Latest Changes

```bash
git pull origin main
cd web
npm install  # Install new dependencies
npm run build
```

### Database Migrations

```bash
# Check for new migration files in mock_data/
psql -U postgres -d your_db -f mock_data/migration_001.sql
```

## Security Best Practices

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Use environment-specific API keys** - Separate dev/prod keys
3. **Rotate API keys regularly** - Especially after team changes
4. **Enable HTTPS in production** - Use reverse proxy (nginx, CF)
5. **Restrict database access** - Firewall rules, VPC isolation

## Performance Optimization

### Production Checklist
- [ ] Enable output compression (gzip/brotli)
- [ ] Configure CDN for static assets
- [ ] Set up database connection pooling
- [ ] Enable Redis caching (optional)
- [ ] Monitor LLM token usage
- [ ] Set up error tracking (Sentry, LogRocket)

## Support & Resources

- **Documentation**: `/docs` folder
- **GitHub Issues**: Report bugs and feature requests
- **Community**: Discord/Slack channel (if available)
- **Email**: support@marly.ai (update with actual contact)

## Next Steps

After installation:
1. Complete Onboarding Wizard
2. Configure your LLM provider
3. Connect your first data source
4. Try the Chat interface with sample queries
5. Explore Data Hygiene (DDUP) features
6. Review Usage Analytics

Refer to `docs/INTEGRATION_GUIDE.md` for connecting external systems.
