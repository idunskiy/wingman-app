# Running on Your iPhone - Quick Guide

## Current Status
✅ iPhone connected via cable
✅ Metro bundler starting
❌ iPhone not detected by Xcode yet

## Steps to Fix

### Step 1: Trust This Computer on iPhone

**On your iPhone:**
1. You should see a popup: **"Trust This Computer?"**
2. Tap **"Trust"**
3. Enter your iPhone passcode if prompted

**If you don't see the popup:**
- Unlock your iPhone
- Unplug and replug the cable
- Try a different USB port
- Try a different cable (some cables are charge-only)

### Step 2: Enable Developer Mode (iOS 16+)

**On your iPhone:**
1. Go to **Settings**
2. Go to **Privacy & Security**
3. Scroll down to **Developer Mode**
4. Toggle it **ON**
5. Your iPhone will restart
6. After restart, confirm "Turn On Developer Mode"

### Step 3: Verify iPhone is Detected

In your terminal, run:
```bash
xcrun xctrace list devices
```

You should see your iPhone listed. Example:
```
== Devices ==
MacBook Pro (...)
iPhone 15 Pro (17.0) (00008120-...)  ← Your iPhone should appear here
```

### Step 4: Run the App

**Method 1: Open in Xcode (Easiest)**
```bash
# Open the workspace in Xcode
open ios/EventsPlanner.xcworkspace

# Then in Xcode:
# 1. Select your iPhone from the device dropdown (top left)
# 2. Click the Play button (▶︎)
# 3. Wait for build (first time takes 2-5 minutes)
```

**Method 2: Command Line**
```bash
# Make sure Metro is running in another terminal:
npm start

# Then run on device:
npx react-native run-ios --device="<YourDeviceName>"
```

## Troubleshooting

### "iPhone is not connected"
- Check cable connection
- Try different USB port
- Check if iPhone is unlocked
- Check "Trust This Computer" was accepted

### "iPhone is not paired with this Mac"
- Settings → General → VPN & Device Management
- Trust your developer certificate

### "Developer Mode not available"
- Your iOS version might be older (pre-iOS 16)
- That's okay - skip Step 2

### "Signing requires a development team"
**In Xcode:**
1. Select the project in left sidebar
2. Select "EventsPlanner" target
3. Go to "Signing & Capabilities" tab
4. Check "Automatically manage signing"
5. Select your Apple ID as Team (add one if needed)

### Still not working?
**Use iOS Simulator instead:**
```bash
# List available simulators
xcrun simctl list devices available | grep iPhone

# Boot a simulator
xcrun simctl boot "iPhone 15 Pro"

# Run the app
npm run ios
```

## Quick Reference

```bash
# Check connected devices
xcrun xctrace list devices

# List iOS simulators
xcrun simctl list devices | grep iPhone

# Boot a simulator
xcrun simctl boot "<SimulatorName>"

# Run on simulator
npm run ios

# Run on physical device (after Xcode setup)
npm run ios --device
```

## Using Xcode (Recommended for First Time)

The easiest way to run on your iPhone the first time:

1. **Open project:**
   ```bash
   open ios/EventsPlanner.xcworkspace
   ```

2. **In Xcode:**
   - Top left: Select your iPhone from device dropdown
   - Click the Play button (▶︎)
   - Follow any signing prompts
   - Wait for build and install

3. **First launch on iPhone:**
   - Settings → General → VPN & Device Management
   - Tap your developer profile
   - Tap "Trust"

This handles all the signing and deployment automatically!

---

## What to Do Now

1. **Check your iPhone** for "Trust This Computer?" prompt
2. **Enable Developer Mode** (iOS 16+)
3. **Open in Xcode:** `open ios/EventsPlanner.xcworkspace`
4. **Click Play** in Xcode to build and run

Or use a simulator if you prefer!
