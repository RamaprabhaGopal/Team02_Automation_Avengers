
import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';

// --------------------------------------------------
// Excel-driven Batch creation
// --------------------------------------------------

Given(
  'Admin loads batch test data for {string} from Excel',
  async ({ page }, scenario) => {
    page.batchTestData = getRow('Batch', scenario);

    logger.info(`Loaded Batch test data for scenario: ${scenario}`);
  }
);

When(
  'Admin creates a new Batch using Excel data',
  async ({ page, batchPage }) => {
    logger.info('Starting Batch creation');

    await batchPage.createBatch(page.batchTestData);

    logger.info('Batch creation action completed');
  }
);

Then(
  'Admin should see the newly created Batch',
  async ({ page, batchPage }) => {
    logger.info('Verifying newly created Batch');

    await batchPage.searchBatch(page.batchTestData.BatchName);

    await expect(
      batchPage.getBatchRow(page.batchTestData.BatchName)
    ).toBeVisible({ timeout: 15000 });

    logger.info('Newly created Batch is visible');
  }
);

// --------------------------------------------------
// Batch Page Navigation
// --------------------------------------------------

When(
  'Admin clicks Batch on the navigation bar',
  async ({ page }) => {
    logger.info('Navigating to Batch page');

    const batchMenu = page.getByRole('button', {
      name: 'Batch',
      exact: true
    });

    await batchMenu.click();

    logger.info('Clicked Batch navigation menu');

    const addNewBatchButton = page.getByRole('menuitem', {
      name: 'Add New Batch',
      exact: true
    });

    await addNewBatchButton.waitFor({
      state: 'visible',
      timeout: 10000
    });
  }
);

Then(
  'Admin should be in the Manage Batch Page',
  async ({ batchPage, page }) => {
    logger.info('Verifying Manage Batch page');

    await expect(batchPage.manageBatchHeading).toBeVisible();
    await expect(page).toHaveURL(/\/batch$/);

    logger.info('Manage Batch page verified successfully');
  }
);

Then(
  'Admin should see submenu {string}',
  async ({ batchPage }, submenuName) => {
    logger.info(`Verifying Batch submenu: ${submenuName}`);

    await expect(
      batchPage.getSubmenu(submenuName)
    ).toBeVisible();

    logger.info(`Batch submenu verified: ${submenuName}`);
  }
);

Then(
  'Admin should see the {string} on the Batch page',
  async ({ batchPage }, element) => {
    logger.info(`Verifying Batch page element: ${element}`);

    await expect(
      batchPage.getBatchHeading(element)
    ).toBeVisible();

    logger.info(`Batch page element verified: ${element}`);
  }
);

// --------------------------------------------------
// Disabled Delete button
// --------------------------------------------------

Then(
  'Admin should see the {string} under the header in disabled state',
  async ({ batchPage }, element) => {
    logger.info(`Verifying ${element} button is disabled`);

    await expect(
      batchPage.getDeleteButton()
    ).toBeVisible();

    await expect(
      batchPage.getDeleteButton()
    ).toBeDisabled();

    logger.info(`${element} button is disabled`);
  }
);

// --------------------------------------------------
// Pagination
// --------------------------------------------------

Then(
  'Admin should see the {string} under the data table',
  async ({ batchPage }, element) => {
    logger.info(`Verifying ${element} under the Batch data table`);

    await expect(batchPage.paginationText).toBeVisible();
    await expect(batchPage.paginationButtons.first()).toBeVisible();

    logger.info(`${element} under the Batch data table verified`);
  }
);
// --------------------------------------------------
// Edit and Delete icons
// --------------------------------------------------

Then(
  'Admin should see the {string} icon in each row',
  async ({ batchPage }, element) => {
    logger.info(`Verifying ${element} icons in each Batch row`);

    const rows = batchPage.actionRows;

    await batchPage.page.waitForTimeout(5000);

    const rowCount = await rows.count();

    expect(rowCount).toBeGreaterThan(0);

    const icons = batchPage.getRowIcon(element);

    for (let i = 0; i < rowCount; i++) {
      await expect(icons.nth(i)).toBeVisible();
    }

    logger.info(`Verified ${element} icons in ${rowCount} Batch rows`);
  }
);

// --------------------------------------------------
// Checkbox in each row
// --------------------------------------------------

Then(
  'Admin should see the {string} in each row',
  async ({ batchPage }, element) => {
    if (element === 'Checkbox') {
      logger.info('Verifying checkboxes in Batch rows');

      const rows = batchPage.checkboxRows;

      await expect(rows.first()).toBeVisible();

      const rowCount = await rows.count();

      expect(rowCount).toBeGreaterThan(0);

      for (let i = 0; i < rowCount; i++) {
        const checkbox = rows.nth(i).locator('.p-checkbox-box');

        await expect(checkbox).toBeVisible();
      }

      logger.info(`Verified checkboxes in ${rowCount} Batch rows`);
    }
  }
);

// --------------------------------------------------
// Datatable headers
// --------------------------------------------------
Then(
  'Admin should see the {string} in the datatable',
  async ({ batchPage }, header) => {
    logger.info(`Verifying Batch table header: ${header}`);

    await expect(
      batchPage.getTableHeader(header)
    ).toBeVisible();

    logger.info(`Batch table header verified: ${header}`);
  }
);

Then(
  'Admin should see the {string} in the datatable header row',
  async ({ batchPage }, element) => {
    if (element === 'Checkbox') {
      logger.info('Verifying checkbox in Batch table header');

      await expect(
        batchPage.headerCheckbox
      ).toBeVisible();

      logger.info('Batch table header checkbox verified');
    }
  }
);

// --------------------------------------------------
// Sort icon
// --------------------------------------------------

Then(
  'Admin should see the sort icon next to {string}',
  async ({ batchPage }, header) => {
    logger.info(`Verifying sort icon next to: ${header}`);

    await expect(
      batchPage.getTableHeader(header)
    ).toBeVisible();

    await expect(
      batchPage.getSortIcon(header).first()
    ).toBeVisible();

    logger.info(`Sort icon verified for: ${header}`);
  }
);

// --------------------------------------------------
// Add New Batch dialog
// --------------------------------------------------

Then(
  'Admin should see the {string} after clicking Add New Batch',
  async ({ batchPage }, element) => {
    logger.info(`Verifying ${element} after clicking Add New Batch`);

    await expect(
      batchPage.batchDetailsDialog
    ).toBeVisible();

    logger.info(`${element} verified after clicking Add New Batch`);
  }
);
// --------------------------------------------------
// Add New Batch UI Validation
// --------------------------------------------------

Given(
  'Admin is on the Batch page',
  async ({ batchPage }) => {
    await batchPage.clickBatchMenu();
    //21 december check
    //await batchPage.checkOverlay();

    logger.info('Admin is on the Batch page');
  }
);

When(
  'Admin clicks Add New Batch',
  async ({ batchPage }) => {
    logger.info('Clicking Add New Batch');

    await batchPage.clickAddNewBatch();

    await batchPage.batchDetailsDialog.waitFor({
      state: 'visible',
      timeout: 10000
    });

    logger.info('Add New Batch dialog opened');
  }
);
Then(
  'Admin should see the {string} on the Batch Details dialog box',
  async ({ batchPage }, element) => {
    logger.info(`Verifying ${element} on Batch Details dialog`);

    await expect(batchPage.batchDetailsDialog).toBeVisible();

    await expect(
      batchPage.getAddBatchUIElement(element)
    ).toBeVisible();

    if (element === 'Status radio buttons') {
      await expect(
        batchPage.getInactiveRadioButton()
      ).toBeVisible();
    }

    logger.info(`${element} verified on Batch Details dialog`);
  }
);

// --------------------------------------------------
// Program Name Prefix
// --------------------------------------------------

Given(
  'Admin is on the Batch Details dialog box',
  async ({ batchPage }) => {
    await batchPage.openBatchDetailsDialog();
    logger.info('Opened Batch Details dialog');
  }
);

When(
  'Admin selects a program from the Program Name dropdown',
  async ({ batchPage }) => {
    logger.info('Selecting a program from Program Name dropdown');

    const programName =
      await batchPage.selectProgramAndVerifyPrefix();

    logger.info(`Selected program: ${programName}`);
  }
);

Then(
  'Admin should see the selected program name in the batch name prefix',
  async ({ batchPage }) => {
    logger.info('Verifying selected program name prefix');

    await expect(
      batchPage.batchPrefixInput
    ).not.toBeEmpty();

    logger.info('Selected program name prefix verified');
  }
);
// --------------------------------------------------
// Batch suffix validation
// --------------------------------------------------

When(
  'Admin enters alphabets in the batch name suffix',
  async ({ batchPage }) => {
    logger.info('Entering alphabets in Batch name suffix');

    await batchPage.enterAlphabetsInBatchSuffix();
    logger.info('Entered alphabets in Batch name suffix');
  }
);

Then(
  'Admin should see a suffix validation message',
  async ({ batchPage }) => {
    logger.info('Verifying Batch suffix validation');

    const pattern = await batchPage.getBatchSuffixPattern();
    expect(pattern).toBe('^[0-9]{0,5}$');

    const isValid = await batchPage.getBatchSuffixValidity();
    expect(isValid).toBe(false);

    logger.info('Batch suffix validation verified');
  }
);

// --------------------------------------------------
// Batch Prefix Read Only
// --------------------------------------------------

When(
  'Admin attempts to edit the batch name prefix',
  async ({ batchPage }) => {
    logger.info('Attempting to edit Batch name prefix');

    await batchPage.attemptToEditBatchPrefix();

    logger.info('Attempted to edit Batch name prefix');
  }
);
Then(
  'Admin should see the batch name prefix as read only',
  async ({ batchPage }) => {
    logger.info('Verifying Batch name prefix is read only');

    await expect(
      batchPage.batchPrefixInput
    ).toBeVisible();

    const isReadOnly =
      await batchPage.getBatchPrefixReadOnly();

    expect(isReadOnly).toBe(true);

    logger.info('Batch name prefix read-only validation passed');
  }
);

// --------------------------------------------------
// Create Batch using mandatory fields
// --------------------------------------------------

When(
  'Admin enters valid mandatory fields and saves the batch',
  async ({ batchPage }) => {
    logger.info('Creating Batch using mandatory fields');

    await batchPage.createBatchUsingMandatoryFields();

    logger.info('Submitted Batch using valid mandatory fields');
  }
);

Then(
  'Admin should see a successful batch creation message',
  async ({ batchPage }) => {
    await expect(
      batchPage.batchDetailsDialog
    ).toHaveCount(0);

    logger.info('Batch creation dialog closed successfully');
  }
);

// --------------------------------------------------
// Mandatory field validation
// --------------------------------------------------

When(
  'Admin leaves the {string} blank and saves the batch',
  async ({ batchPage }, field) => {
    logger.info(`Leaving mandatory field blank: ${field}`);

    await batchPage.leaveMandatoryFieldBlank(field);
    logger.info(`Mandatory field validation triggered for: ${field}`);
  }
  
);

Then(
  'Admin should see a validation message for the {string}',
  async ({ batchPage }, field) => {
    if (field === 'Program Name') {
      const className =
        await batchPage.getMandatoryFieldValidity(field);

      expect(className).toMatch(/ng-invalid/);
    } else {
      const isValid =
        await batchPage.getMandatoryFieldValidity(field);

      expect(isValid).toBe(false);
    }
  }
);

// --------------------------------------------------
// Cancel Batch creation
// --------------------------------------------------

When(
  'Admin enters valid batch data and clicks Cancel',
  async ({ batchPage }) => {
    logger.info('Entering Batch data and clicking Cancel');

    await batchPage.enterValidBatchDataAndCancel();
  }
);

Then(
  'Admin should see the Batch Details dialog closed',
  async ({ batchPage }) => {
    logger.info('Verifying Batch Details dialog is closed');

    await expect(
      batchPage.batchDetailsDialog
    ).toHaveCount(0);

    logger.info('Batch Details dialog closed successfully');
  }
);
// --------------------------------------------------
// Close Batch dialog
// --------------------------------------------------

When(
  'Admin clicks the Close icon',
  async ({ batchPage }) => {
    logger.info('Clicking Close icon on Batch dialog');

    await batchPage.clickBatchDialogCloseIcon();
    logger.info('Clicked Close icon on Batch dialog');
  }
);

Then(
  'Admin should see the Batch dialog closed',
  async ({ batchPage }) => {
    logger.info('Verifying Batch dialog is closed');

    await expect(
      batchPage.batchDetailsDialog
    ).toHaveCount(0);

    logger.info('Batch dialog closed successfully');
  }
);

// --------------------------------------------------
// Edit Batch dialog
// --------------------------------------------------

When(
  'Admin clicks the edit icon',
  async ({ batchPage }) => {
    logger.info('Clicking Edit Batch icon');

    await batchPage.openEditBatchDialog();

    logger.info('Edit Batch dialog opening action completed');
  }
);

Then(
  'Admin should see the Batch Details dialog box',
  async ({ batchPage }) => {
    await expect(
      batchPage.editBatchDialog
    ).toBeVisible();

    logger.info('Edit Batch dialog is visible');
  }
);

Given(
  'Admin has opened the Edit Batch dialog',
  async ({ batchPage }) => {
    logger.info('Opening Edit Batch dialog');

    await batchPage.clickBatchMenu();
    await batchPage.openEditBatchDialog();
  }
);

// --------------------------------------------------
// Edit Batch Name field
// --------------------------------------------------

When(
  'Admin checks the {string} field',
  async ({ batchPage }, field) => {
    logger.info(`Checking Edit Batch field: ${field}`);

    await batchPage.getEditBatchField(field).waitFor({
      state: 'visible'
    });
  }
);
Then(
  'Admin should see the field as disabled',
  async ({ batchPage }) => {
    logger.info('Verifying Edit Batch name field is disabled');

    await expect(
      batchPage.editBatchName
    ).toBeDisabled();

    logger.info('Edit Batch name field is disabled');
  }
);

// --------------------------------------------------
// Invalid Edit data
// --------------------------------------------------

When(
  'Admin updates the {string} with invalid data and clicks Save',
  async ({ batchPage }, field) => {
    logger.info(`Updating Edit Batch with invalid data: ${field}`);

    if (field === 'Description') {
      await batchPage.updateEditBatchDescription('123');
    } else if (field === 'Number of Classes') {
      await batchPage.updateEditBatchNumberOfClasses(0);
    } else {
      throw new Error(`Unknown Edit Batch field: ${field}`);
    }

    await batchPage.saveEditedBatch();

    logger.info(`Submitted invalid Batch update for field: ${field}`);
  }
);

// --------------------------------------------------
// Valid Edit Batch update
// --------------------------------------------------

When(
  'Admin updates the batch with valid data and clicks Save',
  async ({ batchPage }) => {
    logger.info('Updating Batch with valid data');

    await batchPage.updateEditBatchDescription(
      `Updated SDET ${Date.now()}`
    );

    await batchPage.updateEditBatchNumberOfClasses(25);

    await batchPage.saveEditedBatch();

    logger.info('Submitted valid Batch update');
  }
);

Then(
  'Admin should see a successful batch update message',
  async ({ batchPage }) => {
    await expect(
      batchPage.editBatchDialog
    ).toHaveCount(0);

    logger.info('Batch update completed successfully');
  }
);

// --------------------------------------------------
// Cancel Edit Batch
// --------------------------------------------------

When(
  'Admin updates the batch with valid data and clicks Cancel',
  async ({ batchPage }) => {
    logger.info('Updating Batch and clicking Cancel');

    await batchPage.updateEditBatchDescription(
      `Cancel Test ${Date.now()}`
    );

    await batchPage.cancelEditedBatch();
  }
);

Then(
  'Admin should see the Edit Batch dialog closed',
  async ({ batchPage }) => {
    await expect(
      batchPage.editBatchDialog
    ).toHaveCount(0);

    logger.info('Edit Batch dialog closed successfully');
  }
);

// --------------------------------------------------
// Open Add New Batch dialog
// --------------------------------------------------

When(
  'Admin opens the Add New Batch dialog',
  async ({ page, batchPage }) => {
    logger.info('Opening Add New Batch dialog');

    await page.getByRole('button', {
      name: 'Batch',
      exact: true
    }).click();

    await batchPage.addNewBatchButton.waitFor({
      state: 'visible',
      timeout: 10000
    });

    await batchPage.clickAddNewBatch();

    await batchPage.batchDetailsDialog.waitFor({
      state: 'visible',
      timeout: 10000
    });

    logger.info('Add New Batch dialog opened successfully');
  }
);
//21 december

// --------------------------------------------------
// Delete Batch Validation
// --------------------------------------------------
Given(
  'Admin is on the Batch page with navigation menu closed',
  async ({ batchPage }) => {
    await batchPage.openBatchPageAndCloseMenu();
    logger.info('Admin is on the Batch page with navigation menu closed');
  }
);


When(
  'Admin clicks the delete icon on any batch row',
  async ({ batchPage }) => {
    logger.info('Clicking Delete icon on Batch row');

    await batchPage.clickDeleteIconOnFirstBatch();

    logger.info('Delete confirmation popup opened');
  }
);

Then(
  'Admin should see the delete confirmation alert box with Yes and No buttons',
  async ({ batchPage }) => {
    logger.info('Verifying Delete confirmation popup');

    await expect(
      batchPage.getDeleteConfirmationDialog()
    ).toBeVisible();

    await expect(
      batchPage.getDeleteConfirmationButton('Yes')
    ).toBeVisible();

    await expect(
      batchPage.getDeleteConfirmationButton('No')
    ).toBeVisible();

    logger.info('Delete confirmation popup verified');
  }
);

When(
  'Admin clicks the delete icon and confirms deletion by clicking Yes',
  async ({ batchPage }) => {
    logger.info('Confirming Batch deletion');

    await batchPage.clickDeleteIconOnFirstBatch();
    await batchPage.clickDeleteConfirmationButton('Yes');

    logger.info('Clicked Yes to delete Batch');
  }
);

Then(
  'Admin should see the successful deletion message and verify that the batch is deleted',
  async ({ batchPage }) => {
    logger.info('Verifying successful Batch deletion');

    await expect(
      batchPage.getDeleteConfirmationDialog()
    ).toHaveCount(0);

    logger.info('Delete confirmation popup closed');
  }
);

When(
  'Admin clicks the delete icon and cancels deletion by clicking No',
  async ({ batchPage }) => {
    logger.info('Cancelling Batch deletion');

    await batchPage.clickDeleteIconOnFirstBatch();
    await batchPage.clickDeleteConfirmationButton('No');

    logger.info('Clicked No to cancel Batch deletion');
  }
);

Then(
  'Admin should see the confirmation alert box closed and verify that the batch is not deleted',
  async ({ batchPage }) => {
    logger.info('Verifying Batch deletion cancellation');

    await expect(
      batchPage.getDeleteConfirmationDialog()
    ).toHaveCount(0);

    logger.info('Delete confirmation popup closed');
  }
);

When(
  'Admin clicks the delete icon and then clicks the close icon',
  async ({ batchPage }) => {
    logger.info('Closing Delete confirmation popup');

    await batchPage.clickDeleteIconOnFirstBatch();
    await batchPage.clickDeleteConfirmationCloseIcon();

    logger.info('Clicked Delete confirmation close icon');
  }
);

Then(
  'Admin should see the confirmation alert box closed',
  async ({ batchPage }) => {
    logger.info('Verifying Delete confirmation popup is closed');

    await expect(
      batchPage.getDeleteConfirmationDialog()
    ).toHaveCount(0);

    logger.info('Delete confirmation popup closed successfully');
  }
);