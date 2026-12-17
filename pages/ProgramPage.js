import { expect } from '@playwright/test';

export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.menu = page.locator('#program');
    this.addMenuItem = page.getByRole('menuitem', { name: /add new program/i });
    this.manageProgramHeading = this.page.locator('mat-card-title .box').filter({ hasText: 'Manage Program' });
    this.multipleDeleteButton = this.page.locator('mat-card-title div.box button.p-button-danger');
    this.searchBar = page.locator('#filterGlobal');
    this.searchText = this.page.getByPlaceholder('Search...');
    // Program table column headers
    this.programNameHeader = this.page.locator('th[psortablecolumn="programName"]');
    this.programDescriptionHeader = this.page.locator('th[psortablecolumn="programDescription"]');
    this.programStatusHeader = this.page.locator('th[psortablecolumn="programStatus"]');
    this.programEditDeleteHeader = this.page.getByRole('columnheader', {name: 'Edit / Delete'});
    this.programNameCheckbox = this.page.locator('p-tableheadercheckbox input[type="checkbox"]');
    this.rowCheckboxes = this.page.locator('p-tablecheckbox [role="checkbox"]');
    this.sortableHeaders = this.page.locator('th.p-sortable-column');
    this.sortIcons = this.page.locator('th.p-sortable-column p-sorticon i.p-sortable-column-icon');
    this.paginationInfo = this.page.locator('text=/Showing \\d+ to \\d+ of \\d+ entries/i');
    this.paginationControls = this.page.locator('.p-paginator');
    this.footerMessage = this.page.locator('text=/In total there are \\d+ programs/i');

    this.dialog = page.locator('.p-dialog, p-dialog').first();
    this.nameInput = this.dialog.locator('input[type="text"], input:not([type])').first();
    this.descInput = this.dialog.locator('input[type="text"], input:not([type])').nth(1);
    this.saveButton = this.dialog.getByRole('button', { name: /save/i });
  }

  async verifyAddNewProgramSubMenu(){
    await expect(this.addMenuItem).toBeVisible();
  }
  async verifyManageProgramTitle(){
    await expect(this.manageProgramHeading).toBeVisible();
  }

  async verifyManageProgramHeadingAlignment() {
      await expect(this.manageProgramHeading).toBeVisible();

      const alignment = await this.manageProgramHeading.evaluate(element => {
          const style = window.getComputedStyle(element);
          const rect = element.getBoundingClientRect();

          return {
              textAlign: style.textAlign,
              left: rect.left,
              parentLeft: element.parentElement.getBoundingClientRect().left
          };
      });

      expect(alignment.textAlign).toBe('center');
      expect(alignment.left - alignment.parentLeft).toBeLessThanOrEqual(10);
  }

  async verifyMultilpeDeleteDisabled() {
    await expect(this.multipleDeleteButton).toBeDisabled();
  }
  async verifySearchbar() {
    await expect(this.searchBar).toBeVisible();
  }
  async verifySearchPlaceholder() {
    await expect(this.searchText).toBeVisible();
  }
  async verifyProgramTableHeader() {
    await expect(this.programNameHeader).toBeVisible();
    await expect(this.programDescriptionHeader).toBeVisible();
    await expect(this.programStatusHeader).toBeVisible();
    await expect(this.programEditDeleteHeader).toBeVisible();
  }
  async verifyCheckboxUnchecked() {
    await expect(this.programNameCheckbox).not.toBeChecked();
  }
  async verifyCheckboxUncheckedEachrow() {
    await expect(this.programNameCheckbox).not.toBeChecked();
  }
  async verifyEachRowCheckboxUnchecked() {
    const count = await this.rowCheckboxes.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
        await expect(this.rowCheckboxes.nth(i)).toHaveAttribute('aria-checked', 'false');
    }
  }
  async verifySortIconPresence() {
    const headerCount = await this.sortableHeaders.count();
    const iconCount = await this.sortIcons.count();
    // At least one sortable header should exist
    expect(headerCount).toBeGreaterThan(0);
    // Every sortable header should have a sort icon
    expect(iconCount).toBe(headerCount);
    for (let i = 0; i < headerCount; i++) {
      await expect(this.sortIcons.nth(i)).toBeVisible();
    }
  }
  async verifyEditDeleteIconPresence() {
    const rows = this.page.locator('table tbody tr');
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        const editButton = row.locator('#editProgram');
        const deleteButton = row.locator('#deleteProgram');
        await expect(editButton).toBeVisible();
        await expect(deleteButton).toBeVisible();
    }
  }

  async verifyPaginationPresence() {
    // Verify pagination information is visible
    await expect(this.paginationInfo).toBeVisible();
    // Get pagination text
    const paginationText = await this.paginationInfo.textContent();
    // Extract starting, ending and total records
    const match = paginationText.match(/Showing (\d+) to (\d+) of (\d+) entries/i);
    expect(match).not.toBeNull();
    const startRecord = Number(match[1]);
    const endRecord = Number(match[2]);
    const totalRecords = Number(match[3]);
    // Validate record numbers
    expect(startRecord).toBeGreaterThan(0);
    expect(endRecord).toBeGreaterThanOrEqual(startRecord);
    expect(totalRecords).toBeGreaterThanOrEqual(endRecord);
    // Verify pagination controls
    await expect(this.paginationControls).toBeVisible();
  }

  async verifyFooterMessage() {
    // Verify footer message is visible
    await expect(this.footerMessage).toBeVisible();
    // Get footer text
    const footerText = await this.footerMessage.textContent();
    // Extract total number of programs
    const match = footerText.match(/In total there are (\d+) programs/i);
    expect(match).not.toBeNull();
    const totalPrograms = Number(match[1]);
    // Verify total programs count
    expect(totalPrograms).toBeGreaterThanOrEqual(0);
}
 

  /////////////////////////////////////////////////////////////////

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