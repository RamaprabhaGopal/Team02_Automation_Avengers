import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from './pages/LoginPage.js';
import { HomePage } from './pages/HomePage.js';
import { ProgramPage } from './pages/ProgramPage.js';
import { BatchPage } from './pages/BatchPage.js';
import { LogoutPage } from './pages/LogoutPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  programPage: async ({ page }, use) => use(new ProgramPage(page)),
  batchPage: async ({ page }, use) => use(new BatchPage(page)),
  logoutPage: async ({ page }, use) => use(new LogoutPage(page)),
});

export const { Given, When, Then } = createBdd(test);