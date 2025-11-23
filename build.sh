#!/bin/bash

# Build script for AI Super Copy Extension

echo "🔨 Building AI Super Copy Extension..."

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Build with Vite
echo "⚙️  Running Vite build..."
npm run build

# Copy static files to dist
echo "📁 Copying static files..."
cp extension/manifest.json dist/
cp extension/contentScript.js dist/
cp extension/background.js dist/
cp extension/*.svg dist/ 2>/dev/null || true
cp extension/*.png dist/ 2>/dev/null || true

# Convert SVG icons to PNG (requires imagemagick - optional)
if command -v convert &> /dev/null; then
  echo "🎨 Converting SVG icons to PNG..."
  convert extension/icon128.png.svg dist/icon128.png 2>/dev/null || true
  convert extension/icon48.png.svg dist/icon48.png 2>/dev/null || true
  convert extension/icon16.png.svg dist/icon16.png 2>/dev/null || true
else
  echo "⚠️  ImageMagick not found - skipping PNG conversion"
  echo "   SVG icons will be used (or provide your own PNG icons)"
  # Rename SVG files to PNG for Chrome
  cp extension/icon128.png.svg dist/icon128.png 2>/dev/null || true
  cp extension/icon48.png.svg dist/icon48.png 2>/dev/null || true
  cp extension/icon16.png.svg dist/icon16.png 2>/dev/null || true
fi

echo "✅ Build complete!"
echo ""
echo "📦 Extension is ready in: dist/"
echo ""
echo "To load in Chrome:"
echo "1. Go to chrome://extensions/"
echo "2. Enable Developer mode"
echo "3. Click 'Load unpacked'"
echo "4. Select the 'dist/' folder"
