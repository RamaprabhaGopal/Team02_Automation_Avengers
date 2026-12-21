
/*import { expect } from '@playwright/test';

export class BatchPage {
  constructor(page) {
    this.page = page;

    // Batch navigation button
    this.batchMenu = page.getByRole('button', {
      name: 'Batch',
      exact: true
    });

    // Manage Batch page title
    this.manageBatchHeading = page.getByText('Manage Batch', {
      exact: true
    });
  }

  // Navigate to Batch page
  async clickBatchMenu() {
    await this.batchMenu.click();
  }

  // Verify Manage Batch page
  async verifyManageBatchPage() {
    await expect(this.manageBatchHeading).toBeVisible();

    await expect(this.page).toHaveURL(/\/batch$/);
  }
//#TC00B02
// Verify Add New Batch submenu
async verifyAddNewBatch(submenuName) {
  await expect(
    this.page.getByText(submenuName, { exact: true })
  ).toBeVisible();
}


}
*/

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
    this.addNewBatchButton = page.getByRole('button', {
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

  // TC00B06 and TC00B07: Verify icons in each row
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
  
async verifyAddNewBatchDialog(dialog) {
  const addButton = this.page.getByText('Add New Batch', {
    exact: true
  });

  await expect(addButton).toBeVisible();
  await addButton.click();

  await expect(
    this.page.getByText(dialog, { exact: true })
  ).toBeVisible();
}

}

