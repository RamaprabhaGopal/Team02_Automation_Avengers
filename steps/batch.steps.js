
import { Given, When, Then } from '../fixtures.js';
import { expect } from '@playwright/test';
import { getRow } from '../utils/excel-util.js';

Given(
  'Admin loads batch test data for {string} from Excel',
  async ({ page }, scenario) => {
    page.batchTestData = getRow('Batch', scenario);
    console.log('Batch test data:', page.batchTestData);
  }
);

When(
  'Admin creates a new Batch using Excel data',
  async ({ page, batchPage }) => {
    await batchPage.createBatch(page.batchTestData);
  }
);

Then(
  'Admin should see the newly created Batch',
  async ({ page, batchPage }) => {
    await batchPage.verifyCreatedBatch(page.batchTestData);
  }
);
When(
  'Admin clicks Batch on the navigation bar',
  async ({ batchPage }) => {
    await batchPage.clickBatchMenu();
  }
);

// TC00B01: Verify Manage Batch Page
Then(
  'Admin should be in the Manage Batch Page',
  async ({ batchPage }) => {
    await batchPage.verifyManageBatchPage();
  }
);

// TC00B02: Verify Add New Batch submenu
Then(
  'Admin should see submenu {string}',
  async ({ batchPage }, submenuName) => {
    await batchPage.verifyAddNewBatch(submenuName);
  }
);

// TC00B03: Batch heading
Then(
  'Admin should see the {string} on the Batch page',
  async ({ batchPage }, element) => {
    await batchPage.verifyElementOnBatchPage(element);
  }
);

// TC00B04: Disabled Delete icon
Then(
  'Admin should see the {string} under the header in disabled state',
  async ({ batchPage }, element) => {
    await batchPage.verifyDisabledDeleteIcon();
  }
);
// TC00B05: Pagination
Then(
  'Admin should see the {string} under the data table',
  async ({ batchPage }, element) => {
    await batchPage.verifyPagination();
  }
);

// TC00B06 and TC00B07: Edit and Delete icons
Then(
  'Admin should see the {string} icon in each row',
  async ({ batchPage }, element) => {
    await batchPage.verifyIconInEachRow(element);
  }
);

// TC00B08: Checkbox in each row
Then(
  'Admin should see the {string} in each row',
  async ({ batchPage }, element) => {
    if (element === 'Checkbox') {
      await batchPage.verifyCheckboxInEachRow();
    }
  }
);

// TC00B09: Datatable headers
Then(
  'Admin should see the {string} in the datatable',
  async ({ batchPage }, header) => {
    await batchPage.verifyTableHeader(header);
  }
);

// TC00B10: Header checkbox
Then(
  'Admin should see the {string} in the datatable header row',
  async ({ batchPage }, element) => {
    if (element === 'Checkbox') {
      await batchPage.verifyHeaderCheckbox();
    }
  }
);

// TC00B11: Sort icons
Then(
  'Admin should see the sort icon next to {string}',
  async ({ batchPage }, header) => {
    await batchPage.verifySortIcon(header);
  }
);

// TC00B12: Add New Batch dialog
Then(
  'Admin should see the {string} after clicking Add New Batch',
  async ({ batchPage }, dialog) => {
    await batchPage.verifyAddNewBatchDialog(dialog);
  }
);

//18th december// Add New Batch - Data Driven UI Validation

Given('Admin is on the Batch page', async ({ batchPage }) => {
  await batchPage.clickBatchMenu();
});

When('Admin clicks Add New Batch', async ({ batchPage }) => {
  await batchPage.clickAddNewBatch();
});

Then(
  'Admin should see the {string} on the Batch Details dialog box',
  async ({ batchPage }, element) => {
    await batchPage.verifyAddBatchUIElement(element);
  }
);