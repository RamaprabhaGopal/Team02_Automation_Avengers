import { expect } from '@playwright/test';
import { getValidLogin } from '../utils/credentials.js';
import fs from 'fs';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByLabel(/user/i).first();
    this.password = page.getByLabel(/password/i).first();
    this.roleDropdown = page.getByRole('combobox').first();
    this.loginButton = page.getByRole('button', { name: /login/i });
  }

  async open() {
    await this.page.goto(process.env.BASE_URL);
  }

  async login(username, password, role = 'Admin') {
    await this.username.fill(username ?? '');
    await this.password.fill(password ?? '');
    if (await this.roleDropdown.isVisible().catch(() => false)) {
      await this.roleDropdown.click();
      await this.page.getByRole('option', { name: role }).click();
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

  async expectLoggedIn() {
     
     await expect(this.page.getByText(/welcome/i).first()).toBeVisible();
  }

  async expectLoginError(message) {
    const escaped = message.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
    await expect(this.page.getByText(new RegExp(escaped, 'i')).first()).toBeVisible();
  }
}