import { expect } from '@playwright/test';

export class ProgramPage1 {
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
  async navigateToProgramPage() {
    await this.page.goto('/program');

    // Verify that the Program page is displayed
    await expect(
        this.page.locator('th[psortablecolumn="programName"]')
    ).toBeVisible();
}

async clickProgramNameSortArrow() {
        const programNameSort = this.page.locator(
        'th[psortablecolumn="programName"]'
    );

    await programNameSort.click();
}

  async verifyProgramNameAscendingOrder() {

    
    const programNameSort = this.page.locator(
        'th[psortablecolumn="programName"]'
    );

    await expect(programNameSort).toHaveAttribute(
        'aria-sort',
        'ascending'
    );

    console.log('Program Name sorted in ascending order');
}

async verifyProgramNamesDescending() {
     const programNameSort = this.page.locator(
        'th[psortablecolumn="programName"]'
    );

    await expect(programNameSort).toHaveAttribute(
        'aria-sort',
        'descending'
    );

    console.log('Program Name sorted in descending order');
}
async clickProgramDescriptionArrow() {

    // Close any open overlay
    const overlay = this.page.locator('.cdk-overlay-backdrop');

    if (await overlay.isVisible()) {
        await this.page.keyboard.press('Escape');
    }

    // Locate Program Description header
    const descriptionHeader = this.page.getByRole(
        'columnheader',
        { name: /Program Description/i }
    );

    // Locate sorting icon inside the header
    const sortingArrow = descriptionHeader.locator(
        'i.p-sortable-column-icon'
    );

    // Click sorting arrow
    await sortingArrow.click();
      await sortingArrow.click();
  
  }
async verifyProgramDescriptionAscending() {

    const programDescriptionSort = this.page.locator(
        'th[psortablecolumn="programDescription"]'
    );

    await expect(programDescriptionSort).toHaveAttribute(
        'aria-sort',
        'ascending'
    );

    console.log('Program Description sorted in ascending order');
}
async verifyProgramDescriptionDescending() {

    const programDescriptionSort = this.page.locator(
        'th[psortablecolumn="programDescription"]'
    );

    await expect(programDescriptionSort).toHaveAttribute(
        'aria-sort',
        'descending'
    );

    console.log('Program Description sorted in descending order');
}
async clickProgramStatusArrow() {

     // Locate overlay
    const overlay = this.page.locator(
        '.cdk-overlay-backdrop.cdk-overlay-backdrop-showing'
    );

    // Close overlay if visible
    if (await overlay.isVisible()) {
        await this.page.keyboard.press('Escape');
    }

    // Wait until overlay disappears
    await expect(overlay).toBeHidden();

    // Locate Program Status column
    const programStatusSort = this.page.locator(
        'th[psortablecolumn="programStatus"]'
    );

    // Click sorting header
    await programStatusSort.click()
      await programStatusSort.click()

}
async verifyProgramStatusAscending() {

    const programStatusSort = this.page.locator(
        'th[psortablecolumn="programStatus"]'
    );

    await expect(programStatusSort).toHaveAttribute(
        'aria-sort',
        'ascending'
    );

    console.log('Program Status sorted in ascending order');
}
async verifyProgramStatusDescending() {

    const programStatusSort = this.page.locator(
        'th[psortablecolumn="programStatus"]'
    );

    await expect(programStatusSort).toHaveAttribute(
        'aria-sort',
        'descending'
    );

    console.log('Program Status sorted in descending order');
}
}