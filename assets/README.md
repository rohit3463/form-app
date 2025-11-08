# Assets Directory

This directory contains app assets like icons and splash screens.

## Required Assets

When building for production, you'll need to add:

- `icon.png` - App icon (1024x1024px)
- `adaptive-icon.png` - Android adaptive icon (1024x1024px)
- `splash.png` - Splash screen (1242x2436px)
- `favicon.png` - Web favicon (48x48px or larger)

## Generating Assets

You can use online tools or create them manually:

1. **Icon Generator**: Use Expo's built-in tool or online services
2. **Splash Screen**: Create a branded loading screen

For development, Expo provides default placeholders.

## Quick Setup

You can generate all required assets using:

```bash
npx expo install expo-splash-screen expo-constants
```

Then use the Expo asset generator or create your own custom assets.
