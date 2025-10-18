# EventsPlanner 📅

A React Native application for discovering and sharing events with your circle of friends and loved ones, powered by AI.

## Overview

EventsPlanner helps users create circles of friends and family, describe their interests, select locations, and discover events curated by AI based on their preferences.

## Features

✅ **Complete User Flow**
- Authentication (Email/Password + Google OAuth UI)
- Circle creation and member management
- AI-powered interest analysis (simulated)
- Location search and selection
- Events feed with curated recommendations

✅ **Modern Tech Stack**
- React Native 0.82
- TypeScript
- React Navigation (Native Stack)
- Clean, iOS-style UI design

✅ **Ready for Backend Integration**
- All API integration points documented
- Backend placeholders with TODO comments
- Mock data for UI testing

---

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Project Documentation

- **[SETUP_COMPLETE.md](SETUP_COMPLETE.md)** - Next steps to run the app
- **[QUICK_START.md](QUICK_START.md)** - Get up and running quickly
- **[ANDROID_EMULATOR_GUIDE.md](ANDROID_EMULATOR_GUIDE.md)** - Android setup (with/without Android Studio)
- **[IOS_SETUP_GUIDE.md](IOS_SETUP_GUIDE.md)** - iOS setup (Xcode required)
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Complete project documentation
- **[API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md)** - Backend integration details
- **[USER_FLOW.md](USER_FLOW.md)** - Visual flowcharts and user journeys
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and fixes
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Feature summary

# Troubleshooting

**CocoaPods Issues?** This project requires CocoaPods 1.15+. If you have an older version, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for upgrade instructions, or use Android for development.

For other issues, see the [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Project Structure

```
EventsPlanner/
├── src/
│   ├── components/          # Reusable UI components
│   ├── navigation/          # Navigation configuration
│   ├── screens/             # All app screens (5 total)
│   │   ├── AuthScreen.tsx
│   │   ├── CreateCircleScreen.tsx
│   │   ├── SelectInterestsScreen.tsx
│   │   ├── SelectLocationsScreen.tsx
│   │   └── HomeScreen.tsx
│   └── types/              # TypeScript type definitions
└── App.tsx                  # App entry point
```

# Backend Integration

All backend integration points are marked with `// TODO:` comments. See [API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md) for complete API specifications and example code.

**Services Needed:**
1. Authentication Service (OAuth + email/password)
2. Circle Management API
3. AI/NLP Service for interest analysis
4. Location Service (geocoding/search)
5. Events Discovery AI Agent

# Learn More

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - overview and environment setup.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - guided tour of React Native basics.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - GitHub repository.

---

**Built with React Native & TypeScript** 🚀
