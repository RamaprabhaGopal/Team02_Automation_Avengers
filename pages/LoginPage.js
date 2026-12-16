import { expect } from '@playwright/test';
import { getValidLogin } from '../utils/credentials.js';
import fs from 'fs';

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
    await this.page.goto(process.env.BASE_URL);
  }

  async login(username, password, role) {
    const roleName = String(role || 'Admin').trim();

    await this.username.fill(username ?? '');
    await this.password.fill(password ?? '');

    if (await this.roleDropdown.isVisible().catch(() => false)) {
      await this.roleDropdown.click();
      await this.roleOption(roleName).click();
    }
    await this.loginButton.click();
  }

  async loginAsValidUser() {
    const { username, password, role } = getValidLogin();
    await this.login(username, password, role);
  }

  async openLoggedIn() {
    const session = fs.readFileSync('.auth/session.json', 'utf8');
    await this.page.addInitScript((data) => {
      for (const [k, v] of Object.entries(JSON.parse(data))) {
        if (k !== 'lastRoute') sessionStorage.setItem(k, v);
      }
    }, session);
    await this.open();
    await this.expectLoggedIn();
  }

  // Assertions
  async expectLoggedIn() {
    await expect(this.welcomeText).toBeVisible();
  }

  async expectLoginError(message) {
    const text = String(message ?? '').trim();
    if (!text) {
      throw new Error('errorMessage from Excel is empty check the sheet row and excel-util.js');
    }
    await expect(this.errorByText(text)).toBeVisible();
  }

  async expectLoginPageDisplayed() {
    await expect(this.page).toHaveURL(new RegExp(process.env.BASE_URL.replace(/\/$/, '')));
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}