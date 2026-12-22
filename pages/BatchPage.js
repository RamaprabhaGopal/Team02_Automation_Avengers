export class BatchPage {
  constructor(page) {
    this.page = page;

    // Batch navigation
    this.batchMenu = page.getByRole('button', { name: 'Batch', exact: true });
    this.manageBatchHeading = page.getByText('Manage Batch', { exact: true });
    this.addNewBatchButton = page.getByRole('menuitem', { name: 'Add New Batch', exact: true });
    this.overlayBackdrop = page.locator('.cdk-overlay-backdrop-showing');

    // Batch dialog
    this.batchDetailsDialog = page.getByRole('dialog');

    // Batch form fields
    this.programInput = page.getByRole('searchbox', { name: 'Select or type a program' });
    this.dropdownButton = page.locator('p-autocomplete button.p-autocomplete-dropdown');
    this.autocompletePanel = page.locator('.p-autocomplete-panel:visible');
    this.programOptions = this.autocompletePanel.locator('.p-autocomplete-item');
    this.batchNameInput = page.locator('#batchName:visible');
    this.batchPrefixInput = page.locator('#batchProg');
    this.batchDescriptionInput = page.locator('#batchDescription');
    this.batchNoOfClassesInput = page.locator('#batchNoOfClasses');

    // Buttons
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
    this.dialogCloseIcon = page.locator('[role="dialog"] .p-dialog-header-close');

    // Batch table
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.getByRole('row').filter({ has: page.locator('.pi-pencil') });
    this.actionRows = page.getByRole('row').filter({ has: page.locator('button') });
    this.checkboxRows = page.locator('table tbody tr');
    this.bodyRows = page.locator('table tbody tr');
    this.headerCheckbox = page.locator('table thead .p-checkbox-box');

    // Sortable headers
    this.batchNameHeader = page.getByRole('columnheader', { name: 'Batch Name' });
    this.batchDescriptionHeader = page.getByRole('columnheader', { name: 'Batch Description' });
    this.batchStatusHeader = page.getByRole('columnheader', { name: 'Batch Status' });
    this.noOfClassesHeader = page.getByRole('columnheader', { name: 'No Of Classes' });
    this.programNameHeader = page.getByRole('columnheader', { name: 'Program Name' });

    // Column cells
    this.batchNameCells = this.bodyRows.locator('td:nth-child(2)');
    this.batchDescriptionCells = this.bodyRows.locator('td:nth-child(3)');
    this.batchStatusCells = this.bodyRows.locator('td:nth-child(4)');
    this.noOfClassesCells = this.bodyRows.locator('td:nth-child(5)');
    this.programNameCells = this.bodyRows.locator('td:nth-child(6)');

    // Pagination
    this.paginationText = page.getByText(/^Showing \d+ to \d+ of \d+ entries$/);
    this.paginationButtons = page.getByRole('button').filter({ hasText: /^[1-9]\d*$/ });
    this.paginator = page.locator('p-paginator');

    // Edit Batch fields
    this.editBatchDialog = page.getByRole('dialog');
    this.editBatchName = this.editBatchDialog.locator('#batchName:visible');
    this.editBatchDescription = this.editBatchDialog.locator('#batchDescription');
    this.editBatchNoOfClasses = this.editBatchDialog.locator('#batchNoOfClasses');
    this.editBatchActive = this.editBatchDialog.locator('#Active');
    this.editBatchInactive = this.editBatchDialog.locator('#Inactive');

    // Search
    this.searchInput = page.locator(
      'input[placeholder*="Search" i], input[aria-label*="Search" i]'
    );

    // Delete Multiple Batches
    this.rowCheckboxBoxes = this.checkboxRows.locator('.p-checkbox-box');
    this.multipleDeleteButton = page.locator('mat-card-title').getByRole('button');
  }

  // --------------------------------------------------
  // Navigation
  // --------------------------------------------------

  async clickBatchMenu() {
    await this.batchMenu.waitFor({ state: 'visible', timeout: 10000 });
    await this.batchMenu.click();
    await this.addNewBatchButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickAddNewBatch() {
    await this.addNewBatchButton.click();
  }

  async openBatchDetailsDialog() {
    await this.clickBatchMenu();
    await this.addNewBatchButton.waitFor({ state: 'visible' });
    await this.clickAddNewBatch();
    await this.batchDetailsDialog.waitFor({ state: 'visible' });
  }

  async getBatchPageUrl() {
    return this.page.url();
  }

  async openBatchPage() {
    await this.clickBatchMenu();
    await this.manageBatchHeading.waitFor({ state: 'visible', timeout: 10000 });

    // close the Batch dropdown so its backdrop does not block clicks
    await this.page.keyboard.press('Escape');
    await this.overlayBackdrop.waitFor({ state: 'hidden', timeout: 5000 });

    await this.bodyRows.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async openBatchPageAndCloseMenu() {
    await this.clickBatchMenu();
    await this.page.keyboard.press('Escape');
    await this.addNewBatchButton.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // --------------------------------------------------
  // Locator getters
  // --------------------------------------------------

  getSubmenu(submenuName) {
    return this.page.getByText(submenuName, { exact: true });
  }

  getBatchHeading(element) {
    return this.page.getByText(element, { exact: true });
  }

  getDeleteButton() {
    return this.page.locator('mat-card-title').getByRole('button');
  }

  getTableHeader(header) {
    return this.tableHeaders.filter({ hasText: header });
  }

  getSortIcon(header) {
    return this.getTableHeader(header).locator(
      'svg, i, [class*="sort" i], [aria-label*="sort" i]'
    );
  }

  getRowIcon(element) {
    const iconSelector = element === 'Edit' ? '.pi-pencil' : '.pi-trash';
    return this.actionRows.locator(`td:last-child button:has(${iconSelector})`);
  }

  getRowCheckboxes() {
    return this.checkboxRows.locator('input[type="checkbox"]');
  }

  getBatchTableRows() {
    return this.page.locator('table tbody tr');
  }

  getBatchRow(batchName) {
    return this.getBatchTableRows().filter({ hasText: String(batchName) });
  }

  // --------------------------------------------------
  // Add Batch UI elements
  // --------------------------------------------------

  getAddBatchUIElement(element) {
    switch (element) {
      case 'Batch Name':
        return this.page.getByText('Batch Name', { exact: true });
      case 'Number of Classes':
        return this.batchNoOfClassesInput;
      case 'Description':
        return this.batchDescriptionInput;
      case 'Program Name dropdown':
        return this.page.locator('input[placeholder="Select or type a program"]');
      case 'Status radio buttons':
        return this.page.locator('.radio').filter({ hasText: 'Active' });
      default:
        throw new Error(`Unknown Batch UI element: ${element}`);
    }
  }

  getInactiveRadioButton() {
    return this.page.locator('.radio').filter({ hasText: 'Inactive' });
  }

  // --------------------------------------------------
  // Create Batch
  // --------------------------------------------------

  async createBatch(data) {
    await this.clickBatchMenu();
    await this.addNewBatchButton.waitFor({ state: 'visible' });
    await this.clickAddNewBatch();
    await this.batchDetailsDialog.waitFor({ state: 'visible' });

    // Select Program
    await this.programInput.waitFor({ state: 'visible' });
    await this.programInput.fill(String(data.ProgramName));
    await this.dropdownButton.click();
    await this.autocompletePanel.waitFor({ state: 'visible' });

    const matchingProgram = this.programOptions.filter({
      hasText: String(data.ProgramName)
    });

    const programCount = await matchingProgram.count();

    if (programCount === 0) {
      throw new Error(`Program "${data.ProgramName}" was not found in the dropdown.`);
    }

    await matchingProgram.first().click();

    // Enter Batch Name suffix
    const batchNumber = String(data.BatchName).split('_').pop();
    await this.batchNameInput.fill(batchNumber);

    await this.batchDescriptionInput.fill(String(data.Description));
    await this.batchNoOfClassesInput.fill(String(data.NumberOfClasses));

    await this.batchDetailsDialog
      .locator('p-radiobutton:has(input#Active) .p-radiobutton-box')
      .click();

    await this.saveButton.click();
  }

  async createBatchWithProgram({ programName, batchDigits, description, numberOfClasses }) {
    const option = this.programOptions.filter({ hasText: programName });

    await this.openBatchDetailsDialog();

    await this.programInput.click();
    await this.programInput.pressSequentially(programName, { delay: 50 });

    await option.first().waitFor({ state: 'visible', timeout: 5000 }).catch(async () => {
      await this.dropdownButton.click();
      await option.first().waitFor({ state: 'visible', timeout: 15000 });
    });
    await option.first().click();

    await this.page.waitForFunction(
      (name) => document.querySelector('#batchProg')?.value === name,
      programName
    );
    const prefix = await this.batchPrefixInput.inputValue();

    await this.batchNameInput.fill(String(batchDigits));
    await this.batchDescriptionInput.fill(String(description));
    await this.batchNoOfClassesInput.fill(String(numberOfClasses));
    await this.batchDetailsDialog
      .locator('p-radiobutton:has(input#Active) .p-radiobutton-box')
      .click();
    await this.saveButton.click();

    return prefix;
  }

  async getCreatedBatchRows() {
    await this.page.locator('table tbody').waitFor({ state: 'visible' });
    await this.page.waitForTimeout(2000);
    return await this.getBatchTableRows().allTextContents();
  }

  async selectProgramAndVerifyPrefix() {
    await this.dropdownButton.click();
    await this.autocompletePanel.waitFor({ state: 'visible' });
    await this.programOptions.first().waitFor({ state: 'visible' });

    const selectedProgram = (await this.programOptions.first().innerText()).trim();

    await this.programOptions.first().click();

    return selectedProgram;
  }

  async getBatchPrefix() {
    return await this.batchPrefixInput.inputValue();
  }

  async enterAlphabetsInBatchSuffix() {
    await this.batchNameInput.fill('abc');
  }

  async getBatchSuffixValidity() {
    return await this.batchNameInput.evaluate(element => element.validity.valid);
  }

  async getBatchSuffixPattern() {
    return await this.batchNameInput.getAttribute('pattern');
  }

  async attemptToEditBatchPrefix() {
    await this.batchPrefixInput.click();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.type('TEST');
  }

  async getBatchPrefixReadOnly() {
    return await this.batchPrefixInput.evaluate(element => element.readOnly);
  }

  async createBatchUsingMandatoryFields() {
    await this.dropdownButton.click();
    await this.autocompletePanel.waitFor({ state: 'visible' });
    await this.programOptions.first().waitFor({ state: 'visible' });

    const programName = (await this.programOptions.first().innerText()).trim();

    await this.programOptions.first().click();

    const suffix = `88${Date.now().toString().slice(-3)}`;

    await this.batchNameInput.fill(suffix);
    await this.batchNoOfClassesInput.fill('10');

    await this.page.locator(
      'p-radiobutton[ng-reflect-value="Active"] .p-radiobutton-box'
    ).click();

    await this.saveButton.click();

    return `${programName}_${suffix}`;
  }

  async leaveMandatoryFieldBlank(field) {
    if (field === 'Batch Name') {
      await this.batchNameInput.fill('');
    } else if (field === 'Number of Classes') {
      await this.batchNoOfClassesInput.fill('');
    } else if (field === 'Program Name') {
      // Keep Program Name unselected.
    } else {
      throw new Error(`Unknown mandatory field: ${field}`);
    }

    await this.saveButton.click();
  }

  async getMandatoryFieldValidity(field) {
    if (field === 'Batch Name') {
      return await this.batchNameInput.evaluate(element => element.validity.valid);
    }

    if (field === 'Number of Classes') {
      return await this.batchNoOfClassesInput.evaluate(element => element.validity.valid);
    }

    if (field === 'Program Name') {
      return await this.batchPrefixInput.getAttribute('class');
    }

    if (field === 'Description') {
      return await this.batchDescriptionInput.evaluate(element => element.validity.valid);
    }

    throw new Error(`Unknown mandatory field: ${field}`);
  }

  async enterValidBatchDataAndCancel() {
    await this.dropdownButton.click();
    await this.autocompletePanel.waitFor({ state: 'visible' });
    await this.programOptions.first().click();

    const suffix = `77${Date.now().toString().slice(-3)}`;

    await this.batchNameInput.fill(suffix);
    await this.batchNoOfClassesInput.fill('5');
    await this.cancelButton.click();
  }

  async clickBatchDialogCloseIcon() {
    await this.dialogCloseIcon.click();
  }

  // --------------------------------------------------
  // Edit Batch
  // --------------------------------------------------

  async openEditBatchDialog() {
    await this.page.keyboard.press('Escape');

    await this.manageBatchHeading.waitFor({ state: 'visible' });
    await this.actionRows.first().waitFor({ state: 'visible' });

    await this.getRowIcon('Edit').first().click();
    await this.editBatchDialog.waitFor({ state: 'visible' });
  }

  getEditBatchField(field) {
    switch (field) {
      case 'Batch Name':
        return this.editBatchName;
      case 'Description':
        return this.editBatchDescription;
      case 'Number of Classes':
        return this.editBatchNoOfClasses;
      default:
        throw new Error(`Unknown Edit Batch field: ${field}`);
    }
  }

  async updateEditBatchDescription(description) {
    await this.editBatchDescription.fill(description);
  }

  async updateEditBatchNumberOfClasses(number) {
    await this.editBatchNoOfClasses.fill(String(number));
  }

  async changeEditBatchStatus(status) {
    if (!['Active', 'Inactive'].includes(status)) {
      throw new Error(`Invalid Batch Status: ${status}`);
    }

    await this.page.locator(
      `p-radiobutton[ng-reflect-value="${status}"] .p-radiobutton-box`
    ).click();
  }

  async saveEditedBatch() {
    await this.saveButton.click();
  }

  async cancelEditedBatch() {
    await this.cancelButton.click();
  }

  // --------------------------------------------------
  // Search
  // --------------------------------------------------

  async searchBatch(searchText) {
    await this.searchInput.fill(searchText);
  }

  // --------------------------------------------------
  // Delete Batch
  // --------------------------------------------------

  getDeleteConfirmationDialog() {
    return this.page.locator('.p-confirm-dialog:visible');
  }

  getDeleteConfirmationButton(buttonName) {
    return this.getDeleteConfirmationDialog().getByRole('button', {
      name: buttonName,
      exact: true
    });
  }

  getDeleteConfirmationCloseIcon() {
    return this.getDeleteConfirmationDialog().locator('.p-dialog-header-close');
  }

  async clickDeleteIconOnFirstBatch() {
    const deleteIcon = this.getRowIcon('Delete').first();

    await deleteIcon.waitFor({ state: 'visible', timeout: 10000 });
    await deleteIcon.click();
  }

  async clickDeleteConfirmationButton(buttonName) {
    await this.getDeleteConfirmationButton(buttonName).click();
  }

  async clickDeleteConfirmationCloseIcon() {
    await this.getDeleteConfirmationCloseIcon().click();
  }

  async deleteBatchByName(name) {
    await this.searchBatch(name);
    const row = this.getBatchRow(name).first();
    await row.waitFor({ state: 'visible' });
    await row.locator('button:has(.pi-trash)').click();
    await this.getDeleteConfirmationDialog().waitFor({ state: 'visible' });
  }

  // --------------------------------------------------
  // Multiple Delete Batch
  // --------------------------------------------------

  getMultipleDeleteButton() {
    return this.getDeleteButton();
  }

  getBatchRowCheckboxes() {
    return this.checkboxRows.locator('.p-checkbox-box');
  }

  async selectMultipleBatches() {
    const checkboxes = this.getBatchRowCheckboxes();

    await checkboxes.nth(0).click();
    await checkboxes.nth(1).click();
  }

  async clickMultipleDeleteButton() {
    await this.getMultipleDeleteButton().click();
  }

  async getMultipleDeleteButtonEnabled() {
    return await this.getMultipleDeleteButton().isEnabled();
  }

  async isMultipleDeleteConfirmationVisible() {
    return await this.getDeleteConfirmationDialog().isVisible();
  }

  // --------------------------------------------------
  // Pagination
  // --------------------------------------------------

  getPaginationButtons() {
    return this.paginator.locator('button, a, .p-paginator-page');
  }

  getFirstPageButton() {
    return this.paginator.locator('.p-paginator-first');
  }

  getPreviousPageButton() {
    return this.paginator.locator('.p-paginator-prev');
  }

  getNextPageButton() {
    return this.paginator.locator('.p-paginator-next');
  }

  getLastPageButton() {
    return this.paginator.locator('.p-paginator-last');
  }

  getActivePageButton() {
    return this.paginator.locator('.p-paginator-page.p-highlight');
  }

  async clickNextPage() {
    await this.getNextPageButton().click();
  }

  async clickPreviousPage() {
    await this.getPreviousPageButton().click();
  }

  async clickFirstPage() {
    await this.getFirstPageButton().click();
  }

  async clickLastPage() {
    await this.getLastPageButton().click();
  }

  async getCurrentPageNumber() {
    return (await this.getActivePageButton().innerText()).trim();
  }

  async isFirstPageButtonDisabled() {
    return await this.getFirstPageButton().isDisabled();
  }

  async isPreviousPageButtonDisabled() {
    return await this.getPreviousPageButton().isDisabled();
  }

  async isNextPageButtonEnabled() {
    return await this.getNextPageButton().isEnabled();
  }

  async isLastPageButtonEnabled() {
    return await this.getLastPageButton().isEnabled();
  }

  async isNextPageButtonDisabled() {
    return await this.getNextPageButton().isDisabled();
  }

  // --------------------------------------------------
  // Sorting
  // --------------------------------------------------

  async clickSortHeader(header) {
    await header.waitFor({ state: 'visible' });
    await header.click();
  }

  async getTexts(cells) {
    return (await cells.allTextContents()).map(v => v.trim());
  }

  async getTextSortData(cells, order) {
    const byText = (a, b) => a.toLowerCase().localeCompare(b.toLowerCase());
    const actual = await this.getTexts(cells);
    const expected = [...actual].sort((a, b) =>
      order === 'ascending' ? byText(a, b) : byText(b, a)
    );
    return { actual, expected };
  }

  async getNumberSortData(cells, order) {
    const actual = (await this.getTexts(cells)).map(Number);
    const expected = [...actual].sort((a, b) =>
      order === 'ascending' ? a - b : b - a
    );
    return { actual, expected };
  }

  // --------------------------------------------------
  // Data driven
  // --------------------------------------------------

  async getBatchColumnIndex(columnName) {
    const headers = await this.tableHeaders.allTextContents();

    return headers.findIndex(
      header => header.trim().toLowerCase() === columnName.toLowerCase()
    );
  }
}