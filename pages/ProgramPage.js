import { expect } from '@playwright/test';

export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.program = page.locator('#program');
    this.addNewProgram = page.getByRole('menuitem', { name: /add new program/i });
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
    this.dialog = this.page.getByRole('dialog', {name: 'Program Details'});
    this.nameAsterisk = this.page.locator('label[for="programName"] span');
    this.statusAsterisk = this.page.locator('.radio lable span');
    this.programNameInput = this.page.locator('#programName');
    this.descriptionInput = this.page.locator('#programDescription');
    this.activeRadioButton = this.page.locator('p-radiobutton[ng-reflect-value="Active"] .p-radiobutton-box');
    this.inactiveRadioButton = this.page.locator('p-radiobutton[ng-reflect-value="Inactive"] .p-radiobutton-box');
    this.saveButton = this.page.getByRole('button', { name: 'Save' });
    this.cancelButton = this.page.getByRole('button', { name: 'Cancel' });
    this.closeButton = this.dialog.locator('button.p-dialog-header-close');
    this.searchBox = this.page.getByPlaceholder('Search');
    this.editButton = this.page.getByRole('button', { name: 'Edit' });
  }

  async verifyAddNewProgramSubMenu(){
    await expect(this.addNewProgram).toBeVisible();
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

///////////////// ADD PROGRAM UI VALIDATION ///////////////
  async VerifyProgramPageOnAddProgram(){
    await this.program.click();
    await expect(this.page).toHaveURL(
    'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/program'
    );    
  }
  async clickAddNewProgram(){
      await this.addNewProgram.click();
  }
  async verifyProgramDetailsDialog() {
   // console.log('Dialog count:', await this.page.locator('p-dialog').count());
    await expect(this.dialog).toBeVisible();
    await expect(this.dialog.locator('.p-dialog-title')).toHaveText('Program Details');
  }

  async verifyMandatoryFieldAsterisks() {
    await expect(this.nameAsterisk).toHaveText('*');
    await expect(this.nameAsterisk).toHaveCSS('color', 'rgb(255, 0, 0)');
    await expect(this.statusAsterisk).toHaveText('*');
    await expect(this.statusAsterisk).toHaveCSS('color', 'rgb(255, 0, 0)'); 
  }
  async verifyProgramNameTextBox() {
    await expect(this.programNameInput).toBeVisible();
  }
  async verifyDescriptionTextBox() {
    await expect(this.descriptionInput).toBeVisible();
  }
  async verifyRadioButtons() {
    await expect(this.activeRadioButton).toBeVisible();
    await expect(this.inactiveRadioButton).toBeVisible();
  }
  async verifySaveCancelButtons() {
    await expect(this.saveButton ).toBeVisible();
    await expect(this.cancelButton ).toBeVisible();
  }

  //////////////////////////ADD PROGRAM FUNCTIONAL VALIDATION//////////////////////////////////////
  async verifyProgramDialog() {
   // console.log('Dialog count:', await this.page.locator('p-dialog').count());
   await this.program.click();
   await this.addNewProgram.click();
   await expect(this.dialog).toBeVisible();
   await expect(this.dialog.locator('.p-dialog-title')).toHaveText('Program Details');
  }

  async clickSaveButton() {
    await this.saveButton.click();
  }

  async verifyMandatoryFieldValidation() {
    // Verify Program Name is mandatory
    await expect(this.programNameInput).toBeEmpty();
    // Verify Name required error message
    await expect(this.page.getByText('Program name is required')).toBeVisible();
    // Verify neither status is selected
    await expect(this.page.locator('#Active')).not.toBeChecked();
    await expect(this.page.locator('#Inactive')).not.toBeChecked();
    // Verify Status required error message
    await expect(this.page.getByText('Status is required')).toBeVisible();
}

async clickCancelButton() {
  await this.cancelButton.click();
}
async verifyProgramDetailsFormDisappears() {
  await expect(this.dialog).toBeHidden();
}
async clickCloseButton() {
  await this.closeButton.click();
}
async generateUniqueProgramName() {
    const programName = `Python-${Math.random().toString(36).substring(2, 6).replace(/[0-9]/g, 'a')}`;
    return programName;
}
async enterValidProgramDetails(programName) {
    await this.programNameInput.fill(programName);
    await this.descriptionInput.fill("Hackathon");
    await this.selectStatus('Active');
}
async selectStatus(status) {
  await this.dialog
    .locator(`p-radiobutton:has(input[id="${status}"]) .p-radiobutton-box`)
    .click();
}
async expectMessage(message) {
  await expect(this.page.getByText(message, { exact: false }).first()).toBeVisible();
}
async enterNumericProgramName() {
    await this.programNameInput.fill('program12345');
}
async searchProgram(programName) {
    await this.searchBox.fill(programName);
    await this.searchBox.press('Enter');
}
async verifyProgramDetails(programName) {
    await expect(this.page.locator('table').getByText(programName, { exact: false }).first()).toBeVisible();
}
}