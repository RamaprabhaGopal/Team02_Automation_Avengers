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
    this.roleDropdown = page.getByRole('combobox').first();
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.welcomeText = page.getByText(/welcome/i).first();
    this.errorMessages = page.locator('mat-error, [role="alert"]');
    this.logo = page.locator('img.images');
    this.bannerImage = page.locator('.image-container');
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
  async open() {
    logger.info(`Opening LMS app: ${process.env.BASE_URL}`);
    await this.page.goto(process.env.BASE_URL);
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
    const session = fs.readFileSync('.auth/session.json', 'utf8');
    await this.page.addInitScript((data) => {
      for (const [k, v] of Object.entries(JSON.parse(data))) {
        if (k !== 'lastRoute') sessionStorage.setItem(k, v);
      }
    }, session);
    await this.open();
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
}