# Xcode Visual Guide - Where to Click

## Step-by-Step with Exact Locations

### Step 1: Open Xcode

First, run this command in your terminal:
```bash
open ios/EventsPlanner.xcworkspace
```

This will open Xcode with your project.

---

## Step 2: Find the Device Dropdown (Top Left)

When Xcode opens, look at the **very top of the window**, on the **LEFT side**.

```
┌─────────────────────────────────────────────────────────────┐
│  ▶︎  ■  [EventsPlanner > iPhone 15 Pro ▼]  ...              │  ← This toolbar at the TOP
└─────────────────────────────────────────────────────────────┘
     ↑  ↑  └──────────────────┬───────────────┘
     │  │                     │
  Play Stop              Device Dropdown
  Button                 (CLICK HERE)
```

**What you'll see:**
- It might say: `EventsPlanner > My Mac`
- Or: `EventsPlanner > Any iOS Device`
- Or: `EventsPlanner > iPhone 15 Pro`

**What to do:**
1. **Click on the device name** (the part after the `>`)
2. A menu will drop down showing available devices

---

## Step 3: Select Your iPhone from the Dropdown

After clicking, you'll see a menu like this:

```
┌─────────────────────────────┐
│ iOS Devices                 │
│  📱 Your iPhone Name        │ ← Select this (your actual iPhone)
│                             │
│ iOS Simulators              │
│  📱 iPhone 16 Pro           │
│  📱 iPhone 15 Pro           │
│  📱 iPhone 15               │
│  ...                        │
└─────────────────────────────┘
```

**What to do:**
1. Look under **"iOS Devices"** section (at the top)
2. You should see your iPhone listed (might show as "iPhone" or your iPhone's name)
3. **Click on your iPhone**

**If your iPhone is NOT listed:**
- It's not trusted yet - see [TRUST_IPHONE_STEPS.md](TRUST_IPHONE_STEPS.md)
- Developer Mode might not be enabled

---

## Step 4: Click the Play Button

After selecting your iPhone, look at the **very top left** of Xcode.

```
┌──────────────────────────────────────┐
│  ▶︎  ■  [EventsPlanner > Your iPhone] │
│  ↑                                    │
│  │                                    │
│  This is the PLAY button             │
│  (Looks like a triangle pointing right)
└──────────────────────────────────────┘
```

**What to do:**
1. **Click the Play button** (▶︎)
2. Xcode will start building
3. Wait 2-5 minutes for first build

---

## Visual Location Map

```
Xcode Window:
┌────────────────────────────────────────────────────────────────┐
│ File  Edit  View  ...                                          │  ← Menu Bar
├────────────────────────────────────────────────────────────────┤
│  ▶︎  ■  [EventsPlanner > Your iPhone ▼]    Build Status       │  ← TOOLBAR (This is where you need to look!)
│   ↑  ↑   └─────────┬──────────────┘                           │
│   │  │             └─ Click here to select device             │
│   │  └─ Stop button                                            │
│   └─ PLAY BUTTON (Click this after selecting device)          │
├────────────────────────────────────────────────────────────────┤
│ Navigator │ Code Editor Area                                   │
│ (Files)   │ (Shows your code)                                  │
│           │                                                     │
└────────────────────────────────────────────────────────────────┘
```

---

## What Happens When You Click Play?

### You'll see in the top middle:
```
Building EventsPlanner... ⏳
```

### Then:
```
Running EventsPlanner on "Your iPhone" ⏳
```

### Finally:
```
Build Succeeded ✓
Running on "Your iPhone"
```

The app will automatically install and launch on your iPhone!

---

## Common Issues

### "Signing for EventsPlanner requires a development team"

**This means you need to add your Apple ID:**

1. In Xcode, click on **"EventsPlanner"** in the left sidebar (the blue icon at the top)
2. Make sure **"EventsPlanner"** target is selected (under TARGETS)
3. Click the **"Signing & Capabilities"** tab (top of editor area)
4. Check the box: **"Automatically manage signing"**
5. Click the **"Team"** dropdown
6. Select **"Add an Account..."**
7. Sign in with your **Apple ID** (any Apple ID works, even free)
8. Select your account from the Team dropdown
9. Click Play again

### "No devices found"

Your iPhone isn't trusted or developer mode isn't enabled. See [TRUST_IPHONE_STEPS.md](TRUST_IPHONE_STEPS.md)

### "Build Failed"

Look at the error message in the middle of Xcode. Common fixes:
- Make sure you opened `.xcworkspace` not `.xcodeproj`
- Run `pod install` in the ios folder
- Clean build: Product → Clean Build Folder

---

## Screenshot Locations

Since I can't show actual screenshots, here's exactly what to look for:

**TOP TOOLBAR - Left side:**
```
[▶︎]  [■]  [EventsPlanner > iPhone ▼]
 Play Stop  Project/Device Selector
```

**Location:**
- Directly below the menu bar (File, Edit, View...)
- At the very top of the window
- On the left side
- Can't miss it - it's the most prominent controls

---

## Alternative: Use Scheme Menu

If you can't find the device dropdown, try:

1. Click **"Product"** in the menu bar (top of screen)
2. Hover over **"Destination"**
3. Select **"Your iPhone"** from the submenu
4. Then click **"Product"** → **"Run"** (or press Cmd+R)

---

## Quick Checklist

Before clicking Play:
- [ ] Xcode is open (not another app)
- [ ] You see "EventsPlanner" in the device selector
- [ ] Your iPhone is selected (not a simulator)
- [ ] Your iPhone is unlocked and connected
- [ ] You've trusted the computer on your iPhone

Then:
- [ ] Click the Play button (▶︎)
- [ ] Wait for build
- [ ] App appears on your iPhone!

---

## Need Help Finding It?

**The toolbar is at the VERY TOP of the Xcode window, just below the menu bar.**

If you still can't find it:
1. Make sure Xcode is the active window
2. Look at the **very top left corner** of the Xcode window
3. You should see a triangular play button (▶︎)
4. To its right is the device selector

**Can't find your iPhone in the list?**
- Run: `xcrun xctrace list devices` in terminal
- If it doesn't show your iPhone, it's not trusted yet

---

## Summary

1. **Top left of Xcode window** = Play button and device selector
2. **Click device name** (after the `>`) = Opens dropdown
3. **Select your iPhone** from the list
4. **Click Play button** (▶︎)
5. **Wait for build** (2-5 minutes first time)

That's it!
