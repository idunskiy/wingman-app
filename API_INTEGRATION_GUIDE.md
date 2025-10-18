# API Integration Guide

This document outlines all the places where backend API calls need to be integrated.

## 1. Authentication API

### File: [src/screens/AuthScreen.tsx](src/screens/AuthScreen.tsx)

#### Google OAuth Sign In
**Location**: Line ~34, `handleGoogleSignIn()` function

```typescript
const handleGoogleSignIn = () => {
  // TODO: Implement Google OAuth
  // 1. Initialize Google Sign In
  // 2. Get user credentials
  // 3. Send to backend for verification
  // 4. Store JWT token
  // 5. Navigate to CreateCircle
  console.log('Google Sign In clicked');
  navigation.navigate('CreateCircle');
};
```

**Expected API**:
```typescript
POST /auth/google
Body: {
  idToken: string,
  accessToken: string
}
Response: {
  token: string,
  user: {
    id: string,
    email: string,
    name: string
  }
}
```

#### Email/Password Authentication
**Location**: Line ~39, `handleEmailAuth()` function

```typescript
const handleEmailAuth = () => {
  // TODO: Implement email/password authentication
  // 1. Validate inputs
  // 2. Call sign in or sign up endpoint
  // 3. Store JWT token
  // 4. Navigate to CreateCircle
  console.log(isSignUp ? 'Sign Up' : 'Sign In', {email, password, name});
  navigation.navigate('CreateCircle');
};
```

**Expected API**:

Sign Up:
```typescript
POST /auth/signup
Body: {
  email: string,
  password: string,
  name: string
}
Response: {
  token: string,
  user: {
    id: string,
    email: string,
    name: string
  }
}
```

Sign In:
```typescript
POST /auth/signin
Body: {
  email: string,
  password: string
}
Response: {
  token: string,
  user: {
    id: string,
    email: string,
    name: string
  }
}
```

---

## 2. Circle Management API

### File: [src/screens/CreateCircleScreen.tsx](src/screens/CreateCircleScreen.tsx)

#### Create Circle
**Location**: Line ~30, `handleContinue()` function

```typescript
const handleContinue = () => {
  if (circleName.trim() === '') {
    Alert.alert('Error', 'Please enter a circle name');
    return;
  }
  // TODO: Save circle to backend
  console.log('Creating circle:', {circleName, members});
  navigation.navigate('SelectInterests');
};
```

**Expected API**:
```typescript
POST /circles
Headers: {
  Authorization: 'Bearer {token}'
}
Body: {
  name: string,
  members: string[] // array of email addresses
}
Response: {
  circle: {
    id: string,
    name: string,
    members: Array<{
      email: string,
      status: 'pending' | 'accepted'
    }>,
    ownerId: string
  }
}
```

---

## 3. Interest Analysis API

### File: [src/screens/SelectInterestsScreen.tsx](src/screens/SelectInterestsScreen.tsx)

#### Analyze Interests
**Location**: Line ~33, `handleAnalyzeInterests()` function

```typescript
const handleAnalyzeInterests = () => {
  if (interestsText.trim() === '') {
    Alert.alert('Error', 'Please describe your interests');
    return;
  }

  setIsProcessing(true);
  // TODO: Send to backend for AI processing
  // Simulating AI response
  setTimeout(() => {
    const mockCategories = [
      'Music Concerts',
      'Business Networking',
      'Travel & Adventure',
      'Food & Wine',
      'Art & Culture',
    ];
    setSuggestedCategories(mockCategories);
    setIsProcessing(false);
  }, 1500);
};
```

**Expected API**:
```typescript
POST /interests/analyze
Headers: {
  Authorization: 'Bearer {token}'
}
Body: {
  text: string,
  circleId?: string
}
Response: {
  categories: string[],
  confidence: number // 0-1 score
}
```

#### Save Interests
**Location**: Line ~52, `handleContinue()` function

```typescript
const handleContinue = () => {
  if (suggestedCategories.length === 0) {
    Alert.alert('Error', 'Please analyze your interests first');
    return;
  }
  // TODO: Save interests to backend
  console.log('Selected interests:', {interestsText, suggestedCategories});
  navigation.navigate('SelectLocations');
};
```

**Expected API**:
```typescript
POST /circles/{circleId}/interests
Headers: {
  Authorization: 'Bearer {token}'
}
Body: {
  rawText: string,
  categories: string[]
}
Response: {
  success: boolean
}
```

---

## 4. Location Search & Selection API

### File: [src/screens/SelectLocationsScreen.tsx](src/screens/SelectLocationsScreen.tsx)

#### Search Locations
**Location**: Line ~27, `handleSearch()` function

```typescript
const handleSearch = (text: string) => {
  setLocationSearch(text);
  if (text.length > 2) {
    // TODO: Implement real location search API
    const mockResults: Location[] = [
      {id: '1', name: 'New York, NY'},
      {id: '2', name: 'Los Angeles, CA'},
      {id: '3', name: 'San Francisco, CA'},
      {id: '4', name: 'Chicago, IL'},
      {id: '5', name: 'Austin, TX'},
    ].filter(loc => loc.name.toLowerCase().includes(text.toLowerCase()));
    setSearchResults(mockResults);
  } else {
    setSearchResults([]);
  }
};
```

**Expected API**:
```typescript
GET /locations/search?q={searchText}
Response: {
  locations: Array<{
    id: string,
    name: string,
    coordinates?: {
      latitude: number,
      longitude: number
    },
    placeId?: string // from Google Places or similar
  }>
}
```

#### Save Locations
**Location**: Line ~59, `handleContinue()` function

```typescript
const handleContinue = () => {
  if (selectedLocations.length === 0) {
    Alert.alert('Error', 'Please select at least one location');
    return;
  }
  // TODO: Save locations to backend
  console.log('Selected locations:', selectedLocations);
  navigation.navigate('Home');
};
```

**Expected API**:
```typescript
POST /circles/{circleId}/locations
Headers: {
  Authorization: 'Bearer {token}'
}
Body: {
  locations: Array<{
    id: string,
    name: string,
    coordinates?: {
      latitude: number,
      longitude: number
    }
  }>
}
Response: {
  success: boolean
}
```

---

## 5. Events Discovery API

### File: [src/screens/HomeScreen.tsx](src/screens/HomeScreen.tsx)

#### Load Events
**Location**: Line ~76, `loadEvents()` function

```typescript
const loadEvents = () => {
  // TODO: Fetch events from backend
  setTimeout(() => {
    setEvents(mockEvents);
    setLoading(false);
  }, 1000);
};
```

**Expected API**:
```typescript
GET /events?circleId={circleId}
Headers: {
  Authorization: 'Bearer {token}'
}
Response: {
  events: Array<{
    id: string,
    title: string,
    description: string,
    category: string,
    location: string,
    date: string, // ISO 8601 format
    imageUrl?: string,
    externalUrl?: string,
    price?: {
      min: number,
      max: number,
      currency: string
    }
  }>,
  nextCursor?: string // for pagination
}
```

#### Refresh Events
**Location**: Line ~82, `handleRefresh()` function

```typescript
const handleRefresh = () => {
  setRefreshing(true);
  // TODO: Refresh events from backend
  setTimeout(() => {
    setRefreshing(false);
  }, 1500);
};
```

Same API as `loadEvents()` but forces a fresh fetch.

---

## Recommended Libraries for Integration

### HTTP Client
```bash
npm install axios
# or
npm install @tanstack/react-query axios
```

### Authentication
```bash
npm install @react-native-google-signin/google-signin
npm install @react-native-async-storage/async-storage # for token storage
```

### Location Services
```bash
npm install react-native-google-places-autocomplete
# or integrate with your backend location service
```

---

## Example API Service Structure

Create a new file: `src/services/api.ts`

```typescript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://your-api.com/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  signIn: (email: string, password: string) =>
    apiClient.post('/auth/signin', {email, password}),

  signUp: (email: string, password: string, name: string) =>
    apiClient.post('/auth/signup', {email, password, name}),

  googleSignIn: (idToken: string, accessToken: string) =>
    apiClient.post('/auth/google', {idToken, accessToken}),
};

// Circle Services
export const circleService = {
  create: (name: string, members: string[]) =>
    apiClient.post('/circles', {name, members}),
};

// Interest Services
export const interestService = {
  analyze: (text: string) =>
    apiClient.post('/interests/analyze', {text}),

  save: (circleId: string, rawText: string, categories: string[]) =>
    apiClient.post(`/circles/${circleId}/interests`, {rawText, categories}),
};

// Location Services
export const locationService = {
  search: (query: string) =>
    apiClient.get(`/locations/search?q=${encodeURIComponent(query)}`),

  save: (circleId: string, locations: any[]) =>
    apiClient.post(`/circles/${circleId}/locations`, {locations}),
};

// Event Services
export const eventService = {
  getForCircle: (circleId: string, cursor?: string) =>
    apiClient.get(`/events`, {params: {circleId, cursor}}),
};
```

---

## Environment Configuration

Create `.env` file:
```bash
API_BASE_URL=https://your-api.com/api/v1
GOOGLE_OAUTH_CLIENT_ID=your-client-id
```

Install env package:
```bash
npm install react-native-config
```

---

## Error Handling Example

```typescript
import {Alert} from 'react-native';

const handleApiError = (error: any) => {
  if (error.response) {
    // Server responded with error
    Alert.alert('Error', error.response.data.message || 'Something went wrong');
  } else if (error.request) {
    // No response received
    Alert.alert('Network Error', 'Please check your internet connection');
  } else {
    // Other errors
    Alert.alert('Error', error.message);
  }
};

// Usage in screens:
try {
  const response = await authService.signIn(email, password);
  const {token, user} = response.data;
  await AsyncStorage.setItem('authToken', token);
  navigation.navigate('CreateCircle');
} catch (error) {
  handleApiError(error);
}
```

---

## Testing API Integration

1. **Use mock server initially**:
   - json-server
   - Postman Mock Server
   - msw (Mock Service Worker)

2. **Add loading states** to all API calls

3. **Implement proper error boundaries**

4. **Add retry logic** for failed requests

5. **Cache responses** where appropriate (React Query recommended)

---

## Next Steps

1. Set up backend API endpoints
2. Install required npm packages
3. Create API service layer (`src/services/api.ts`)
4. Replace all `// TODO:` comments with actual API calls
5. Add proper error handling
6. Implement token refresh logic
7. Add offline support (optional)
8. Set up analytics tracking

---

**All placeholder functions are clearly marked with `// TODO:` comments in the code!**
