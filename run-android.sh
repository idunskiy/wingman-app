#!/bin/bash

# Script to run Android app with correct Java version

echo "Setting up Java 17 for Android build..."
export JAVA_HOME=/usr/local/opt/openjdk@17
export PATH="/usr/local/opt/openjdk@17/bin:$PATH"

echo "Java version:"
java -version

echo ""
echo "Starting Android app..."
cd "$(dirname "$0")"
npm run android
