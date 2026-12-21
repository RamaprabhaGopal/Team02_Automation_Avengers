import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from './pages/LoginPage.js';
import { HomePage } from './pages/HomePage.js';
import { ProgramPage } from './pages/ProgramPage.js';
import { ProgramPage1 } from './pages/ProgramPagesubu.js';
import { BatchPage } from './pages/BatchPage.js';
import { LogoutPage } from './pages/LogoutPage.js';
import { BatchSubuPage } from './pages/BatchSubuPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  homePage: async ({ page }, use) => use(new HomePage(page)),
  programPage: async ({ page }, use) => use(new ProgramPage(page)),
  programPage1: async ({ page }, use) => use(new ProgramPage1(page)),
  batchPage: async ({ page }, use) => use(new BatchPage(page)),
  logoutPage: async ({ page }, use) => use(new LogoutPage(page)),
  batchSubuPage: async ({ page }, use) => {
  await use(new BatchSubuPage(page));
}
});

export const { Given, When, Then } = createBdd(test);