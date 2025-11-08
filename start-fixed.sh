#!/bin/bash

# Fix for "too many open files" error on macOS

echo "🔧 Fixing file watcher limits..."

# Increase file descriptor limit
ulimit -n 4096

echo "✅ File limit increased to 4096"

# Check if watchman is installed
if ! command -v watchman &> /dev/null; then
    echo ""
    echo "⚠️  Watchman is not installed (optional but recommended)"
    echo ""
    echo "To install watchman for better file watching performance:"
    echo "  brew install watchman"
    echo ""
    echo "Or continue without it - the app will still work."
    echo ""
fi

echo "🚀 Starting Expo..."
echo ""

# Start expo
npm start
