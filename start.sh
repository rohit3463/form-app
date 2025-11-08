#!/bin/bash

# Form App - Quick Start Script

echo "🚀 Form App - Quick Start"
echo "=========================="
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🎯 What would you like to do?"
echo ""
echo "1) Start development server (then choose platform)"
echo "2) Start for Web"
echo "3) Start for Android"
echo "4) Start for iOS (macOS only)"
echo "5) Clear cache and start"
echo "6) View documentation"
echo "7) Exit"
echo ""
read -p "Enter your choice (1-7): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Starting development server..."
        echo "After it starts, press:"
        echo "  - 'w' for Web"
        echo "  - 'a' for Android"
        echo "  - 'i' for iOS"
        echo ""
        npm start
        ;;
    2)
        echo ""
        echo "🌐 Starting for Web..."
        npm run web
        ;;
    3)
        echo ""
        echo "📱 Starting for Android..."
        npm run android
        ;;
    4)
        echo ""
        echo "📱 Starting for iOS..."
        npm run ios
        ;;
    5)
        echo ""
        echo "🧹 Clearing cache and starting..."
        npx expo start -c
        ;;
    6)
        echo ""
        echo "📚 Documentation Files:"
        echo "  - README.md - Complete documentation"
        echo "  - QUICKSTART.md - Quick start guide"
        echo "  - SETUP_COMPLETE.md - Setup summary"
        echo "  - INSTALLATION.md - What was created"
        echo ""
        echo "Opening README.md..."
        if command -v open &> /dev/null; then
            open README.md
        elif command -v xdg-open &> /dev/null; then
            xdg-open README.md
        else
            cat README.md | less
        fi
        ;;
    7)
        echo ""
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo ""
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac
