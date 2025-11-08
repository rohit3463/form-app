# Form App - Offline Form Data Collection

A cross-platform mobile and web application built with React Native and Expo that enables offline form data collection with cloud synchronization capabilities.

## 🎯 Overview

This application allows users to:
- Load dynamic forms from JSON templates
- Fill forms offline without internet connectivity
- Store multiple form submissions locally
- View all collected data in a dashboard
- Sync data to Google Drive when online

The app works seamlessly on **Android**, **iOS**, and **Web** platforms.

## ✨ Features

### 📝 Dynamic Form System
- Load form templates from JSON files
- Support for multiple question types:
  - **Yes/No** questions
  - **Multiple Choice (MCQ)** - single selection
  - **Multi-select** questions - multiple selections
- Conditional text inputs based on selected options
- Progress tracking while filling forms

### 💾 Offline Storage
- **Android/iOS**: Uses AsyncStorage for native mobile platforms
- **Web**: Uses IndexedDB via localforage for browser storage
- All data persists locally without internet connection
- Automatic data persistence across app sessions

### 📊 Data Management
- Dashboard to view all form submissions
- Detailed view of individual submissions
- Track sync status for each submission
- See submission timestamps and answer details

### ☁️ Cloud Synchronization
- Check internet connectivity status
- Sync unsynced submissions to Google Drive
- Manual sync trigger (user-initiated)
- Track which submissions have been synced

## 🚀 Setup Instructions

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (will be installed as dependency)
- For iOS development: **Xcode** (macOS only)
- For Android development: **Android Studio**

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd form_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on your desired platform**
   
   You'll see a QR code and options in the terminal. Choose one:
   
   - **Android**: Press `a` or scan QR with Expo Go app
   - **iOS**: Press `i` or scan QR with Expo Go app (macOS only)
   - **Web**: Press `w` to open in browser

### Using Expo Go (Easiest for Testing)

1. Install Expo Go on your mobile device:
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)

2. Scan the QR code shown in terminal after running `npm start`

## 📱 Building for Production

### Android APK/AAB

1. **Install EAS CLI** (if not already installed)
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure the build**
   ```bash
   eas build:configure
   ```

4. **Build APK for local distribution**
   ```bash
   eas build --platform android --profile preview
   ```

5. **Build AAB for Play Store**
   ```bash
   eas build --platform android --profile production
   ```

The build will be available in your Expo account dashboard.

### iOS IPA

1. **Configure build** (requires Apple Developer account)
   ```bash
   eas build:configure
   ```

2. **Build for TestFlight/App Store**
   ```bash
   eas build --platform ios --profile production
   ```

3. **Build for simulator testing**
   ```bash
   eas build --platform ios --profile development
   ```

### Web Build

1. **Create production web build**
   ```bash
   npm run build:web
   # or
   expo export:web
   ```

2. **The build output will be in the `dist/` folder**

3. **Deploy to any static hosting service**:
   - **Netlify**: Drag and drop `dist` folder
   - **Vercel**: `vercel deploy dist`
   - **GitHub Pages**: Push to gh-pages branch
   - **Firebase Hosting**: `firebase deploy`

## 📋 Form Template Format

Create a JSON file with the following structure:

```json
{
  "title": "Your Form Title",
  "questions": [
    {
      "questionNumber": 1,
      "questionText": "Your question here?",
      "questionType": "yes/no",
      "options": [
        {
          "text": "Yes",
          "requiresInput": false
        },
        {
          "text": "No",
          "requiresInput": true,
          "inputPlaceholder": "Please explain why..."
        }
      ]
    }
  ]
}
```

### Question Types
- `"yes/no"` - Binary choice (single selection)
- `"mcq"` - Multiple choice (single selection)
- `"multiselect"` - Multiple selections allowed

### Options
Each option can have:
- `text` (required): The option text
- `requiresInput` (optional): If true, shows text input when selected
- `inputPlaceholder` (optional): Placeholder for the additional input

See `sample-form.json` for a complete example.

## ☁️ Google Drive Sync Configuration

To enable Google Drive synchronization:

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable Google Drive API

2. **Create OAuth 2.0 Credentials**
   - Go to Credentials section
   - Create OAuth 2.0 Client IDs for:
     - Web application
     - iOS application
     - Android application

3. **Update the app configuration**
   
   Edit `services/googleDrive.ts` and replace:
   ```typescript
   const GOOGLE_CLIENT_ID_WEB = 'YOUR_WEB_CLIENT_ID';
   const GOOGLE_CLIENT_ID_IOS = 'YOUR_IOS_CLIENT_ID';
   const GOOGLE_CLIENT_ID_ANDROID = 'YOUR_ANDROID_CLIENT_ID';
   ```

4. **Add redirect URIs in Google Console**
   - Web: `http://localhost:19006` (for development)
   - iOS: `formapp://` 
   - Android: `formapp://`

## 🗂️ Project Structure

```
form_app/
├── app/                    # App screens (Expo Router)
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Home/Menu screen
│   ├── new-form.tsx       # Form filling screen
│   ├── reports.tsx        # All submissions list
│   ├── report-detail.tsx  # Individual submission view
│   └── sync.tsx           # Sync to Google Drive
├── services/              # Business logic
│   ├── storage.ts         # Local storage service
│   └── googleDrive.ts     # Google Drive sync service
├── types/                 # TypeScript type definitions
│   └── form.ts            # Form-related types
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── sample-form.json       # Example form template
└── README.md             # This file
```

## 🎮 How to Use the App

### 1. Create a New Form Submission

1. From the home screen, tap **"New Form"**
2. On first use, select a JSON form template file
3. Answer each question by selecting options
4. If an option requires additional input, a text field will appear
5. Use **Next** to proceed or **Previous** to go back
6. Tap **Submit** on the last question to save

### 2. View All Reports

1. From the home screen, tap **"See All Reports"**
2. Browse all submitted forms
3. Tap any submission to view details
4. See sync status (✓ Synced or ⊗ Not Synced)

### 3. Sync Data to Cloud

1. From the home screen, tap **"Sync Data"**
2. App will check internet connectivity
3. View sync statistics
4. Tap the sync button to upload unsynced submissions
5. (Requires Google OAuth configuration)

## 🔧 Development Tips

### Running Locally

```bash
# Start development server
npm start

# Run on specific platform
npm run android
npm run ios
npm run web

# Clear cache if needed
npx expo start -c
```

### Debugging

- **React Native Debugger**: Use Flipper or React Native Debugger
- **Web**: Use browser DevTools (F12)
- **Console logs**: Check terminal or platform-specific logs

### Testing on Physical Devices

- Install Expo Go app on your device
- Ensure device is on the same WiFi network
- Scan QR code from terminal

## 📦 Dependencies

Key packages used:
- **expo** - React Native framework
- **expo-router** - File-based routing
- **@react-native-async-storage/async-storage** - Mobile storage
- **localforage** - Web IndexedDB storage
- **expo-document-picker** - File picker for JSON
- **expo-file-system** - File system access
- **@react-native-community/netinfo** - Network status
- **expo-auth-session** - OAuth authentication

## 🐛 Troubleshooting

### Common Issues

**"Unable to resolve module"**
```bash
npm install
npx expo start -c
```

**Android build fails**
- Ensure Android Studio is installed
- Check Java JDK version (11 recommended)
- Clear Gradle cache: `cd android && ./gradlew clean`

**iOS build fails**
- Ensure Xcode is installed (macOS only)
- Run: `npx pod-install`
- Check iOS version compatibility

**Form not loading**
- Verify JSON format is correct
- Check console for error messages
- Ensure all required fields are present

## 📄 License

This project is open source and available for modification and distribution.

## 🤝 Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

## 📞 Support

For issues and questions:
- Check the troubleshooting section
- Review Expo documentation: https://docs.expo.dev
- React Native documentation: https://reactnative.dev

---

**Built with ❤️ using React Native and Expo**
