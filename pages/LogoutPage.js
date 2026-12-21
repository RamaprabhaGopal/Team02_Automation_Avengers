export class LogoutPage {
  constructor(page) {
    this.page = page;
    this.logoutButton = page.locator('#logout');
    this.loginButton = page.getByRole('button', { name: /login/i });
  }

  async waitForHomePage() {
    await this.logoutButton.waitFor({ state: 'visible' });
  }

  async clickLogout() {
    await this.logoutButton.click();
  }

  async waitForLoginPage() {
    await this.page.waitForURL(/login|\/$/i);
    await this.loginButton.waitFor({ state: 'visible' });
  }
}