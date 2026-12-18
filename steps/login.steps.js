import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';
import { getRole } from '../utils/credentials.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';

let expectedError;
let validUrlResponse;
let navigationError;

// Login
Given('Admin is on login Page', async ({ loginPage }) => {
  logger.info('STEP: Admin is on login page');
  await loginPage.open();
});

Given('Admin is logged in to LMS Portal', async ({ loginPage }) => {
  logger.info('STEP: Admin is logged in to LMS portal');
  await loginPage.openLoggedIn();
});

When('Admin clicks login in button after entering a valid credential', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in with valid credentials');
  await loginPage.loginAsValidUser();
});

When('Admin logs in using the {string} data from Excel', async ({ loginPage }, scenario) => {
  logger.info(`STEP: Admin logs in using Excel data for scenario "${scenario}"`);
  const d = getRow('Login', scenario);
  expectedError = d.errorMessage;
  logger.debug(`Excel row loaded: username="${d.username}", expectedError="${expectedError}"`);
  await loginPage.login(d.username, d.password, getRole());
});

Then('Admin should land on home page', async ({ loginPage }) => {
  logger.info('STEP: Admin should land on home page');
  await loginPage.expectLoggedIn();
});

Then('Admin should see the error message from Excel', async ({ loginPage }) => {
  logger.info(`STEP: Admin should see error message "${expectedError}"`);
  await loginPage.expectLoginError(expectedError);
});

Then('Admin should land on the login page', async ({ loginPage }) => {
  logger.info('STEP: Admin should land on the login page');
  await loginPage.expectLoginPageDisplayed();
});

// Browser and URL checks
Given('Admin is on the browser', async ({ page }) => {
  logger.info('STEP: Admin is on the browser (about:blank)');
  await page.goto('about:blank');
});

When('Admin enters the invalid LMS app URL', async ({ page }) => {
  const invalidUrl = process.env.INVALID_URL;
  if (!invalidUrl) {
    throw new Error('INVALID_URL is not set. Add it to .env or Jenkins environment variables.');
  }

  navigationError = undefined; 
  try {
    await page.goto(invalidUrl);
  } catch (error) {
    navigationError = error;
    logger.info(`Navigation failed as expected: ${error.message.split('\n')[0]}`);
  }
});

Then('Admin should receive application error', async () => {
  logger.info('STEP: Admin should receive application error');
  expect(navigationError, 'Expected navigation to fail').toBeDefined();
  expect(navigationError.message).toMatch(/ERR_/i);
});

When('Admin enters the valid LMS app URL', async ({ page }) => {
  const baseUrl = process.env.BASE_URL;
  if (!baseUrl) throw new Error('BASE_URL is not set.');
  logger.info(`STEP: Admin enters valid URL: ${baseUrl}`);
  validUrlResponse = await page.goto(baseUrl, { waitUntil: 'domcontentloaded'});
  logger.info(`Response status: ${validUrlResponse?.status()}`);
});

Then('Admin should see the link is not broken', async () => {
  logger.info('STEP: Admin should see the link is not broken');
  expect(validUrlResponse, 'No response received').not.toBeNull();
  expect(validUrlResponse.status(), 'Link is broken').toBeLessThan(400);
});

// Page content
Then('Admin should see the page title {string}', async ({ page }, expectedTitle) => {
  logger.info(`STEP: Admin should see page title "${expectedTitle}"`);
  logger.debug(`Actual page title: "${await page.title()}"`);
  await expect(page).toHaveTitle(expectedTitle);
});

Then('Admin should see the application logo', async ({ loginPage }) => {
  logger.info('STEP: Admin should see the application logo');
  await loginPage.expectLogoDisplayed();
});

Then('Admin should see company name below the app name', async ({ loginPage }) => {
  logger.info('STEP: Admin should see company name below the app name');
  const text = await loginPage.extractBannerText();

  const appNamePos = text.search(/Learning Management System/i);
  const companyPos = text.search(/Numpy\s*Ninja/i);
  logger.debug(`Text positions: appName=${appNamePos}, company=${companyPos}`);

  expect(appNamePos, 'App name not found in banner').toBeGreaterThanOrEqual(0);
  expect(companyPos, 'Company name not found in banner').toBeGreaterThanOrEqual(0);
  expect(appNamePos).toBeLessThan(companyPos);
  logger.info('Company name appears below the app name');
});
Then('Admin should see {string}', async ({ page }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}"`);
  const message = page.getByText(expectedText, { exact: false });
  await expect(message.first()).toBeVisible();
  logger.debug(`Verified text visible: "${expectedText}"`);
});

Then('Admin should see two text field', async ({ loginPage }) => {
  logger.info('STEP: Admin should see two text fields');
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
   await expect(loginPage.username).toBeEditable();
  await expect(loginPage.password).toBeEditable();
  logger.info('Both username and password fields are visible');
});

Then('Admin should see one dropdown', async ({ loginPage }) => {
  logger.info('STEP: Admin should see one dropdown');
  await loginPage.expectSingleDropdown();
});

Then('Admin should see {string} in the first text field', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" in the first text field`);
  await loginPage.expectFirstFieldText(expectedText);
});
Then('Admin should see {string} in the second text field', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" in the second text field`);
  await loginPage.expectSecondFieldText(expectedText);
});
Then(/Admin should see asterisk mark\(\*\) symbol next to text for user field/, async ({ loginPage }) => {
  logger.info('STEP: Admin should see asterisk mark(*) next to the user field');
  await loginPage.expectAsteriskForUserField();
});

Then('Admin should see asterisk mark symbol next to password text', async ({ loginPage }) => {
  logger.info('STEP: Admin should see asterisk mark next to the password field');
  await loginPage.expectAsteriskForPasswordField();
});

Then('Admin should see {string} placeholder in dropdown', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" placeholder in dropdown`);
  await loginPage.expectDropdownPlaceholder(expectedText);
});

Then('Admin should see {string}, {string}, {string} options in dropdown', async ({ loginPage }, opt1, opt2, opt3) => {
  logger.info(`STEP: Admin should see ${opt1}, ${opt2}, ${opt3} options in dropdown`);
  await loginPage.expectDropdownOptions([opt1, opt2, opt3]);
});
Then('Admin should see login form on the centre of the page', async ({ loginPage }) => {
  logger.info('STEP: Admin should see the login form centred on the page');
  await loginPage.expectLoginFormCentered();
});

Then('Admin should see Username, Password and role labels left-aligned above their fields', async ({ loginPage }) => {
  logger.info('STEP: Admin should see field labels left-aligned with their fields');
  await loginPage.expectLabelsLeftAligned();
});