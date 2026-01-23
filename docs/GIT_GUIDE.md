# Git Setup and Push Guide

## Initial Setup

### 1. Initialize Git Repository

If not already initialized:

```bash
cd x:/Marly-cik
git init
```

### 2. Configure Git (First Time Only)

```bash
# Set your name and email
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default branch name to main
git config --global init.defaultBranch main
```

### 3. Verify .gitignore

Ensure `.gitignore` is in the root directory and contains:

```
# Key files to ignore
.env
.env.local
node_modules/
.next/
*.log
```

**IMPORTANT**: Never commit `.env` files or API keys!

## Creating a GitHub Repository

### Option 1: Via GitHub Website

1. Go to [GitHub](https://github.com/) and sign in
2. Click the **+** button (top right) → **New repository**
3. Repository name: `marly` (or your preferred name)
4. Description: "AI-Powered Data Intelligence Platform"
5. Visibility: **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **Create repository**

### Option 2: Via GitHub CLI

```bash
# Install GitHub CLI first: https://cli.github.com/

# Login
gh auth login

# Create repository
gh repo create marly --public --source=. --remote=origin --description="AI-Powered Data Intelligence Platform"
```

## Pushing Code toGitHub

### First-Time Push

```bash
# 1. Navigate to project directory
cd x:/Marly-cik

# 2. Add all files to staging
git add .

# 3. Create first commit
git commit -m "Initial commit: MARLY AI Platform

- Complete Next.js application with App Router
- LLM integration (OpenAI, Anthropic, Local, Mock)
- RAG pipeline with Knowledge Engine
- Onboarding wizard and settings management
- Usage monitoring and analytics
- Data connection wizard (PostgreSQL, BigQuery, CSV)
- AI-powered deduplication (DDUP)
- Comprehensive documentation
- Docker deployment setup"

# 4. Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/marly.git

# 5. Push to GitHub
git branch -M main
git push -u origin main
```

### Subsequent Pushes

After making changes:

```bash
# 1. Check status
git status

# 2. Add specific files or all changes
git add .
# OR
git add path/to/specific/file

# 3. Commit with descriptive message
git commit -m "Add feature: Real-time chat streaming"

# 4. Push to GitHub
git push
```

## Branch Workflow (Recommended)

### Feature Development

```bash
# 1. Create feature branch
git checkout -b feature/chart-export

# 2. Make changes and commit
git add .
git commit -m "Add chart export functionality"

# 3. Push branch to GitHub
git push -u origin feature/chart-export

# 4. Create Pull Request on GitHub
# (Use GitHub website to create PR from your branch to main)

# 5. After PR is merged, update local main
git checkout main
git pull origin main

# 6. Delete feature branch (optional)
git branch -d feature/chart-export
git push origin --delete feature/chart-export
```

### Bug Fixes

```bash
#Create bug fix branch
git checkout -b fix/connection-timeout

# Make fix and commit
git add .
git commit -m "Fix: Increase database connection timeout to 30s"

# Push and create PR
git push -u origin fix/connection-timeout
```

## Best Practices

### Commit Messages

**Good**:
```
Add usage monitor component with token tracking
Fix: Resolve 404 error on dashboard refresh
Refactor: Extract LLM provider logic to factory pattern
Docs: Update setup guide with Docker instructions
```

**Bad**:
```
update stuff
fix bug
changes
wip
```

### Commit Often

- Commit logical units of work
- Don't wait until end of day to commit
- Each commit should be deployable (if possible)

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Test additions

Example: `feature/slack-integration`, `fix/memory-leak`, `docs/api-reference`

## Sensitive Data Protection

### Before First Push - Verify No Secrets

```bash
# Check for accidentally staged secrets
git diff --staged | grep -i "api_key\|secret\|password"

# If found, unstage the file
git reset path/to/file.env
```

### If You Accidentally Committed Secrets

```bash
# Remove from last commit (if not pushed)
git reset HEAD~1
git add .gitignore
git commit -m "Add .gitignore"
git add .
git commit -m "Your actual commit message"

# If already pushed (CRITICAL)
# 1. Rotate all exposed API keys immediately!
# 2. Use git-filter-repo to remove from history
# 3. Force push (⚠️ breaks history for collaborators)
```

**Prevention**: Always check `.gitignore` includes `.env*` before first commit.

## Common Git Commands

### Status & Info

```bash
git status                  # Check current state
git log --oneline           # View commit history
git remote -v               # View remote URLs
git diff                    # See unstaged changes
```

### Undoing Changes

```bash
git checkout -- file.txt    # Discard changes in file
git reset HEAD file.txt     # Unstage file
git commit --amend          # Modify last commit message
git reset --soft HEAD~1     # Undo last commit, keep changes
```

### Syncing

```bash
git fetch origin            # Download changes (don't merge)
git pull origin main        # Download and merge changes
git push origin main        # Upload commits
```

## GitHub Repository Settings

After pushing, configure your repository:

### 1. Add Topics

Repository → Settings → Topics:
- `nextjs`
- `ai`
- `llm`
- `data-analytics`
- `rag`
- `typescript`
- `postgresql`

### 2. Enable Actions (if using CI/CD)

Settings → Actions → General:
- Allow all actions and reusable workflows

### 3. Branch Protection (Optional)

Settings → Branches → Add rule:
- Branch name pattern: `main`
- Require pull request reviews before merging
- Require status checks to pass

### 4. Secrets (for CI/CD)

Settings → Secrets and variables → Actions → New repository secret:

Add secrets for automated deployments:
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

## Collaborating with Others

### Adding Collaborators

Repository → Settings → Collaborators → Add people

### Cloning for Contributors

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/marly.git
cd marly

# Install dependencies and setup
cd web
npm install
cp .env.example .env
# Edit .env with their own API keys
npm run dev
```

## Continuous Integration (GitHub Actions)

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: |
          cd web
          npm ci
          
      - name: Lint
        run: |
          cd web
          npm run lint
          
      - name: Build
        run: |
          cd web
          npm run build
        env:
          LLM_PROVIDER: mock
```

## Troubleshooting

### "Permission denied (publickey)"

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add to GitHub
# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub Settings → SSH and GPG keys
```

### "Failed to push some refs"

```bash
# Pull first to merge remote changes
git pull --rebase origin main
git push
```

### Large File Error

```bash
# Remove large file from history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch path/to/large/file" \
  --prune-empty --tag-name-filter cat -- --all

# Or use Git LFS for large files
git lfs install
git lfs track "*.psd"
git add .gitattributes
```

## Next Steps

After pushing to GitHub:

1. ✅ Add README badges (build status, license, version)
2. ✅ Create CONTRIBUTING.md guide
3. ✅ Add LICENSE file (MIT recommended)
4. ✅ Set up GitHub Pages for documentation (optional)
5. ✅ Configure automated deployments (Vercel/Netlify)
6. ✅ Add issue templates
7. ✅ Create project board for task tracking

## Resources

- [GitHub Guides](https://guides.github.com/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

**Ready to push your code!** 🚀

Follow the "First-Time Push" section above to get started.
