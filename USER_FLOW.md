# EventsPlanner User Flow

## Visual Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         START: APP LAUNCH                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  Auth Screen   │
                    │                │
                    │  • Sign In     │
                    │  • Sign Up     │
                    │  • Google OAuth│
                    └────────┬───────┘
                             │
                             ▼
                ┌────────────────────────┐
                │  Create Circle Screen  │
                │                        │
                │  • Name circle         │
                │  • Add members (email) │
                │  • Skip option         │
                └────────┬───────────────┘
                         │
                         ▼
            ┌─────────────────────────────┐
            │  Select Interests Screen     │
            │                              │
            │  • Free text input           │
            │  • Click "Analyze" button    │
            │  • AI extracts categories    │
            │  • Review & remove unwanted  │
            └────────┬─────────────────────┘
                     │
                     ▼
        ┌─────────────────────────────────────┐
        │   Select Locations Screen            │
        │                                      │
        │   • Search locations                 │
        │   • Add multiple locations           │
        │   • Remove locations                 │
        └────────┬─────────────────────────────┘
                 │
                 ▼
    ┌──────────────────────────────────────────────┐
    │         Home Screen (Events Feed)             │
    │                                               │
    │   • View AI-curated events                    │
    │   • Event cards with details                  │
    │   • Pull to refresh                           │
    │   • Mark as "Interested"                      │
    └───────────────────────────────────────────────┘
```

## Detailed Screen Flows

### 1. Authentication Flow

```
Auth Screen
├── Option A: Email/Password
│   ├── Toggle: Sign In / Sign Up
│   ├── Sign Up
│   │   ├── Input: Name
│   │   ├── Input: Email
│   │   ├── Input: Password
│   │   └── Action: Sign Up → Navigate to Create Circle
│   └── Sign In
│       ├── Input: Email
│       ├── Input: Password
│       └── Action: Sign In → Navigate to Create Circle
└── Option B: Google OAuth
    └── Action: Continue with Google → Navigate to Create Circle
```

### 2. Circle Creation Flow

```
Create Circle Screen
├── Required: Circle Name Input
├── Optional: Add Members
│   ├── Input: Member Email
│   ├── Action: Add to list
│   ├── Action: Remove from list
│   └── View: List of added members
├── Action: Continue (requires circle name)
│   └── Navigate to Select Interests
└── Action: Skip (add members later)
    └── Navigate to Select Interests
```

### 3. Interest Selection Flow

```
Select Interests Screen
├── Step 1: Describe Interests
│   └── Input: Multi-line text area
├── Step 2: Analyze
│   ├── Action: Click "Analyze My Interests"
│   ├── Loading State: "Analyzing..."
│   └── Result: Display category chips
├── Step 3: Review Categories
│   ├── View: Suggested categories as chips
│   └── Action: Tap to remove unwanted categories
└── Step 4: Continue
    └── Navigate to Select Locations
```

### 4. Location Selection Flow

```
Select Locations Screen
├── Step 1: Search
│   ├── Input: Location search field
│   └── View: Search results dropdown
├── Step 2: Add Locations
│   ├── Action: Tap search result to add
│   └── View: List of selected locations
├── Step 3: Manage
│   └── Action: Remove locations
└── Step 4: Continue
    ├── Requirement: At least 1 location
    └── Navigate to Home (Events Feed)
```

### 5. Events Feed Flow

```
Home Screen
├── Header
│   ├── Title: "Discover Events"
│   ├── Subtitle: "Curated for your circle"
│   └── Profile Button
├── Events List
│   ├── Event Card 1
│   │   ├── Image (placeholder)
│   │   ├── Category Tag
│   │   ├── Title
│   │   ├── Description
│   │   ├── Location
│   │   ├── Date
│   │   └── "Interested" Button
│   ├── Event Card 2
│   └── ...
├── Actions
│   ├── Pull to Refresh
│   └── Scroll for more events
└── States
    ├── Loading: "Finding events for you..."
    └── Empty: "No events found"
```

## User Journey Example

### Scenario: Sarah creates a circle for her book club

1. **Launch App** → Sees Auth Screen

2. **Authentication**
   - Taps "Continue with Google"
   - Authenticates with Google account
   - Navigated to Create Circle Screen

3. **Create Circle**
   - Names circle: "Book Club Friends"
   - Adds members:
     * alice@email.com
     * bob@email.com
     * charlie@email.com
   - Taps "Continue"
   - Navigated to Select Interests Screen

4. **Select Interests**
   - Types in text area:
     > "We love literary events, author readings, and book signings.
     > We also enjoy poetry slams and writing workshops. Sometimes
     > we like to go to coffee shops with live acoustic music."
   - Taps "Analyze My Interests"
   - Sees suggested categories:
     * Literature & Reading
     * Poetry & Writing
     * Live Music
     * Coffee & Social
   - Removes "Coffee & Social" (not main interest)
   - Taps "Continue"
   - Navigated to Select Locations Screen

5. **Select Locations**
   - Searches "New York"
   - Selects "New York, NY"
   - Searches "Brooklyn"
   - Selects "Brooklyn, NY"
   - Taps "Start Discovering Events"
   - Navigated to Home Screen

6. **Browse Events**
   - Sees curated events:
     * "Author Meet & Greet with [Author Name]"
     * "Poetry Night at The Writing Room"
     * "Book Signing: New Release"
   - Pulls down to refresh for more events
   - Taps "Interested" on events she likes

## Data Flow

```
User Input → Frontend Validation → Backend API → AI Processing → Database
                                                        ↓
User Interface ← Formatted Data ← API Response ← AI Results ← Database Query
```

### Example: Interest Analysis Data Flow

```
1. User types: "I love jazz concerts and wine tasting events"
   ↓
2. Frontend: Validates non-empty text
   ↓
3. API Call: POST /interests/analyze
   Body: {text: "I love jazz concerts and wine tasting events"}
   ↓
4. Backend: AI/NLP processes text
   ↓
5. AI Output: ["Music Concerts - Jazz", "Food & Wine - Tastings"]
   ↓
6. API Response: {categories: ["Music Concerts", "Food & Wine"]}
   ↓
7. Frontend: Displays categories as removable chips
```

## Navigation Stack

```
Navigation Stack (History):
┌────────────────────────────────┐
│ Home Screen                     │ ← Current (can't go back)
├────────────────────────────────┤
│ Select Locations Screen         │
├────────────────────────────────┤
│ Select Interests Screen         │
├────────────────────────────────┤
│ Create Circle Screen            │
├────────────────────────────────┤
│ Auth Screen                     │ ← Start
└────────────────────────────────┘
```

**Note**: Home screen has gesture disabled - users can't navigate back to setup screens.

## State Management

### App-wide State (To be implemented with Context/Redux)
```
{
  auth: {
    token: string,
    user: {
      id: string,
      email: string,
      name: string
    }
  },
  circle: {
    id: string,
    name: string,
    members: string[]
  },
  preferences: {
    interests: string[],
    categories: string[],
    locations: Location[]
  },
  events: Event[]
}
```

### Screen-specific State
Each screen manages its own local state for form inputs and UI state.

## Backend API Calls Summary

| Screen | API Endpoints Required |
|--------|----------------------|
| Auth | POST /auth/signin<br>POST /auth/signup<br>POST /auth/google |
| Create Circle | POST /circles |
| Select Interests | POST /interests/analyze<br>POST /circles/{id}/interests |
| Select Locations | GET /locations/search<br>POST /circles/{id}/locations |
| Home | GET /events?circleId={id} |

## Error Handling Points

1. **Network Errors**: No internet connection
2. **Validation Errors**: Invalid email, weak password
3. **API Errors**: Server down, rate limiting
4. **Auth Errors**: Invalid credentials, expired token
5. **Empty States**: No events found, no search results

All error scenarios show user-friendly alerts.

---

**This flow ensures a smooth onboarding experience and gets users to valuable content (events) quickly!**
