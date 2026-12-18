
import { expect } from '@playwright/test';

export class BatchPage {
  constructor(page) {
    this.page = page;

    // Batch navigation
    this.batchMenu = page.getByRole('button', {
      name: 'Batch',
      exact: true
    });

    // Manage Batch page
    this.manageBatchHeading = page.getByText('Manage Batch', {
      exact: true
    });

    // Add New Batch
    this.addNewBatchButton = page.getByRole('menuitem', {
      name: 'Add New Batch',
      exact: true
    });

    this.batchDetailsDialog = page.getByText('Batch Details', {
      exact: true
    });

    // Batch table
    this.tableHeaders = page.locator('table thead th');

    this.tableRows = page.locator('tr.ng-star-inserted').filter({
      has: page.locator('button .pi-pencil')
    });

    // Pagination
    this.pagination = page.locator(
      '.pagination, .dataTables_paginate, nav[aria-label*="pagination" i], [class*="pagination"]'
    );

    // Header checkbox
    this.headerCheckbox = page.locator(
      'table thead input[type="checkbox"]'
    );
  }

  async clickBatchMenu() {
    await this.batchMenu.click();
  }

  async verifyManageBatchPage() {
    await expect(this.manageBatchHeading).toBeVisible();
    await expect(this.page).toHaveURL(/\/batch$/);
  }

  async verifyAddNewBatch(submenuName) {
    await expect(
      this.page.getByText(submenuName, { exact: true })
    ).toBeVisible();
  }

  // TC00B03: Verify heading
  async verifyElementOnBatchPage(element) {
    await expect(
      this.page.getByText(element, { exact: true })
    ).toBeVisible();
  }

  // TC00B04: Verify disabled Delete icon
  async verifyDisabledDeleteIcon() {
    const deleteButton = this.page
      .locator('mat-card-title')
      .getByRole('button');

    await expect(deleteButton).toBeVisible();
    await expect(deleteButton).toBeDisabled();
  }

  // TC00B05: Verify pagination
  async verifyPagination() {
    const pagination = this.page.locator('p-paginator');

    await expect(pagination).toBeVisible();

    await expect(
      pagination.locator('.p-paginator-page')
    ).toBeVisible();
  }

  // TC00B06 and TC00B07: Verify Edit and Delete icons
  async verifyIconInEachRow(element) {
    const rows = this.page.locator('tr').filter({
      has: this.page.locator('.action')
    });

    await expect(rows.first()).toBeVisible();

    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);

    const iconSelector =
      element === 'Edit'
        ? '.action .pi-pencil'
        : '.action .pi-trash';

    for (let i = 0; i < rowCount; i++) {
      await expect(
        rows.nth(i).locator(iconSelector)
      ).toBeVisible();
    }
  }

  // TC00B08: Verify checkbox in each row
  async verifyCheckboxInEachRow() {
    const rows = this.page.locator('table tr');
    const rowCount = await rows.count();

    expect(rowCount).toBeGreaterThan(0);

    let checkboxCount = 0;

    for (let i = 0; i < rowCount; i++) {
      const checkbox = rows.nth(i).locator('.p-checkbox');

      if (await checkbox.count() > 0) {
        await expect(checkbox.first()).toBeVisible();
        checkboxCount++;
      }
    }

    expect(checkboxCount).toBeGreaterThan(0);
  }

  // TC00B09: Verify datatable headers
  async verifyTableHeader(header) {
    await expect(
      this.tableHeaders.filter({ hasText: header })
    ).toBeVisible();
  }

  async verifyAllTableHeaders() {
    const expectedHeaders = [
      'Batch Name',
      'Batch Description',
      'Batch Status',
      'No Of Classes',
      'Program Name',
      'Edit / Delete'
    ];

    for (const header of expectedHeaders) {
      await this.verifyTableHeader(header);
    }
  }

  // TC00B10: Verify header checkbox
  async verifyHeaderCheckbox() {
    const visibleCheckbox = this.page.locator(
      'thead .p-checkbox-box[role="checkbox"]'
    );

    await expect(visibleCheckbox.first()).toBeVisible();
  }

  // TC00B11: Verify sort icon
  async verifySortIcon(header) {
    const headerCell = this.tableHeaders.filter({
      hasText: header
    });

    await expect(headerCell).toBeVisible();

    const sortIcon = headerCell.locator(
      'svg, i, [class*="sort" i], [aria-label*="sort" i]'
    );

    await expect(sortIcon.first()).toBeVisible();
  }

  // TC00B12: Click Add New Batch and verify dialog
  async clickAddNewBatchAndVerifyDialog() {
    await expect(this.addNewBatchButton).toBeVisible();

    await this.addNewBatchButton.click();

    await expect(this.batchDetailsDialog).toBeVisible();
  }

  async verifyAddNewBatchDialog(dialog) {
    await expect(this.addNewBatchButton).toBeVisible();

    await this.addNewBatchButton.click();

    await expect(this.batchDetailsDialog).toBeVisible();

    await this.inspectBatchForm();
  }

  // Inspect Batch form inputs
  async inspectBatchForm() {
    const inputs = await this.page.locator('input').evaluateAll(elements =>
      elements.map((el, index) => ({
        index,
        type: el.type,
        name: el.name,
        id: el.id,
        placeholder: el.placeholder,
        ariaLabel: el.getAttribute('aria-label'),
        outerHTML: el.outerHTML
      }))
    );

    console.log('BATCH FORM INPUTS:', inputs);
  }

  // Excel: Create Batch using Excel data
  async createBatch(data) {

    // Open Batch menu
    await this.clickBatchMenu();

    // Open Add New Batch dialog
    await expect(this.addNewBatchButton).toBeVisible();
    await this.addNewBatchButton.click();

    await expect(this.batchDetailsDialog).toBeVisible();

    // Select Program
    const programInput = this.page.getByRole('searchbox', {
      name: 'Select or type a program'
    });

    await expect(programInput).toBeVisible();

    await programInput.fill(String(data.ProgramName));

    console.log('Searching Program:', data.ProgramName);

    // Open autocomplete dropdown
    const dropdownButton = this.page.locator(
      'p-autocomplete button.p-autocomplete-dropdown'
    );

    await dropdownButton.click();

    // Wait for autocomplete panel
    const autocompletePanel = this.page.locator(
      '.p-autocomplete-panel:visible'
    );

    await expect(autocompletePanel).toBeVisible({
      timeout: 10000
    });

    // Get available programs
    const programOptions = autocompletePanel.locator(
      '.p-autocomplete-item'
    );

    const availablePrograms = await programOptions.allTextContents();

    console.log('AVAILABLE PROGRAMS:', availablePrograms);

    // Find matching program
    const matchingProgram = programOptions.filter({
      hasText: String(data.ProgramName)
    });

    await expect(matchingProgram.first()).toBeVisible();

    await matchingProgram.first().click();

    console.log('Program selected:', data.ProgramName);

    // Extract numeric suffix from Excel BatchName
    const batchNumber = String(data.BatchName).split('_').pop();

    console.log('Batch number:', batchNumber);

    // Enter only numeric Batch Number
    await this.page.locator('#batchName:visible')
      .fill(batchNumber);

    // Enter Description
    await this.page.locator('#batchDescription')
      .fill(String(data.Description));

    // Select Active status
   const activeOption = this.page
  .getByRole('dialog')
  .getByText('Active', { exact: true });

await expect(activeOption).toBeVisible();
await activeOption.click();
    

    // Enter Number of Classes
    await this.page.locator('#batchNoOfClasses')
      .fill(String(data.NumberOfClasses));

    // Save Batch
    await this.page.getByRole('button', {
      name: 'Save',
      exact: true
    }).click();

    console.log('Batch creation submitted:', data.BatchName);
  }

  // Excel: Verify created Batch
  async verifyCreatedBatch(data) {
  // Wait for the Batch table to load
  await this.page.locator('table tbody').waitFor({
    state: 'visible',
    timeout: 15000
  });

  // Print all visible table rows
  const rows = await this.page.locator('table tbody tr').allTextContents();

  console.log('BATCH TABLE ROWS:', rows);

  // Print any success or error messages
  const messages = await this.page.locator(
    '.p-toast-message, .alert, [role="alert"]'
  ).allTextContents();

  console.log('APPLICATION MESSAGES:', messages);

  // Check whether the batch exists anywhere on the page
  const batchText = this.page.getByText(String(data.BatchName), {
    exact: false
  });

  console.log(
    'BATCH NAME FOUND ON PAGE:',
    await batchText.count()
  );

  // Keep the original verification
  const batchRow = this.page.locator('table tbody tr')
    .filter({ hasText: String(data.BatchName) });

  await expect(batchRow).toBeVisible({ timeout: 15000 });
}
//18th december // Add New Batch - UI Validation

async clickAddNewBatch() {
  await this.page.getByRole('menuitem', { name: 'Add New Batch' }).click();
}

async verifyAddBatchUIElement(element) {
  switch (element) {

    case 'Batch Name':
      await expect(
        this.page.getByText('Batch Name', { exact: true })
      ).toBeVisible();
      break;

    case 'Number of Classes':
      await expect(
        this.page.locator('#batchNoOfClasses')
      ).toBeVisible();
      break;

    case 'Description':
      await expect(
        this.page.locator('#batchDescription')
      ).toBeVisible();
      break;

    case 'Program Name dropdown':
      await expect(
        this.page.locator('input[placeholder="Select or type a program"]')
      ).toBeVisible();
      break;

  case 'Status radio buttons':
  await expect(
    this.page.locator('.radio').filter({ hasText: 'Active' })
  ).toBeVisible();

  await expect(
    this.page.locator('.radio').filter({ hasText: 'Inactive' })
  ).toBeVisible();
  break;
      await expect(
        this.page.getByText('Inactive', { exact: true })
      ).toBeVisible();
      break;

    default:
      throw new Error(`Unknown Batch UI element: ${element}`);
  }
}





}
