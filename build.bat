@ECHO OFF
echo "Starting build..."
node build.js %*

cd android
gradlew assembleRelease
cd ..
