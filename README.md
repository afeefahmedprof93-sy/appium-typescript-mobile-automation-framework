# Appium TypeScript Mobile Automation Framework

An Android automation framework built with Appium 2, WebdriverIO, TypeScript, Mocha, and Allure reporting. The suite targets the official WebdriverIO native demo app, so it can be cloned and run without access to a private mobile app.

## Tech Stack

- Appium 2 with UiAutomator2
- WebdriverIO
- TypeScript
- Mocha
- Allure reports
- Page Object Model
- GitHub Actions quality workflow

## Project Structure

```text
.
├── test
│   ├── config
│   ├── helpers
│   ├── screens
│   └── specs
├── scripts
├── apps
│   └── android
├── wdio.shared.conf.ts
└── wdio.android.conf.ts
```

## Prerequisites

- Node.js 20 or newer
- Java JDK 17 or newer
- Android SDK Platform Tools
- One connected Android device with USB debugging enabled

This project defaults to a lightweight SDK path at:

```text
~/Documents/Android
```

That folder should contain:

```text
~/Documents/Android/platform-tools/adb
~/Documents/Android/build-tools/<version>/aapt2
```

Appium uses `adb` to talk to the device and `aapt2` to inspect/install APKs. If you only downloaded Platform Tools, also install Android Build Tools using the Android command-line tools from:

[https://developer.android.com/studio#command-tools](https://developer.android.com/studio#command-tools)

Once `sdkmanager` is available at either `~/Documents/Android/cmdline-tools/bin/sdkmanager` or `~/Documents/Android/cmdline-tools/latest/bin/sdkmanager`, install Build Tools:

```bash
npm run android:install-build-tools
```

## Setup

```bash
npm install
npm run appium:drivers
npm run download:app
```

The UiAutomator2 driver is pinned to `4.2.3`, which is compatible with Appium `2.19.x`.

The demo APK is downloaded into `apps/android/wdio-native-demo.apk` and intentionally ignored by git.

Check the local Android/Appium setup:

```bash
npm run appium:doctor
```

## Run Tests

Connect an Android device, accept the USB debugging prompt, then run:

```bash
adb devices
```

If `adb` is not in your terminal path yet, run:

```bash
export PATH="$PATH:$HOME/Documents/Android/platform-tools"
adb devices
```

Start Appium in one terminal:

```bash
npm run appium:start
```

Run tests in a second terminal:

```bash
npm run test:android:external
```

WebdriverIO reports the 3 files under `test/specs` as 3 spec files. Those files contain 10 test cases total.

Run one area at a time while debugging:

```bash
npm run test:android:external:login
npm run test:android:external:forms
npm run test:android:external:swipe
```

Run only the smoke suite:

```bash
npm run test:android:smoke
```

If port `4723` is busy, run both commands with another port:

```bash
APPIUM_PORT=4725 npm run appium:start
APPIUM_AUTO_START=false APPIUM_PORT=4725 npm run test:android
```

Use a custom app path if needed:

```bash
ANDROID_APP_PATH=/absolute/path/to/app.apk npm run test:android
```

## Reporting

Generate and open the Allure report after a test run:

```bash
npm run report:generate
npm run report:open
```

Failed tests automatically capture screenshots under `screenshots/`.

## Demo Coverage

- 10 automated Android test cases
- Login tab visibility, field entry, and invalid credential behavior
- Forms tab text input, replacement text, and switch behavior
- Swipe page navigation in both directions

## Notes

This repo is designed to show practical mobile automation structure: reusable screen objects, platform-specific WebdriverIO config, reporting, CI wiring, and test data kept separate from specs.

## CI

The GitHub Actions workflow runs linting and TypeScript checks on pull requests to `main` and on manual dispatch. Device execution is intentionally local because real-device Appium runs require a connected Android device.
