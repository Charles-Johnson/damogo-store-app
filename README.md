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