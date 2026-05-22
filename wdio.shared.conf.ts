import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Options } from '@wdio/types';

const appiumHost = process.env.APPIUM_HOST ?? '127.0.0.1';
const appiumPort = Number(process.env.APPIUM_PORT ?? 4723);
const shouldAutoStartAppium = process.env.APPIUM_AUTO_START !== 'false';

export const config: Options.Testrunner = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  specs: ['./test/specs/**/*.ts'],
  suites: {
    smoke: ['./test/specs/**/*e2e.ts'],
  },
  exclude: [],
  maxInstances: 1,
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,
  hostname: appiumHost,
  port: appiumPort,
  path: '/',
  services: shouldAutoStartAppium
    ? [
        [
          'appium',
          {
            command: 'appium',
            args: {
              address: appiumHost,
              port: appiumPort,
              basePath: '/',
              relaxedSecurity: true,
            },
          },
        ],
      ]
    : [],
  framework: 'mocha',
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },
  beforeSession() {
    mkdirSync('screenshots', { recursive: true });
  },
  async afterTest(test, _context, result) {
    if (!result.passed) {
      const safeTitle = test.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      await browser.saveScreenshot(join('screenshots', `${Date.now()}-${safeTitle}.png`));
    }
  },
};
