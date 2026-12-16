import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from './pages/LoginPage.js';
import { ProgramPage } from './pages/ProgramPage.js';
import { BatchPage } from './pages/BatchPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  programPage: async ({ page }, use) => use(new ProgramPage(page)),
  batchPage: async ({ page }, use) => use(new BatchPage(page)),
});

export const { Given, When, Then } = createBdd(test);