import { test as base, createBdd } from 'playwright-bdd';
import fs from 'fs';
import { LoginPage } from './pages/LoginPage.js';
import { HomePage } from './pages/HomePage.js';
import { ProgramPage } from './pages/ProgramPage.js';
import { BatchPage } from './pages/BatchPage.js';
import { LogoutPage } from './pages/LogoutPage.js';

const SESSION_FILE = '.auth/session.json';

export const test = base.extend({
  context: async ({ context, $tags }, use) => {
    if (!$tags.includes('@noauth')) {
      if (!fs.existsSync(SESSION_FILE)) {
        throw new Error('Missing .auth/session.json. Global setup did not run.');
      }
      const data = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf8'));
      await context.addInitScript((entries) => {
        for (const [k, v] of Object.entries(entries)) {
          if (k !== 'lastRoute') sessionStorage.setItem(k, v);
        }
      }, data);
    }
    await use(context);
  },
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  programPage: async ({ page }, use) => use(new ProgramPage(page)),
  batchPage: async ({ page }, use) => use(new BatchPage(page)),
  logoutPage: async ({ page }, use) => use(new LogoutPage(page)),
});

export const { Given, When, Then } = createBdd(test);