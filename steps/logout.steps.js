import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures.js';

Given('Admin is in home page', async ({ logoutPage }) => {
  await logoutPage.waitForHomePage();
});

When('Admin clicks on the logout in the menu bar', async ({ logoutPage }) => {
  await logoutPage.clickLogout();
});

Then('Admin should be redirected to login page', async ({ logoutPage }) => {
  await expect(logoutPage.page).toHaveURL(/login|\/$/i);
  await expect(logoutPage.loginButton).toBeVisible();
});