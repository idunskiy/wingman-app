# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- **For iOS**: CocoaPods 1.15+ required (see TROUBLESHOOTING.md if you have an older version)
- **For Android**:
  - Android Studio and Android SDK
  - **Java 17+** (Gradle 9 requires JDK 17 or higher)

### Important: Java 17 Setup for Android

The Android build requires Java 17+. Add this to your shell profile (`~/.zshrc` or `~/.bash_profile`):

```bash
# Java 17 for React Native Android builds
export JAVA_HOME=/usr/local/opt/openjdk@17
export PATH="/usr/local/opt/openjdk@17/bin:$PATH"
```

Then reload your shell:
```bash
source ~/.zshrc  # or source ~/.bash_profile
```

If you don't have Java 17:
```bash
brew install openjdk@17
```

Verify Java version:
```bash
java -version  # Should show 17.x.x
```

## Running the App

### Install Dependencies
```bash
npm install
```

### Run on iOS

**Note**: Requires CocoaPods 1.15+. If you encounter pod install errors, see [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

```bash
# Install iOS dependencies
cd ios
pod install
cd ..

# Start the app
npm run ios
```

### Run on Android

**Important**: Make sure Java 17 is configured (see Prerequisites above).

```bash
# Option 1: Use the provided script (automatically sets Java 17)
./run-android.sh

# Option 2: Run directly (requires Java 17 in your PATH)
npm run android
```

**Note**: You'll need an Android emulator running or a device connected. If you see "No emulators found", start one from Android Studio first.

## Testing the Flow

1. **Start at Auth Screen**
   - Enter any email/password or click "Continue with Google"
   - Both will navigate you to the next screen

2. **Create Your Circle**
   - Enter a circle name (e.g., "My Friends")
   - Add member emails (optional)
   - Click "Continue"

3. **Select Interests**
   - Describe your interests in the text area
   - Click "Analyze My Interests" (simulates AI processing)
   - Review suggested categories
   - Click "Continue"

4. **Select Locations**
   - Search for locations (e.g., "New York")
   - Tap locations to add them
   - Click "Start Discovering Events"

5. **Browse Events**
   - View curated event cards
   - Pull down to refresh
   - Tap "Interested" on events you like

## Key Features

- **Complete Navigation Flow**: All screens connected with proper navigation
- **Mock Data**: Sample data for testing UI/UX
- **Backend Placeholders**: Console logs and TODOs mark where backend calls should go
- **TypeScript**: Full type safety throughout the app
- **Responsive Design**: Works on different screen sizes

## Development Notes

- All backend integrations are marked with `// TODO:` comments
- Console logs show what data would be sent to backend
- Mock delays simulate network requests
- No actual API calls are made
