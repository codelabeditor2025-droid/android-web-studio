# Termux Quick Command Reference

## Initial Setup (First Time)

```bash
# Install/update Node.js
apt update && apt install -y nodejs npm

# Verify installation
node --version    # Should be v18+ 
npm --version     # Should be v9+

# Navigate to project
cd /path/to/android-web-studio

# Install dependencies (takes 1-2 minutes)
npm install

# Start development server
npm run dev
```

## Common Development Commands

### Development Server
```bash
# Start dev server
npm run dev

# Dev server will output:
# ➜  Local:   http://localhost:5173/
# Open this URL in your browser
```

### Building & Testing
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Check for lint errors
npm run lint

# Auto-format code
npm run format
```

## Troubleshooting Commands

### Clear Cache & Reinstall
```bash
# Remove node_modules and package lock
rm -rf node_modules package-lock.json

# Clean npm cache
npm cache clean --force

# Fresh install
npm install
```

### Check System Info
```bash
# Check Node version
node --version

# Check npm version
npm --version

# Check available disk space
df -h

# Check memory usage
free -h

# Check current directory
pwd

# List files in current directory
ls -la
```

### Port Management
```bash
# If port 5173 is in use, the dev server will try 5174, 5175, etc.
# To use a specific port:
npm run dev -- --port 3000

# Kill process using port 5173 (if needed)
# Note: Get process ID first, then kill it
# This is rarely needed - just use a different port
```

### Environment Variables
```bash
# View all environment variables
env

# Set temporary environment variable
export DEBUG=true npm run dev

# Set permanent environment variable (add to ~/.bashrc)
# nano ~/.bashrc
# Add: export VARIABLE_NAME="value"
# Then: source ~/.bashrc
```

## Performance Optimization

### For Slow Devices
```bash
# Use --no-optional to skip optional dependencies
npm install --no-optional

# Use --legacy-peer-deps if peer dependency issues occur
npm install --legacy-peer-deps

# Build with minimal optimization (faster)
npm run build:dev
```

### For Memory Issues
```bash
# Increase Node memory limit
node --max-old-space-size=1024 --experimental-modules ./node_modules/.bin/vite build

# Or set environment variable
export NODE_OPTIONS="--max-old-space-size=512"
npm run build
```

## File Management

### Navigate Directories
```bash
# Go to home directory
cd ~

# Go to previous directory
cd -

# Go up one directory
cd ..

# Go to project root
cd /path/to/android-web-studio

# Show current directory path
pwd
```

### View/Edit Files
```bash
# View file contents
cat filename

# View first 20 lines
head -20 filename

# View last 20 lines
tail -20 filename

# Search in files
grep "search_term" filename

# Edit with nano
nano filename

# Edit with vi
vi filename
```

### Permissions
```bash
# Make file executable
chmod +x filename

# Make script runnable
chmod +x ./scripts/myscript.sh
```

## Git Operations (if cloned from repo)

```bash
# Check git status
git status

# View commit log
git log --oneline -10

# Create new branch
git checkout -b feature/my-feature

# Switch branch
git checkout branch-name

# Stage changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to remote
git push origin branch-name

# Pull latest changes
git pull origin main
```

## Network/Connectivity

### For Connection Issues
```bash
# Test internet connection
curl https://www.google.com

# Check DNS
nslookup google.com

# Test npm registry
npm ping

# Change npm registry (if default is slow)
npm config set registry https://registry.npmmirror.com
```

## Debugging

### Check Logs
```bash
# View npm debug logs
cat ~/.npm/_logs/

# View recent npm errors
npm list --all 2>&1 | head -50

# Run with verbose logging
npm install --verbose
```

### Verify Setup
```bash
# Verify Node installation
node -e "console.log(process.version)"

# Verify npm installation
npm -v

# Check npm cache
npm cache verify

# List installed packages
npm list

# List global packages
npm list -g

# Check outdated packages
npm outdated
```

## Useful Aliases (Optional)

Add to ~/.bashrc for shortcuts:
```bash
alias nid="npm install --save-dev"
alias ni="npm install"
alias nb="npm run build"
alias nd="npm run dev"
alias nl="npm run lint"
alias nf="npm run format"
alias ngs="npm run build && npm run preview"
```

Then use:
```bash
# After adding aliases to ~/.bashrc
source ~/.bashrc

# Now you can use shortcuts
nd          # npm run dev
nb          # npm run build
nl          # npm run lint
nf          # npm run format
```

## Regular Maintenance

### Weekly
```bash
# Update npm
npm install -g npm@latest

# Check for outdated packages
npm outdated

# Audit for vulnerabilities
npm audit
```

### Monthly
```bash
# Update all packages to latest compatible version
npm update

# Full clean audit
npm audit fix

# Update Node.js (from apt)
apt update && apt upgrade nodejs npm
```

## Emergency Recovery

### If npm stops working
```bash
# Reinstall npm
npm install -g npm@latest

# Or from apt
apt remove npm
apt install npm
```

### If node_modules are corrupted
```bash
# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Reset npm configuration
```bash
# Back up current config
cp ~/.npmrc ~/.npmrc.backup

# Reset to defaults
npm config reset

# Restore if needed
cp ~/.npmrc.backup ~/.npmrc
```

## Pro Tips

1. **Use `npm ci`** instead of `npm install` in CI/production for exact versions
   ```bash
   npm ci
   ```

2. **Check disk space** before installing large projects
   ```bash
   df -h
   ```

3. **Run dev server in background**
   ```bash
   npm run dev &
   ```

4. **Kill background process**
   ```bash
   jobs           # List background jobs
   kill %1        # Kill job 1
   ```

5. **Save bandwidth with shallow clones**
   ```bash
   git clone --depth 1 <repo-url>
   ```

6. **Use `npx`** to run commands without installing globally
   ```bash
   npx create-vite@latest my-app
   ```

7. **Access dev server from another device**
   - Get your device IP: `hostname -I` or `ifconfig`
   - Access from another device: `http://YOUR_IP:5173`

## Performance Metrics

Check performance during development:
```bash
# Time a build
time npm run build

# Monitor resource usage
top                    # CPU/Memory
iotop                  # Disk I/O
nethogs                # Network

# Check Node process size
ps aux | grep node
```

## Getting Help

```bash
# npm help
npm help

# npm command help
npm help install

# Show npm version and system info
npm version

# Check Node version
node --version

# Official docs
# https://docs.npmjs.com/
# https://nodejs.org/docs/
```

---

**Quick Start for Termux Users:**
```bash
apt update && apt install -y nodejs npm
cd /path/to/android-web-studio
npm install
npm run dev
# Open http://localhost:5173 in your browser
```

That's it! Your optimized Android Web Studio is now running on Termux.
