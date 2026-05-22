import { join } from 'node:path';
import { config as sharedConfig } from './wdio.shared.conf.js';

const appPath =
  process.env.ANDROID_APP_PATH ?? join(process.cwd(), 'apps/android/wdio-native-demo.apk');
const udidCapability = process.env.ANDROID_UDID ? { 'appium:udid': process.env.ANDROID_UDID } : {};

export const config = {
  ...sharedConfig,
  capabilities: [
    {
      maxInstances: 1,
      platformName: 'Android',
      ...udidCapability,
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME ?? 'Android Device',
      ...(process.env.ANDROID_PLATFORM_VERSION
        ? { 'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION }
        : {}),
      'appium:app': appPath,
      'appium:appPackage': process.env.ANDROID_APP_PACKAGE ?? 'com.wdiodemoapp',
      'appium:appActivity': process.env.ANDROID_APP_ACTIVITY ?? 'com.wdiodemoapp.MainActivity',
      'appium:appWaitActivity':
        process.env.ANDROID_APP_WAIT_ACTIVITY ?? 'com.wdiodemoapp.MainActivity',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],
};
