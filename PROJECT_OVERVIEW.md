# EventsPlanner - React Native App

A React Native application for discovering and sharing events with your circle of friends and loved ones.

## Project Structure

```
EventsPlanner/
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx          # Main navigation configuration
│   ├── screens/
│   │   ├── AuthScreen.tsx            # Sign in/Sign up screen with OAuth
│   │   ├── CreateCircleScreen.tsx    # Create circle and add members
│   │   ├── SelectInterestsScreen.tsx # Describe interests for AI processing
│   │   ├── SelectLocationsScreen.tsx # Select locations for events
│   │   └── HomeScreen.tsx            # Events feed/discovery screen
│   └── types/
│       └── index.ts                  # TypeScript type definitions
└── App.tsx                           # App entry point
```

## User Flow

1. **Authentication** (`AuthScreen`)
   - Email/password sign in or sign up
   - Google OAuth integration (placeholder)
   - After auth → Navigate to Create Circle

2. **Create Circle** (`CreateCircleScreen`)
   - Name the circle
   - Add members by email
   - Can skip adding members initially
   - After completion → Navigate to Select Interests

3. **Select Interests** (`SelectInterestsScreen`)
   - Free text input for describing interests
   - "Analyze" button triggers AI processing (simulated)
   - Shows suggested event categories
   - After completion → Navigate to Select Locations

4. **Select Locations** (`SelectLocationsScreen`)
   - Search and select locations
   - Multiple locations can be added
   - After completion → Navigate to Home

5. **Home/Events Feed** (`HomeScreen`)
   - Displays curated events based on interests and locations
   - Cards show event details
   - Pull to refresh functionality
   - "Interested" button for each event

## Backend Placeholders

The following features have placeholder implementations that need backend integration:

### Authentication
- **File**: `src/screens/AuthScreen.tsx`
- **Functions**: `handleGoogleSignIn()`, `handleEmailAuth()`
- **TODO**: Implement OAuth flow and email/password authentication

### Circle Management
- **File**: `src/screens/CreateCircleScreen.tsx`
- **Function**: `handleContinue()`
- **TODO**: Save circle data to backend API

### Interest Analysis
- **File**: `src/screens/SelectInterestsScreen.tsx`
- **Function**: `handleAnalyzeInterests()`
- **TODO**: Send interests text to AI backend for category extraction

### Location Search
- **File**: `src/screens/SelectLocationsScreen.tsx`
- **Function**: `handleSearch()`
- **TODO**: Integrate with location search API (Google Places, etc.)

### Events Discovery
- **File**: `src/screens/HomeScreen.tsx`
- **Function**: `loadEvents()`, `handleRefresh()`
- **TODO**: Fetch AI-curated events from backend based on user preferences

## Running the App

### Prerequisites
- Node.js installed
- React Native development environment set up
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation
```bash
npm install
```

### iOS
```bash
npx pod-install
npm run ios
```

### Android
```bash
npm run android
```

## Features Implemented

✅ Complete navigation flow
✅ Authentication UI (email/password + Google OAuth placeholder)
✅ Circle creation and member management
✅ Interest input with AI analysis simulation
✅ Location search and selection
✅ Events feed with mock data
✅ TypeScript types and interfaces
✅ Responsive UI with proper styling
✅ Pull-to-refresh on events feed

## Next Steps for Backend Integration

1. **Authentication Service**
   - Implement OAuth 2.0 flow for Google
   - Set up JWT token management
   - Create session handling

2. **Circle API**
   - POST endpoint to create circles
   - PUT endpoint to add/remove members
   - GET endpoint to fetch user's circles

3. **AI Service**
   - NLP endpoint to analyze interest text
   - Return categorized event types
   - Store user preferences

4. **Location Service**
   - Integrate geocoding API
   - Location autocomplete
   - Store selected locations per circle

5. **Events Service**
   - AI agent to search for events
   - Match events with user interests and locations
   - Return curated event recommendations

## Technologies Used

- React Native 0.82
- TypeScript
- React Navigation (Native Stack)
- React Native Safe Area Context
- React Native Screens

## Design Patterns

- Functional components with hooks
- Type-safe navigation with TypeScript
- Modular screen architecture
- Separation of concerns (types, navigation, screens)
