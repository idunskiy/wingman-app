# How to Trust Your Computer on iPhone

## The Popup Disappeared - Here's How to Fix It

### Method 1: Make the Popup Reappear

1. **Unplug your iPhone** from the USB cable
2. **Wait 5 seconds**
3. **Unlock your iPhone** (make sure it's not locked)
4. **Plug it back in**
5. The "Trust This Computer?" popup should appear again
6. Tap **"Trust"**
7. Enter your **iPhone passcode**

### Method 2: Reset Location & Privacy (If popup won't appear)

**On your iPhone:**
1. Go to **Settings**
2. Tap **General**
3. Scroll down and tap **Transfer or Reset iPhone**
4. Tap **Reset**
5. Tap **Reset Location & Privacy**
6. Enter your passcode
7. Confirm the reset
8. **Unplug and replug** your iPhone
9. The trust popup should appear

**Note:** This only resets privacy settings, not your data!

### Method 3: Check if Already Trusted

Sometimes it's already trusted but not showing up. Try:

1. **Restart your iPhone**
   - Press and hold Power button + Volume Down
   - Slide to power off
   - Turn back on

2. **Restart your Mac**
   - Sometimes macOS needs a restart

3. **Try a different cable**
   - Some cables are charge-only (no data)
   - Use an Apple cable or MFi-certified cable

4. **Try a different USB port**
   - Try a different port on your Mac
   - USB-C ports sometimes work better

---

## Quick Checklist

Before trying to connect again:

- [ ] iPhone is **unlocked** (not on lock screen)
- [ ] Using a **data cable** (not charge-only)
- [ ] Tried a **different USB port**
- [ ] iPhone iOS version is **up to date**

---

## Enable Developer Mode (iOS 16+)

After trusting, you also need to enable Developer Mode:

**On your iPhone:**
1. Go to **Settings**
2. Tap **Privacy & Security**
3. Scroll down to **Developer Mode**
4. Toggle it **ON**
5. Tap **Restart**
6. After restart, tap **Turn On** when prompted
7. Enter your passcode

**If you don't see "Developer Mode":**
- Your iOS version is older than 16 (that's okay, skip this step)

---

## Verify Connection

After trusting and enabling developer mode:

**In your Mac terminal:**
```bash
xcrun xctrace list devices
```

You should see your iPhone listed:
```
== Devices ==
MacBook Pro (...)
iPhone 15 Pro (17.0) (00008120-...)  ← Your iPhone
```

**If you see your iPhone, you're ready!** Run:
```bash
open ios/EventsPlanner.xcworkspace
```

Then click Play in Xcode.

---

## Still Not Working?

### Try Using iOS Simulator Instead

**Option 1: Open Xcode and Install Simulator**
```bash
open ios/EventsPlanner.xcworkspace
```

In Xcode:
1. Go to **Xcode** → **Settings** → **Platforms**
2. Click the **+** button
3. Download **iOS 18 Simulator** (or latest available)
4. Wait for download/install (can take 10-20 minutes)
5. Select a simulator from the device dropdown
6. Click Play

**Option 2: Use Android**

Much simpler if you have an Android phone:
1. Enable USB Debugging
2. Connect phone
3. Run: `npm run android`

See [ANDROID_EMULATOR_GUIDE.md](ANDROID_EMULATOR_GUIDE.md)

---

## Common Issues

### "Trust button is grayed out"
- Make sure iPhone is unlocked when popup appears

### "No popup appears at all"
- Try a different cable
- Try different USB port
- Restart both iPhone and Mac
- Reset Location & Privacy (Method 2 above)

### "iPhone shows but app won't install"
- Check Developer Mode is enabled
- Open in Xcode and set up signing (it will guide you)

---

## Easiest Solution

**Just open in Xcode - it handles everything:**

```bash
open ios/EventsPlanner.xcworkspace
```

Then:
1. Select your iPhone from device dropdown
2. Click Play ▶︎
3. Follow any prompts Xcode shows you
4. It will automatically handle signing and trust issues

**This is much easier than command line!**

---

## What to Do Right Now

1. **Unplug your iPhone**
2. **Make sure it's unlocked**
3. **Plug it back in**
4. **Look for "Trust This Computer?"** on your iPhone screen
5. **Tap Trust** and enter passcode

Then run:
```bash
open ios/EventsPlanner.xcworkspace
```

And click Play in Xcode!
