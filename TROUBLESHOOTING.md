# Troubleshooting Guide

## Android Build Issues

### Issue: Gradle requires JVM 17 or later
**Error**: `Gradle requires JVM 17 or later to run. Your build is currently configured to use JVM 8.`

**Solution**: Install and configure Java 17+

#### Option A: Install Java 17 via Homebrew (Recommended)
```bash
# Install Java 17
brew install openjdk@17

# Add to PATH
echo 'export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# Set JAVA_HOME
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 17)' >> ~/.zshrc
source ~/.zshrc

# Verify installation
java -version  # Should show version 17
```

#### Option B: Download from Oracle/Adoptium
1. Download Java 17 from [Adoptium](https://adoptium.net/) or [Oracle](https://www.oracle.com/java/technologies/downloads/)
2. Install the package
3. Set JAVA_HOME:
```bash
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 17)' >> ~/.zshrc
source ~/.zshrc
```

#### Quick Fix: Use Existing Java Installation
If you have multiple Java versions installed:
```bash
# List available Java versions
/usr/libexec/java_home -V

# Set JAVA_HOME to Java 17 (or higher)
export JAVA_HOME=$(/usr/libexec/java_home -v 17)

# Add to your shell profile permanently
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 17)' >> ~/.zshrc
source ~/.zshrc
```

### After Installing Java 17

Run the app again:
```bash
# Navigate to project
cd EventsPlanner

# Start Metro bundler
npm start

# In a new terminal, run Android
npm run android
```

---

## CocoaPods Compatibility Issues

The project was created with React Native 0.82, which includes newer dependency features that require **CocoaPods 1.15+**. Your system currently has CocoaPods 1.10.1.

### Issue 1: VisionOS Platform Support
**Error**: `undefined method 'visionos' for #<Pod::Specification>`

**Solution**: Upgrade CocoaPods to version 1.15 or higher.

### Issue 2: Script Phase Options
**Error**: `Unrecognized option(s) 'always_out_of_date' in script phase`

**Solution**: Upgrade CocoaPods to version 1.15 or higher.

## Recommended Solution: Upgrade CocoaPods

### Option A: Upgrade Using Homebrew (Recommended)
```bash
# Install Homebrew if not already installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Ruby via Homebrew
brew install ruby

# Add Ruby to PATH (add this to your ~/.zshrc or ~/.bash_profile)
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"

# Reload shell
source ~/.zshrc  # or source ~/.bash_profile

# Install CocoaPods
gem install cocoapods

# Verify version (should be 1.15+)
pod --version
```

### Option B: Upgrade Using System Ruby with Sudo
```bash
# Upgrade CocoaPods (requires password)
sudo gem install cocoapods

# Verify version
pod --version
```

### Option C: Use rbenv
```bash
# Install rbenv
brew install rbenv ruby-build

# Install latest Ruby
rbenv install 3.2.0
rbenv global 3.2.0

# Add to PATH
echo 'eval "$(rbenv init - zsh)"' >> ~/.zshrc
source ~/.zshrc

# Install CocoaPods
gem install cocoapods

# Verify version
pod --version
```

## After Upgrading CocoaPods

Once you have CocoaPods 1.15+, run:

```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

## Alternative: Use Android Only for Now

If you can't upgrade CocoaPods immediately, you can still run the app on Android:

```bash
npm run android
```

Android doesn't require CocoaPods and should work without any issues.

## Running the App After Pod Install Success

### iOS
```bash
npm run ios
# or
npx react-native run-ios
```

### Android
```bash
npm run android
# or
npx react-native run-android
```

## Common Issues

### Issue: Metro bundler errors
**Solution**: Clear cache and restart
```bash
npx react-native start --reset-cache
```

### Issue: Build failures
**Solution**: Clean and rebuild
```bash
# iOS
cd ios
rm -rf build Pods Podfile.lock
pod install
cd ..
npm run ios

# Android
cd android
./gradlew clean
cd ..
npm run android
```

### Issue: Node modules problems
**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

## Verifying Your Installation

Check your environment:
```bash
node --version    # Should be 18+
npm --version     # Should be 9+
pod --version     # Should be 1.15+
```

For React Native environment check:
```bash
npx react-native doctor
```

## Getting Help

If you continue to have issues:

1. Check React Native documentation: https://reactnative.dev/docs/environment-setup
2. CocoaPods documentation: https://guides.cocoapods.org/
3. React Native community: https://github.com/facebook/react-native/discussions

## Notes About This Project

- **React Native Version**: 0.82.0
- **Navigation**: React Navigation v7 (Native Stack)
- **TypeScript**: Enabled
- **New Architecture**: Enabled by default in RN 0.82

The app is fully functional for UI/UX and ready for backend integration once the pods are installed successfully.
