# Running Android Web Studio on Termux

This project has been optimized for Termux with minimal dependencies. Follow these steps to get it running.

## Prerequisites

1. **Install Termux** from F-Droid or GitHub Releases
2. **Update packages**:
   ```bash
   apt update && apt upgrade
   ```

3. **Install Node.js** (LTS or v22+):
   ```bash
   apt install nodejs npm
   ```

4. **Verify installation**:
   ```bash
   node --version
   npm --version
   ```

## Quick Start

### 1. Clone/Navigate to the project
```bash
cd /path/to/android-web-studio
```

### 2. Install dependencies (takes ~1-2 minutes)
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

This will start a local dev server. Look for output like:
```
VITE v8.0.16  ready in XXX ms

➜  Local:   http://localhost:5173/
```

### 4. Access the app
Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Development Commands

- **Development server**: `npm run dev`
- **Build for production**: `npm run build`
- **Preview build**: `npm run preview`
- **Lint code**: `npm run lint`
- **Format code**: `npm run format`

## Troubleshooting

### Port Already in Use
If port 5173 is already in use, the dev server will try the next available port (5174, 5175, etc.)

### Memory Issues
If you encounter memory errors, Termux may be running low on RAM. Try:
- Closing other apps
- Using `npm ci` instead of `npm install` for faster installs
- Building with `npm run build:dev` for smaller optimization

### Node Version Issues
If you get module errors, ensure you have Node v18+:
```bash
node --version
# If needed, upgrade Node:
apt install --upgrade nodejs npm
```

## Project Structure

```
src/
├── components/
│   ├── android-phone.tsx    # Main Android phone mockup
│   └── icons.tsx            # Inline SVG icons (35 total)
├── routes/
│   ├── __root.tsx           # Root layout
│   └── index.tsx            # Home page
├── styles.css              # Plain CSS (replaces Tailwind)
└── router.tsx              # Router configuration
```

## Why This Works on Termux

- **Minimal dependencies**: Only 9 core npm packages (vs 52 before)
- **No heavy frameworks**: Plain CSS instead of Tailwind build system
- **Inline icons**: 35 SVG icons embedded directly (no runtime library)
- **TanStack focus**: Lightweight routing and data fetching
- **Fast installation**: ~1-2 minutes vs 8-10 minutes originally

## Storage Usage

- **node_modules**: ~50-70MB (was 250MB)
- **Full project**: ~100MB including source
- **Build output**: ~150KB

This fits comfortably on even modest Termux storage allocations.

## Performance Notes

- First load may take a few seconds on older phones
- Hot Module Replacement (HMR) works for faster dev iterations
- Build time: ~2-3 seconds
- App runs smoothly on most Android devices

## Next Steps

1. Explore the Android phone mockup by clicking apps
2. Modify `src/components/android-phone.tsx` to customize behavior
3. Update the status bar, notification shade, and app drawer as needed
4. Use `npm run build` to create optimized production builds

Enjoy building on Termux!
