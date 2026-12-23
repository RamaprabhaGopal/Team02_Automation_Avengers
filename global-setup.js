import { chromium, expect } from '@playwright/test';
import fs from 'fs';
import 'dotenv/config';
import { LoginPage } from './pages/LoginPage.js';

export default async function globalSetup() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.loginAsValidUser();
    await expect(loginPage.welcomeText).toBeVisible();

    const session = await page.evaluate(() => JSON.stringify(sessionStorage));
    fs.mkdirSync('.auth', { recursive: true });
    fs.writeFileSync('.auth/session.json', session);
  } finally {
    await browser.close();
  }
}