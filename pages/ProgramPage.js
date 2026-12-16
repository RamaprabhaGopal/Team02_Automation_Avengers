import { expect } from '@playwright/test';

export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.menu = page.locator('#program');
    this.addMenuItem = page.getByRole('menuitem', { name: /add new program/i });
    this.dialog = page.locator('.p-dialog, p-dialog').first();
    this.nameInput = this.dialog.locator('input[type="text"], input:not([type])').first();
    this.descInput = this.dialog.locator('input[type="text"], input:not([type])').nth(1);
    this.saveButton = this.dialog.getByRole('button', { name: /save/i });
  }

  async openAddProgram() {
    this.page.on('response', async r => {
  if (r.url().includes('/api/saveprogram')) {
    console.log(r.status(), r.request().postData(), await r.text());
  }
});
    await this.menu.click();
    await this.addMenuItem.click();
    await expect(this.nameInput).toBeVisible();
  }

  async selectStatus(status) {
    await this.dialog
      .locator(`p-radiobutton:has(input[id="${status}"]) .p-radiobutton-box`)
      .click();
  }

  async fillAndSave(name, description, status = 'Active') {
    await this.nameInput.fill(String(name));
    await this.descInput.fill(String(description));
    await this.selectStatus(status);
    await this.saveButton.click();
  }

  async expectMessage(message) {
    await expect(this.page.getByText(message, { exact: false }).first()).toBeVisible();
  }
}