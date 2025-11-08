# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Run on Your Platform
- Press `a` for Android
- Press `i` for iOS (macOS only)
- Press `w` for Web

## 📱 First Time Setup

### For Mobile (Easiest)
1. Install **Expo Go** on your phone:
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Run `npm start` in terminal

3. Scan the QR code with:
   - **Android**: Expo Go app
   - **iOS**: Camera app (will open in Expo Go)

### For Web
1. Run `npm start`
2. Press `w` or open http://localhost:19006 in browser

## 📝 Using the App

### Loading a Form Template
1. Click "New Form" on home screen
2. Select the `sample-form.json` file from the project folder
3. Start filling the form!

### Testing the Full Flow
1. **Create submission**: Fill and submit a form
2. **View reports**: Check "See All Reports" to see your submission
3. **View details**: Tap a submission to see full details
4. **Sync data**: Go to "Sync Data" to sync (requires Google setup)

## 🛠️ Common Commands

```bash
# Start development server
npm start

# Start with cache cleared
npx expo start -c

# Run on specific platform
npm run android
npm run ios
npm run web

# Install new dependencies
npm install

# Build for production (requires EAS account)
eas build --platform android
eas build --platform ios
```

## 📁 Project Files Overview

- `app/` - All screen components
- `services/` - Storage and sync logic
- `types/` - TypeScript types
- `sample-form.json` - Example form template
- `README.md` - Full documentation

## 🆘 Need Help?

**App won't start?**
```bash
npm install
npx expo start -c
```

**Can't see the app on your phone?**
- Make sure phone and computer are on same WiFi
- Make sure Expo Go is installed
- Try scanning the QR code again

**Want to customize the form?**
- Edit `sample-form.json`
- See README.md for JSON format details

## 📚 Learn More

See `README.md` for complete documentation including:
- Building production apps
- Google Drive sync setup
- Form template format
- Troubleshooting guide

---

Happy coding! 🎉
