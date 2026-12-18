import { expect } from '@playwright/test';
import { getValidLogin } from '../utils/credentials.js';
import fs from 'fs';
import sharp from 'sharp';
import { createWorker } from 'tesseract.js';
import { logger } from '../utils/logger.js';

export class LoginPage {
  constructor(page) {
    this.page = page;

  // Locators
  this.username = page.getByLabel(/user/i).first();
  this.password = page.getByLabel(/password/i).first();
  this.roleDropdown = page.locator('select, mat-select, [role="combobox"]').first();
  this.firstFormField = page.locator('mat-form-field').first();
  this.loginButton = page.getByRole('button', { name: /login/i });
  this.welcomeText = page.getByText(/welcome/i).first();
  this.errorMessages = page.locator('mat-error, [role="alert"]');
  this.logo = page.locator('img.images');
  this.bannerImage = page.locator('.image-container');
  this.secondFormField = page.locator('mat-form-field').nth(1);
  this.passwordAsterisk = this.secondFormField.locator('.mat-placeholder-required');
this.dropdownPlaceholder = this.roleDropdown.locator('.mat-select-placeholder, mat-label').first();
this.dropdownOptions = this.page.locator('mat-option, option, [role="option"]');
this.loginForm = page.locator('form, .login-container, mat-card').first();
this.usernameLabel = page.locator('label, mat-label').filter({ hasText: /user/i }).first();
this.passwordLabel = page.locator('label, mat-label').filter({ hasText: /password/i }).first();
this.roleLabel = page.locator('label, mat-label').filter({ hasText: /role/i }).first();
this.roleFormField = page.locator('mat-form-field').filter({
  has: page.locator('mat-select, select'),
}).first();
  }

  roleOption(role) {
    return this.page.getByRole('option', { name: role, exact: true });
  }

  errorByText(text) {
    return this.errorMessages
      .filter({ hasText: text })
      .or(this.page.getByText(text))
      .first();
  }

  // Actions
  // async open() {
  //   logger.info(`Opening LMS app: ${process.env.BASE_URL}`);
  //   await this.page.goto(process.env.BASE_URL);
  //   logger.debug(`Page loaded: ${this.page.url()}`);
  // }
 async open() {
  logger.info(`Opening LMS app: ${process.env.BASE_URL}`);
  try {
    await this.page.goto(process.env.BASE_URL, {
      waitUntil: 'commit',
      timeout: 60000,
    });
    await this.username.waitFor({ state: 'visible', timeout: 60000 });
  } catch (error) {
    logger.error(`Failed to open ${process.env.BASE_URL}: ${error.message.split('\n')[0]}`);
    throw error;
  }
  logger.debug(`Page loaded: ${this.page.url()}`);
}

  async login(username, password, role) {
    const roleName = String(role || 'Admin').trim();
    logger.info(`Logging in as user "${username || '(empty)'}" with role "${roleName}"`);

    await this.username.fill(username ?? '');
    await this.password.fill(password ?? '');

    if (await this.roleDropdown.isVisible().catch(() => false)) {
      logger.debug(`Selecting role: ${roleName}`);
      await this.roleDropdown.click();
      await this.roleOption(roleName).click();
    } else {
      logger.warn('Role dropdown not visible, skipping role selection');
    }

    logger.debug('Clicking Login button');
    await this.loginButton.click();
  }

  async loginAsValidUser() {
    const { username, password, role } = getValidLogin();
    logger.info('Logging in with valid credentials from config');
    await this.login(username, password, role);
  }

async openLoggedIn() {
  logger.info('Opening app with saved session from .auth/session.json');
  if (!fs.existsSync('.auth/session.json')) {
    throw new Error('Missing .auth/session.json. Global setup did not run.');
  }
  const session = fs.readFileSync('.auth/session.json', 'utf8');
  await this.page.addInitScript((data) => {
    for (const [k, v] of Object.entries(JSON.parse(data))) {
      if (k !== 'lastRoute') sessionStorage.setItem(k, v);
    }
  }, session);
  await this.page.goto(process.env.BASE_URL);
  await this.expectLoggedIn();
}

  async extractBannerText() {
    logger.info('Extracting text from banner image using OCR');
    await expect(this.logo).toHaveJSProperty('complete', true);
    const buffer = await this.bannerImage.screenshot();

    const processed = await sharp(buffer)
      .grayscale()
      .resize({ width: 2400 })
      .threshold(150)
      .negate()
      .toBuffer();

    const worker = await createWorker('eng');
    try {
      const { data } = await worker.recognize(processed);
      const text = data.text.replace(/\s+/g, ' ').trim();
      logger.info(`OCR text extracted: "${text}"`);
      return text;
    } catch (error) {
      logger.error(`OCR failed: ${error.message}`);
      throw error;
    } finally {
      await worker.terminate();
    }
  }

  // Assertions
  async expectLoggedIn() {
    logger.info('Verifying user is logged in (welcome text visible)');
    await expect(this.welcomeText).toBeVisible();
    logger.info('Login verified');
  }

  async expectLoginError(message) {
    const text = String(message ?? '').trim();
    if (!text) {
      logger.error('Expected error message is empty, check the Excel row and excel-util.js');
      throw new Error('errorMessage from Excel is empty, check the sheet row and excel-util.js');
    }
    logger.info(`Verifying login error message: "${text}"`);
    await expect(this.errorByText(text)).toBeVisible();
  }

  async expectLoginPageDisplayed() {
    logger.info('Verifying login page is displayed');
    await expect(this.page).toHaveURL(new RegExp(process.env.BASE_URL.replace(/\/$/, '')));
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    logger.info('Login page elements verified');
  }

  async expectLogoDisplayed() {
    logger.info('Verifying application logo is displayed');
    await expect(this.logo).toBeVisible();
    await expect(this.logo).toHaveAttribute('src', /LMS-logo\.jpg/);
    await expect(this.logo).toHaveJSProperty('complete', true);
    logger.info('Application logo verified');
  }
async expectSingleDropdown() {
  logger.info('Checking the role dropdown is displayed');
  await expect(this.roleDropdown).toBeVisible();
  await expect(this.roleDropdown).toBeEnabled();
}

async expectFirstFieldText(expectedText) {
  logger.info(`Checking first text field shows "${expectedText}"`);
  await expect(this.username).toBeVisible();
  await expect(this.firstFormField).toContainText(new RegExp(expectedText, 'i'));
}
async expectSecondFieldText(expectedText) {
  logger.info(`Checking second text field shows "${expectedText}"`);
  await expect(this.password).toBeVisible();
  await expect(this.secondFormField).toContainText(new RegExp(expectedText, 'i'));
}

async expectAsteriskForUserField() {
  logger.info('Checking required asterisk is displayed for the user field');
  await expect(this.userAsterisk).toBeVisible();
  await expect(this.userAsterisk).toHaveText(/\*/);
}

async expectAsteriskForPasswordField() {
  logger.info('Checking required asterisk is displayed for the password field');
  await expect(this.passwordAsterisk).toBeVisible();
  await expect(this.passwordAsterisk).toHaveText(/\*/);
}

async expectDropdownPlaceholder(expectedText) {
  logger.info(`Checking dropdown shows placeholder "${expectedText}"`);
  await expect(this.roleDropdown).toBeVisible();
  await expect(this.dropdownPlaceholder).toContainText(new RegExp(expectedText.trim(), 'i'));
}
async expectDropdownOptions(expectedOptions) {
  logger.info(`Checking dropdown options: ${expectedOptions.join(', ')}`);
  await expect(this.roleDropdown).toBeVisible();
  await this.roleDropdown.click();

  await expect(this.dropdownOptions.first()).toBeVisible();

  const texts = (await this.dropdownOptions.allTextContents()).map(t => t.trim().toLowerCase());
  logger.info(`Dropdown rendered options: ${texts.join(', ')}`);

  for (const expected of expectedOptions) {
    expect(texts).toContain(expected.trim().toLowerCase());
  }

  await this.page.keyboard.press('Escape');
}
async expectLoginFormCentered() {
  logger.info('Checking the login form is centred on the page');

  await expect(this.loginForm).toBeVisible();
  await this.loginForm.scrollIntoViewIfNeeded();

  const box = await this.loginForm.boundingBox();
  const viewport = this.page.viewportSize();

  expect(box, 'Login form has no bounding box').not.toBeNull();

  const formCenterX = box.x + box.width / 2;
  const formCenterY = box.y + box.height / 2;
  const pageCenterX = viewport.width / 2;
  const pageCenterY = viewport.height / 2;

  logger.debug(
    `Form center: (${formCenterX}, ${formCenterY}), page center: (${pageCenterX}, ${pageCenterY})`
  );

  expect(
    Math.abs(formCenterX - pageCenterX),
    'Login form is not horizontally centred'
  ).toBeLessThanOrEqual(50);

  logger.info(
    `Vertical offset from page center: ${Math.abs(formCenterY - pageCenterY).toFixed(1)}px`
  );
}
async expectLabelsLeftAligned() {
  logger.info('Checking Username, Password and Role labels are left-aligned with their fields');

  const fields = [
    { name: 'Username', label: this.usernameLabel, field: this.username },
    { name: 'Password', label: this.passwordLabel, field: this.password },
    { name: 'Role', label: this.roleLabel, field: this.roleDropdown },
  ];

  const leftTolerance = 8;

  for (const { name, label, field } of fields) {
    await expect(label, `${name} label is not visible`).toBeVisible();
    await expect(field, `${name} field is not visible`).toBeVisible();

    const labelBox = await label.boundingBox();
    const fieldBox = await field.boundingBox();

    expect(labelBox, `${name} label has no bounding box`).not.toBeNull();
    expect(fieldBox, `${name} field has no bounding box`).not.toBeNull();

    const leftDiff = Math.abs(labelBox.x - fieldBox.x);
    logger.debug(`${name} label left=${labelBox.x}, field left=${fieldBox.x}, diff=${leftDiff}`);

    expect(
      leftDiff,
      `${name} label is not left-aligned with its field (off by ${leftDiff.toFixed(1)}px)`
    ).toBeLessThanOrEqual(leftTolerance);
  }
}

}