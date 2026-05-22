import { createWriteStream, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';

const releasesApi = 'https://api.github.com/repos/webdriverio/native-demo-app/releases/latest';
const outputPath = resolve('apps/android/wdio-native-demo.apk');

async function requestJson(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'appium-typescript-mobile-automation',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function download(url, destination) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'appium-typescript-mobile-automation',
    },
  });

  if (!response.ok || !response.body) {
    throw new Error(`APK download failed: ${response.status} ${response.statusText}`);
  }

  mkdirSync(dirname(destination), { recursive: true });
  await pipeline(response.body, createWriteStream(destination));
}

const release = await requestJson(releasesApi);
const apkAsset = release.assets.find((asset) => asset.name.toLowerCase().endsWith('.apk'));

if (!apkAsset) {
  throw new Error(`No APK asset found in latest release: ${release.html_url}`);
}

console.log(`Downloading ${apkAsset.name} from ${release.tag_name}...`);
await download(apkAsset.browser_download_url, outputPath);
console.log(`Saved demo app to ${outputPath}`);
