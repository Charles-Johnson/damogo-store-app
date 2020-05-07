# Uploading Test Builds

[Fastlane](https://docs.fastlane.tools/) has been set up for both Android and iOS
After uploading a test build, the relevant slack channel will be notified.
You'll need to provide the Slack URL initially which can be found in the GitLab project
settings.

## Android

Setup:
```
$ gem install bundler
$ bundle install
```

Upload a build to Google Play Internal Test Track:
```
$ cd android
$ bundle exec fastlane internal
```

## iOS

Setup:
```
$ xcode-select --install
$ gem install bundler
$ bundle install
```

Upload a build to TestFlight:
```
$ cd ios
$ bundle exec fastlane beta
```

## CodePush

Upload maintenance versions via CodePush:

Install appcenter-cli

```
npm install -g appcenter-cli
```

Login to appcenter through your browser

```
appcenter login
```

Make sure `build.json` includes the intended version number (X.Y.Z) and `android/app/build.gradle` 
has `versionName "X.Y"` and `MARKETING_VERSION = X.Y` in `ios/damogoStore.xcodeproj/project.pbxproj`

Release a new Android version X.Y

```
appcenter codepush release-react -a wcoding.damogo/damogo-store -t "X.Y" -d Production
```

Release a new iOS version X.Y

```
appcenter codepush release-react -a wcoding.damogo/damogo-store-1 -t "X.Y" -d Production
```