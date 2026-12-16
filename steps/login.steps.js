import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';
import { getRole } from '../utils/credentials.js';

let expectedError;

Given('Admin is on login Page', async ({ loginPage }) => {
  await loginPage.open();
});

Given('Admin is logged in to LMS Portal', async ({ loginPage }) => {
  await loginPage.openLoggedIn();
  await loginPage.expectLoggedIn();
});

When('Admin clicks login in button after entering a valid credential', async ({ loginPage }) => {
  await loginPage.loginAsValidUser();
});

When('Admin logs in using the {string} data from Excel', async ({ loginPage }, scenario) => {
  const d = getRow('Login', scenario);
  expectedError = d.errorMessage;
  await loginPage.login(d.username, d.password, getRole());
});

Then('Admin should land on home page', async ({ loginPage }) => {
  await loginPage.expectLoggedIn();
});

Then('Admin should see the error message from Excel', async ({ loginPage }) => {
  await loginPage.expectLoginError(expectedError);
});

Then('Admin should land on the login page', async ({ loginPage }) => {
  await loginPage.expectLoginPageDisplayed();
});