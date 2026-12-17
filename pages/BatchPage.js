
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
    //this.tableRows = page.locator('table tbody tr');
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

 
// TC00B06 and TC00B07: Verify Edit and Delete icons in each row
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
    const checkbox = rows.nth(i).locator(
      '.p-checkbox'
    );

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

  // TC00B11: Verify sort icon next to headers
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

  await expect(
    this.batchDetailsDialog
  ).toBeVisible();
// excell
await this.inspectBatchForm();

}
//excel 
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

async createBatch(data) {
  // Open Batch menu
  await this.clickBatchMenu();

  // Open Add New Batch dialog
  await expect(this.addNewBatchButton).toBeVisible();
  await this.addNewBatchButton.click();
  await expect(this.batchDetailsDialog).toBeVisible();

  // Select Program
  const programInput = this.page.locator(
    'input[placeholder="Select or type a program"]'
  );

  await programInput.fill(String(data.ProgramName));

  // Select matching program option
  const programOption = this.page.getByRole('option', {
    name: String(data.ProgramName),
    exact: true
  });

  await expect(programOption).toBeVisible();
  await programOption.click();

  // Enter Batch details
  await this.page.locator('#batchName:visible')
    .fill(String(data.BatchName));

  await this.page.locator('#batchDescription')
    .fill(String(data.Description));

  await this.page.locator('#Active').check();

  await this.page.locator('#batchNoOfClasses')
    .fill(String(data.NumberOfClasses));

  // Save
  await this.page.getByRole('button', {
    name: 'Save',
    exact: true
  }).click();
}
async verifyCreatedBatch(data) {
  const batchRow = this.page.locator('table tbody tr')
    .filter({ hasText: String(data.BatchName) });

  await expect(batchRow).toBeVisible();
  await expect(batchRow).toContainText(String(data.Description));
  await expect(batchRow).toContainText(String(data.ProgramName));
  await expect(batchRow).toContainText(String(data.NumberOfClasses));
}


async createBatch(data) {
  // 1. Open Batch menu
  await this.clickBatchMenu();

  // 2. Open Add New Batch dialog
  await this.addNewBatchButton.click();
  await expect(this.batchDetailsDialog).toBeVisible();

  // 3. Enter Program Name
  const programInput = this.page.locator(
    'input[placeholder="Select or type a program"]'
  );

  await programInput.fill(String(data.ProgramName));

  // 4. Open Program dropdown
  await this.page.locator(
    'button.p-autocomplete-dropdown'
  ).click();

  // 5. Select TeamTwoAvengers
  const listId = await programInput.getAttribute('aria-controls');
  const dropdown = this.page.locator(`#${listId}`);

  await expect(dropdown).toBeVisible();

  const programOption = dropdown.getByText(
    String(data.ProgramName),
    { exact: true }
  );

  await expect(programOption).toBeVisible();
  await programOption.click();

  // 6. Enter Batch Name
  await this.page.locator('#batchName:visible')
    .fill(String(data.BatchName));

  // 7. Enter Description
  await this.page.locator('#batchDescription')
    .fill(String(data.Description));
// Select Active status inside Add Batch dialog
await this.page
  .getByRole('dialog')
  .getByText('Active', { exact: true })
  .click();

  // 9. Enter Number of Classes
  await this.page.locator('#batchNoOfClasses')
    .fill(String(data.NumberOfClasses));

  // 10. Click Save
  await this.page.getByRole('button', {
    name: 'Save',
    exact: true
  }).click();
}


}
  




