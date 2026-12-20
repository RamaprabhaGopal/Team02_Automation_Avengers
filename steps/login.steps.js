import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';
import { getRole,getValidLogin } from '../utils/credentials.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';
import { isGrayOnWhite } from '../utils/color-util.js';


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
  await expect(loginPage.welcomeText).toBeVisible();
});

Then('Admin should see the error message from Excel', async ({ loginPage }) => {
  const text = String(expectedError ?? '').trim();
  if (!text) {
    throw new Error('errorMessage from Excel is empty, check the sheet row and excel-util.js');
  }
  logger.info(`STEP: Admin should see error message "${text}"`);
  await expect(loginPage.errorByText(text)).toBeVisible();
});

Then('Admin should land on the login page', async ({ page, loginPage }) => {
  logger.info('STEP: Admin should land on the login page');
  await expect(page).toHaveURL(new RegExp(process.env.BASE_URL.replace(/\/$/, '')));
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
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
  validUrlResponse = await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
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
  await expect(loginPage.logo).toBeVisible();
  await expect(loginPage.logo).toHaveAttribute('src', /LMS-logo\.jpg/);
  await expect(loginPage.logo).toHaveJSProperty('complete', true);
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
  await expect(loginPage.roleDropdown).toBeVisible();
  await expect(loginPage.roleDropdown).toBeEnabled();
});

Then('Admin should see {string} in the first text field', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" in the first text field`);
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.firstFormField).toContainText(new RegExp(expectedText, 'i'));
});

Then('Admin should see {string} in the second text field', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" in the second text field`);
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.secondFormField).toContainText(new RegExp(expectedText, 'i'));
});

Then(/Admin should see asterisk mark\(\*\) symbol next to text for user field/, async ({ loginPage }) => {
  logger.info('STEP: Admin should see asterisk mark(*) next to the user field');
  await expect(loginPage.userAsterisk).toBeVisible();
  await expect(loginPage.userAsterisk).toHaveText(/\*/);
});

Then('Admin should see asterisk mark symbol next to password text', async ({ loginPage }) => {
  logger.info('STEP: Admin should see asterisk mark next to the password field');
  await expect(loginPage.passwordAsterisk).toBeVisible();
  await expect(loginPage.passwordAsterisk).toHaveText(/\*/);
});

Then('Admin should see {string} placeholder in dropdown', async ({ loginPage }, expectedText) => {
  logger.info(`STEP: Admin should see "${expectedText}" placeholder in dropdown`);
  await expect(loginPage.roleDropdown).toBeVisible();
  await expect(loginPage.dropdownPlaceholder).toContainText(new RegExp(expectedText.trim(), 'i'));
});

Then('Admin should see {string}, {string}, {string} options in dropdown', async ({ loginPage }, opt1, opt2, opt3) => {
  logger.info(`STEP: Admin should see ${opt1}, ${opt2}, ${opt3} options in dropdown`);
  const actual = (await loginPage.getDropdownOptionTexts()).map((t) => t.toLowerCase());
  logger.info(`Dropdown rendered options: ${actual.join(', ')}`);

  for (const expected of [opt1, opt2, opt3]) {
    expect(actual).toContain(expected.trim().toLowerCase());
  }
});

Then('Admin should see login form on the centre of the page', async ({ loginPage }) => {
  logger.info('STEP: Admin should see the login form centred on the page');
  const box = await loginPage.getBox(loginPage.loginForm);
  const viewport = loginPage.getViewport();
  expect(box, 'Login form has no bounding box').not.toBeNull();

  const offsetX = Math.abs(box.x + box.width / 2 - viewport.width / 2);
  const offsetY = Math.abs(box.y + box.height / 2 - viewport.height / 2);
  logger.debug(`Offset from centre: x=${offsetX}px, y=${offsetY}px`);

  expect(offsetX, 'Login form is not horizontally centred').toBeLessThanOrEqual(50);
});

Then('Admin should see Username, Password and role labels left-aligned above their fields', async ({ loginPage }) => {
  logger.info('STEP: Admin should see field labels left-aligned with their fields');
  const fields = [
    { name: 'Username', label: loginPage.usernameLabel, field: loginPage.username },
    { name: 'Password', label: loginPage.passwordLabel, field: loginPage.password },
    { name: 'Role', label: loginPage.roleLabel, field: loginPage.roleDropdown },
  ];

  for (const { name, label, field } of fields) {
    const labelBox = await loginPage.getBox(label);
    const fieldBox = await loginPage.getBox(field);
    expect(labelBox, `${name} label has no bounding box`).not.toBeNull();
    expect(fieldBox, `${name} field has no bounding box`).not.toBeNull();

    const leftDiff = Math.abs(labelBox.x - fieldBox.x);
    logger.debug(`${name} label left=${labelBox.x}, field left=${fieldBox.x}, diff=${leftDiff}`);
    expect(
      leftDiff,
      `${name} label is not left-aligned with its field (off by ${leftDiff.toFixed(1)}px)`
    ).toBeLessThanOrEqual(8);
  }
});

Then('Admin should see login button', async ({ loginPage }) => {
  logger.info('STEP: Admin should see login button');
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.loginButton).toBeEnabled();
});

Then('Admin should see user text in gray color', async ({ loginPage }) => {
  logger.info('STEP: Admin should see user text in gray color');
  const color = await loginPage.getUserTextColor();
  const { isGray, blended } = isGrayOnWhite(color);
  expect(isGray, `Expected gray text but got ${color} (${blended} on white)`).toBe(true);
});

Then('Admin should see password text in gray color', async ({ loginPage }) => {
  logger.info('STEP: Admin should see password text in gray color');
  const color = await loginPage.getPasswordTextColor();
  const { isGray, blended } = isGrayOnWhite(color);
  expect(isGray, `Expected gray text but got ${color} (${blended} on white)`).toBe(true);
});



When('Admin clicks login in button after entering special character in username', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in with special characters in username');
  const d = getRow('Login', 'special_characters');
  logger.debug(`Excel row loaded: username="${d.username}"`);
  await loginPage.login(d.username, d.password, getRole());
});

Then('Admin should see Error message {string}', async ({ loginPage }, expectedMessage) => {
  logger.info(`STEP: Admin should see error message "${expectedMessage}"`);
  await expect(loginPage.errorByText(expectedMessage)).toBeVisible();
});
When('Admin has entered only the password and selected a role', async ({ loginPage }) => {
  logger.info('STEP: Admin enters only the password and selects a role');
  const d = getRow('Login', 'empty_username');
  logger.debug(`Excel row loaded: username="${d.username}"`);
  await loginPage.login(d.username, d.password, getRole());
});
When('Admin has entered only the username and selected a role', async ({ loginPage }) => {
  logger.info('STEP: Admin enters only the username and selects a role');
  const d = getRow('Login', 'empty_password');
  logger.debug(`Excel row loaded: username="${d.username}"`);
  await loginPage.login(d.username, d.password, getRole());
});
When('Admin clicks login in button after entering valid username , role and wrong password', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in with valid username and role but a wrong password');
  const username = process.env.LOGIN_USERNAME;
  if (!username) throw new Error('LOGIN_USERNAME is not set. Add it to .env or Jenkins environment variables.');

  const d = getRow('Login', 'wrong_password');
  logger.debug('Wrong password loaded from Excel row "wrong_password"');
  await loginPage.login(username, d.password, getRole());
});
When('Admin has entered a valid username and password without selecting a role', async ({ loginPage }) => {
  logger.info('STEP: Admin enters valid username and password without selecting a role');
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  if (!username || !password) {
    throw new Error('LOGIN_USERNAME or LOGIN_PASSWORD is not set. Add them to .env or Jenkins environment variables.');
  }
  await loginPage.loginWithoutRole(username, password);
});
When('Admin clicks login in button after selecting a invalid role and entering valid username ,password', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in with valid username and password but a mismatched role');
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  if (!username || !password) {
    throw new Error('LOGIN_USERNAME or LOGIN_PASSWORD is not set in .env / Jenkins environment.');
  }
  await loginPage.login(username, password, 'Student');
});

When('Admin clicks login in button after entering a valid credential through keyboard', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in using keyboard only');
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  const role = process.env.LOGIN_ROLE;
  if (!username || !password || !role) {
    throw new Error('LOGIN_USERNAME, LOGIN_PASSWORD or LOGIN_ROLE is not set in .env / Jenkins environment.');
  }
  await loginPage.loginUsingKeyboard(username, password, role);
});

When('Admin clicks login in button after entering a valid credential through mouse', async ({ loginPage }) => {
  logger.info('STEP: Admin logs in using mouse clicks');
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  const role = process.env.LOGIN_ROLE;
  if (!username || !password || !role) {
    throw new Error('LOGIN_USERNAME, LOGIN_PASSWORD or LOGIN_ROLE is not set in .env / Jenkins environment.');
  }
  await loginPage.loginUsingMouse(username, password, role);
});