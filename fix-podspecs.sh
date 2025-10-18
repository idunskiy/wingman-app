#!/bin/bash

# Script to fix visionOS references in podspecs for older CocoaPods versions

echo "Fixing podspec files for CocoaPods compatibility..."

# Fix react-native-safe-area-context
sed -i '' 's/s\.visionos\.deployment_target = "1\.0"/# s.visionos.deployment_target = "1.0" # Commented for CocoaPods compatibility/g' node_modules/react-native-safe-area-context/react-native-safe-area-context.podspec

# Fix react-native-screens visionos platform
sed -i '' 's/:visionos => min_supported_visionos_version/# :visionos => min_supported_visionos_version/g' node_modules/react-native-screens/RNScreens.podspec

# Fix react-native-screens project_header_files
sed -i '' 's/s\.project_header_files = "ios\/bridging\/Swift-Bridging\.h"/# s.project_header_files = "ios\/bridging\/Swift-Bridging.h" # Commented for CocoaPods compatibility/g' node_modules/react-native-screens/RNScreens.podspec
sed -i '' 's/ss\.project_header_files = "common\/cpp\/\*\*\/\*\.h", "cpp\/\*\*\/\*\.h"/# ss.project_header_files = "common\/cpp\/**\/*.h", "cpp\/**\/*.h" # Commented for CocoaPods compatibility/g' node_modules/react-native-screens/RNScreens.podspec

# Fix React Native core podspecs
find node_modules/react-native -name "*.podspec" -type f -exec sed -i '' 's/s\.visionos\./# s.visionos./g' {} \;
find node_modules/react-native -name "*.podspec" -type f -exec sed -i '' 's/ss\.visionos\./# ss.visionos./g' {} \;

echo "Done! Podspecs have been patched for CocoaPods compatibility."
echo "You can now run: cd ios && pod install"
