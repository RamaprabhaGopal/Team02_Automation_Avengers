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
    this.secondFormField = page.locator('mat-form-field').nth(1);
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.welcomeText = page.getByText(/welcome/i).first();
    this.errorMessages = page.locator('mat-error, [role="alert"]');
    this.logo = page.locator('img.images');
    this.bannerImage = page.locator('.image-container');
    this.userAsterisk = this.firstFormField.locator('.mat-placeholder-required');
    this.passwordAsterisk = this.secondFormField.locator('.mat-placeholder-required');
    this.dropdownPlaceholder = this.roleDropdown.locator('.mat-select-placeholder, mat-label').first();
    this.dropdownOptions = page.locator('mat-option, [role="option"]');
    this.loginForm = page.locator('form, .login-container, mat-card').first();
    this.usernameLabel = page.locator('label, mat-label').filter({ hasText: /user/i }).first();
    this.passwordLabel = page.locator('label, mat-label').filter({ hasText: /password/i }).first();
    this.roleLabel = page.locator('label, mat-label').filter({ hasText: /role/i }).first();
    this.roleFormField = page.locator('mat-form-field').filter({
      has: page.locator('mat-select, select'),
    }).first();
    this.userPlaceholder = page.locator('label[for="username"]');
    this.passwordPlaceholder = page.locator('label[for="password"]');
  }

  // Locator helpers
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
    await this.welcomeText.waitFor({ state: 'visible' });
    logger.info('Logged-in session loaded');
  }

  // Data getters (no assertions)
  async extractBannerText() {
    logger.info('Extracting text from banner image using OCR');
    await this.logo.waitFor({ state: 'visible' });
    await this.logo.evaluate(
      (img) => img.complete || new Promise((res) => img.addEventListener('load', res))
    );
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

  async getBox(locator) {
    await locator.waitFor({ state: 'visible' });
    return locator.boundingBox();
  }

  getViewport() {
    return this.page.viewportSize();
  }

  async getDropdownOptionTexts() {
    logger.info('Opening role dropdown to read its options');
    await this.roleDropdown.waitFor({ state: 'visible' });
    await this.roleDropdown.click();
    await this.dropdownOptions.first().waitFor({ state: 'visible' });
    const texts = (await this.dropdownOptions.allTextContents()).map((t) => t.trim());
    await this.page.keyboard.press('Escape');
    return texts;
  }

  async getUserTextColor() {
    logger.info('Reading the user field text colour');
    await this.userPlaceholder.waitFor({ state: 'visible' });
    const color = await this.userPlaceholder.evaluate((el) => getComputedStyle(el).color);
    logger.info(`User text colour: ${color}`);
    return color;
  }
  async getPasswordTextColor() {
  logger.info('Reading the password field text colour');
  await this.passwordPlaceholder.waitFor({ state: 'visible' });
  const color = await this.passwordPlaceholder.evaluate((el) => getComputedStyle(el).color);
  logger.info(`Password text colour: ${color}`);
  return color;
}
async loginWithoutRole(username, password) {
  logger.info(`Logging in as user "${username}" without selecting a role`);
  await this.username.fill(username ?? '');
  await this.password.fill(password ?? '');
  logger.debug('Clicking Login button');
  await this.loginButton.click();
}
async loginUsingKeyboard(username, password, role) {
  logger.info(`Logging in with keyboard as "${username}" with role "${role}"`);
  await this.username.focus();
  await this.page.keyboard.type(username);
  await this.page.keyboard.press('Tab');
  await this.page.keyboard.type(password);
  await this.page.keyboard.press('Tab');
  await this.page.keyboard.press('Enter');
  await this.page.getByRole('option', { name: role, exact: true }).waitFor();
  await this.page.keyboard.type(role);
  await this.page.keyboard.press('Enter');
  await this.page.keyboard.press('Tab');
  await this.page.keyboard.press('Enter');
}

async loginUsingMouse(username, password, role) {
  logger.info(`Logging in with mouse as "${username}" with role "${role}"`);
  await this.username.click();
  await this.username.fill(username);
  await this.password.click();
  await this.password.fill(password);
  await this.roleDropdown.click();
  await this.page.getByRole('option', { name: role, exact: true }).click();
  await this.loginButton.click();
}
}