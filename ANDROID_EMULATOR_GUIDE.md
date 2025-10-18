# Android Emulator Setup Guide

## Option 1: Command Line Only (No Android Studio)

You can run Android emulators from the command line without ever opening Android Studio!

### Step 1: Install Android Command Line Tools

```bash
# Install via Homebrew
brew install --cask android-commandlinetools

# Or download manually from:
# https://developer.android.com/studio#command-line-tools-only
```

### Step 2: Set Up Environment Variables

Add these to your `~/.zshrc` or `~/.bash_profile`:

```bash
# Android SDK
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
```

Then reload:
```bash
source ~/.zshrc
```

### Step 3: Install SDK Components

```bash
# Accept licenses
sdkmanager --licenses

# Install platform tools
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"

# Install emulator
sdkmanager "emulator" "system-images;android-34;google_apis;x86_64"
```

### Step 4: Create an AVD (Android Virtual Device)

```bash
# Create an emulator
avdmanager create avd \
  -n Pixel_7_API_34 \
  -k "system-images;android-34;google_apis;x86_64" \
  -d "pixel_7"

# List available device definitions
avdmanager list device
```

### Step 5: Run the Emulator

```bash
# List your emulators
emulator -list-avds

# Start an emulator
emulator -avd Pixel_7_API_34

# Or start in the background
emulator -avd Pixel_7_API_34 &
```

---

## Option 2: Use Android Studio (Easiest)

If you want the easiest setup with a GUI:

### Step 1: Install Android Studio

```bash
brew install --cask android-studio
```

Or download from: https://developer.android.com/studio

### Step 2: Initial Setup

1. Open Android Studio
2. Go through the setup wizard
3. It will automatically install:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device

### Step 3: Create an Emulator

1. Click "More Actions" → "Virtual Device Manager"
2. Click "Create Device"
3. Select a device (e.g., Pixel 7)
4. Select a system image (e.g., API 34)
5. Click "Finish"

### Step 4: Run from Command Line

After creating the emulator in Android Studio, you can run it from command line:

```bash
# Add Android SDK to your PATH
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools

# List emulators
emulator -list-avds

# Run emulator
emulator -avd <emulator_name>
```

---

## Option 3: Quick Test - Use a Physical Device

The fastest way to test right now is to use a real Android phone:

### Step 1: Enable Developer Options on Your Phone

1. Go to **Settings** → **About Phone**
2. Tap **Build Number** 7 times
3. Go back to **Settings** → **Developer Options**
4. Enable **USB Debugging**

### Step 2: Connect Your Phone

1. Connect via USB cable
2. Accept the debugging prompt on your phone
3. Verify connection:
```bash
adb devices
# You should see your device listed
```

### Step 3: Run the App

```bash
cd EventsPlanner
npm run android
```

The app will install directly to your phone!

---

## Recommended Approach

**For quickest results:**

1. **Use a physical Android device** (fastest to test NOW)
2. **Install Android Studio** (easiest long-term solution)
3. **Command line only** (for advanced users who want minimal installation)

---

## Quick Commands Reference

```bash
# Check if adb is working
adb devices

# List available emulators
emulator -list-avds

# Start an emulator
emulator -avd <name>

# Start emulator in background
emulator -avd <name> &

# Kill all emulators
adb -s emulator-5554 emu kill

# Restart adb
adb kill-server
adb start-server
```

---

## Troubleshooting

### "emulator: command not found"
Add Android SDK to your PATH (see Step 2 in Option 1)

### "adb: command not found"
```bash
export PATH=$PATH:$HOME/Library/Android/sdk/platform-tools
```

### No emulators available
Either create one using `avdmanager` or Android Studio

### Emulator is slow
- Enable hardware acceleration (Intel HAXM on Mac)
- Use ARM images on Apple Silicon Macs
- Allocate more RAM to the emulator

---

## What Do You Want to Do?

**Option A: I have an Android phone** → Use physical device (Steps above)

**Option B: I want the easiest setup** → Install Android Studio

**Option C: I want minimal installation** → Use command line tools only

Let me know which option you prefer, and I can guide you through it!
