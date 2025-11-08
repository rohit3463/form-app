#!/bin/bash

# Script to generate placeholder assets for development

echo "🎨 Generating placeholder assets..."

# Create assets directory if it doesn't exist
mkdir -p assets

# Function to create a colored PNG placeholder
create_placeholder() {
    local size=$1
    local name=$2
    local color=$3
    
    # This creates a simple colored square using ImageMagick
    # If ImageMagick is not installed, this will be skipped
    if command -v convert &> /dev/null; then
        convert -size ${size}x${size} xc:${color} "assets/${name}.png"
        echo "✓ Created assets/${name}.png (${size}x${size})"
    fi
}

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "⚠️  ImageMagick not found. Please install it to generate assets:"
    echo "   macOS: brew install imagemagick"
    echo "   Ubuntu/Debian: sudo apt-get install imagemagick"
    echo ""
    echo "📝 For now, you can:"
    echo "   1. Use Expo's default assets (no action needed)"
    echo "   2. Manually create assets in the assets/ folder"
    echo "   3. Use online tools like: https://www.appicon.co/"
    exit 0
fi

# Generate assets
create_placeholder 1024 "icon" "#4A90E2"
create_placeholder 1024 "adaptive-icon" "#4A90E2"
create_placeholder 1242 "splash" "#FFFFFF"
create_placeholder 48 "favicon" "#4A90E2"

echo ""
echo "✅ Asset generation complete!"
echo ""
echo "📝 Note: These are placeholder assets for development."
echo "   For production, replace with professional designs."
