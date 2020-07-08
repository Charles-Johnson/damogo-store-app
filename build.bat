@ECHO OFF
echo "Starting build..."
npx ts-node build.ts %*

cd android
if "%1" == "release" (
	call gradlew assembleRelease
) else (
	call gradlew installDebug
)
cd ..
