# ICEBURG Multi-Mac Sync Strategy

## Overview
This document outlines how to manage ICEBURG across two Mac systems:
- **Mac (deshonjackson)**: Development and configuration
- **Mac Mini (jackdanger)**: Production deployment

## Current Issues Identified

### 1. User Account Conflicts
- **Mac**: `deshonjackson` user
- **Mac Mini**: `jackdanger` user
- **Problem**: Path references hardcoded to specific user directories

### 2. Cursor Cache Issues
- **Problem**: Cursor deleted cache on Mac Mini after download
- **Impact**: Broken virtual environments and dependencies

### 3. File Ownership Issues
- **Problem**: Files owned by different users
- **Impact**: Permission conflicts and access issues

## Solution Strategy

### Phase 1: Fix Mac Mini Issues (IMMEDIATE)

**On Mac Mini (as jackdanger user):**

1. **Run the fix script:**
   ```bash
   cd /Users/jackdanger/Desktop/Projects/iceburg
   ./fix_macmini_issues.sh
   ```

2. **Activate ICEBURG:**
   ```bash
   ./macmini_activation_script.sh
   ```

3. **Test functionality:**
   ```bash
   python -m src.iceburg.protocol "Test ICEBURG on Mac Mini"
   ```

### Phase 2: Sync Strategy (ONGOING)

#### Option A: Git-Based Sync (RECOMMENDED)

**On Mac (deshonjackson):**
```bash
cd /Users/deshonjackson/Desktop/Projects/iceburg
git add .
git commit -m "Sync ICEBURG configuration and fixes"
git push
```

**On Mac Mini (jackdanger):**
```bash
cd /Users/jackdanger/Desktop/Projects/iceburg
git pull
# Run user-specific fixes if needed
./fix_macmini_issues.sh
```

#### Option B: iCloud Sync (Alternative)

1. **Enable iCloud Drive** for ICEBURG folder
2. **Wait for sync completion** on both systems
3. **Run user-specific fixes** on each system

### Phase 3: Configuration Management

#### Mac-Specific Configurations

**Mac (deshonjackson) - Development:**
- Use `.env` (current configuration)
- Development mode enabled
- All experimental features active

**Mac Mini (jackdanger) - Production:**
- Use `macmini_config.env` (copied to `.env`)
- Production mode enabled
- Safety features prioritized

#### Environment Variables by System

**Mac (deshonjackson):**
```bash
ICEBURG_USER=deshonjackson
ICEBURG_HOME=/Users/deshonjackson
ICEBURG_DATA_DIR=/Users/deshonjackson/Desktop/Projects/iceburg/data
```

**Mac Mini (jackdanger):**
```bash
ICEBURG_USER=jackdanger
ICEBURG_HOME=/Users/jackdanger
ICEBURG_DATA_DIR=/Users/jackdanger/Desktop/Projects/iceburg/data
```

## File Structure

```
ICEBURG/
├── .env                          # Mac (deshonjackson) configuration
├── macmini_config.env           # Mac Mini (jackdanger) configuration
├── fix_macmini_issues.sh        # Mac Mini fix script
├── macmini_activation_script.sh # Mac Mini activation script
├── icberg_activation_script.sh  # Mac activation script
└── ICEBURG_SYNC_STRATEGY.md     # This document
```

## Deployment Workflow

### 1. Development on Mac (deshonjackson)
```bash
# Make changes to ICEBURG
# Test functionality
# Commit changes
git add .
git commit -m "Feature: [description]"
git push
```

### 2. Deploy to Mac Mini (jackdanger)
```bash
# Pull latest changes
git pull

# Run user-specific fixes
./fix_macmini_issues.sh

# Activate ICEBURG
./macmini_activation_script.sh

# Test deployment
python -m src.iceburg.protocol "Test deployment"
```

## Troubleshooting

### Common Issues

1. **Permission Denied**
   ```bash
   sudo chown -R jackdanger:staff /Users/jackdanger/Desktop/Projects/iceburg/
   ```

2. **Path Not Found**
   ```bash
   # Update paths in configuration files
   sed -i '' 's|/Users/deshonjackson|/Users/jackdanger|g' .env
   ```

3. **Virtual Environment Issues**
   ```bash
   rm -rf .venv
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

4. **Ollama Models Missing**
   ```bash
   ollama pull llama3.1:8b
   ollama pull mistral:7b-instruct
   ollama pull llama3:70b-instruct
   ollama pull nomic-embed-text
   ```

### Verification Commands

**Check ICEBURG status:**
```bash
python -c "from src.iceburg.config import load_config; print(load_config())"
```

**Check Ollama status:**
```bash
curl -s http://localhost:11434/api/tags
```

**Check file ownership:**
```bash
ls -la /Users/jackdanger/Desktop/Projects/iceburg/
```

## Best Practices

1. **Always run user-specific fixes** after syncing
2. **Test functionality** on both systems after changes
3. **Keep configurations separate** for each system
4. **Monitor file ownership** and permissions
5. **Use git for code sync**, not iCloud for critical files

## Emergency Recovery

If ICEBURG becomes completely broken on Mac Mini:

1. **Fresh clone:**
   ```bash
   cd /Users/jackdanger/Desktop/Projects/
   rm -rf iceburg
   git clone [repository-url] iceburg
   cd iceburg
   ```

2. **Run fix script:**
   ```bash
   ./fix_macmini_issues.sh
   ```

3. **Activate ICEBURG:**
   ```bash
   ./macmini_activation_script.sh
   ```

## Status Monitoring

**Mac (deshonjackson):**
- Development environment
- Configuration management
- Code synchronization

**Mac Mini (jackdanger):**
- Production deployment
- Autonomous operation
- Performance monitoring

Both systems should maintain the same ICEBURG capabilities but with user-specific configurations and paths.
