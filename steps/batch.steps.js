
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
// 21 December - Delete Multiple Batches
// --------------------------------------------------
// Multiple Batch Delete
// --------------------------------------------------

When(
  'Admin selects more than one batch using checkbox',
  async ({ batchPage }) => {
    logger.info('Selecting multiple batches using checkboxes');

    const checkboxCount =
      await batchPage.getBatchRowCheckboxes().count();

    expect(
      checkboxCount,
      'At least two batch checkboxes should be available'
    ).toBeGreaterThanOrEqual(2);

    await batchPage.selectMultipleBatches();

    logger.info('Multiple batches selected successfully');
  }
);

Then(
  'Admin should see the Multiple Delete button enabled',
  async ({ batchPage }) => {
    logger.info('Verifying Multiple Delete button is enabled');

    const isEnabled =
      await batchPage.getMultipleDeleteButtonEnabled();

    expect(
      isEnabled,
      'Multiple Delete button should be enabled'
    ).toBeTruthy();

    logger.info('Multiple Delete button is enabled');
  }
);

When(
  'Admin clicks the Multiple Delete button',
  async ({ batchPage }) => {
    logger.info('Clicking Multiple Delete button');

    await batchPage.clickMultipleDeleteButton();

    logger.info('Multiple Delete button clicked');
  }
);

Then(
  'Admin should see the multiple delete confirmation form',
  async ({ batchPage }) => {
    logger.info('Verifying multiple delete confirmation dialog');

    const isVisible =
      await batchPage.isMultipleDeleteConfirmationVisible();

    expect(
      isVisible,
      'Multiple delete confirmation dialog should be visible'
    ).toBeTruthy();

    logger.info('Multiple delete confirmation dialog is visible');
  }
);
// --------------------------------------------------
// Batch Pagination Tests
// 21 December
// --------------------------------------------------

// TC00B36 - Next Page Navigation

When(
  'Admin clicks the next page option in pagination',
  async ({ batchPage }) => {
    logger.info('Clicking Next page button');

    const currentPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    await batchPage.clickNextPage();

    const expectedPage = currentPage + 1;
    const actualPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    expect(
      actualPage,
      'Batch table should navigate to the next page'
    ).toBe(expectedPage);

    logger.info(`Successfully navigated to page ${actualPage}`);
  }
);

Then(
  'Admin should see the next page on the batch table',
  async ({ batchPage }) => {
    const currentPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    expect(
      currentPage,
      'Current page should be greater than the first page'
    ).toBeGreaterThan(1);

    logger.info(`Next page navigation verified: page ${currentPage}`);
  }
);

// TC00B37 - Last Page Navigation

Given(
  'Admin is on the Batch page except the last page',
  async ({ batchPage }) => {
    logger.info('Navigating to the Batch table');

    await batchPage.openBatchPageAndCloseMenu();

    const lastPageButton = batchPage.getLastPageButton();

    await expect(lastPageButton).toBeEnabled();

    logger.info('Batch table is ready for last page navigation');
  }
);

When(
  'Admin clicks the last page option in pagination',
  async ({ batchPage }) => {
    logger.info('Clicking Last page button');

    await batchPage.clickLastPage();

    logger.info('Last page button clicked');
  }
);

Then(
  'Admin should see the last page on the batch table',
  async ({ batchPage }) => {
    const currentPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    const nextDisabled =
      await batchPage.isNextPageButtonDisabled();

    expect(
      nextDisabled,
      'Next page button should be disabled on the last page'
    ).toBeTruthy();

    expect(
      currentPage,
      'Current page should be a valid page number'
    ).toBeGreaterThan(0);

    logger.info(`Last page navigation verified: page ${currentPage}`);
  }
);

// TC00B38 - Previous Page Navigation

Given(
  'Admin is on the batch table on any page except the first page',
  async ({ batchPage }) => {
    logger.info('Navigating to a page after the first page');

    await batchPage.openBatchPageAndCloseMenu();

    const nextEnabled =
      await batchPage.isNextPageButtonEnabled();

    expect(
      nextEnabled,
      'Next page button should be enabled to navigate forward'
    ).toBeTruthy();

    await batchPage.clickNextPage();

    expect(
      Number(await batchPage.getCurrentPageNumber()),
      'Batch table should be on a page after the first page'
    ).toBeGreaterThan(1);

    logger.info('Batch table is on a page after the first page');
  }
);

When(
  'Admin clicks the previous page option in pagination',
  async ({ batchPage }) => {
    logger.info('Clicking Previous page button');

    const currentPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    await batchPage.clickPreviousPage();

    const actualPage = Number(
      await batchPage.getCurrentPageNumber()
    );

    expect(
      actualPage,
      'Batch table should navigate to the previous page'
    ).toBe(currentPage - 1);

    logger.info(`Previous page navigation verified: page ${actualPage}`);
  }
);

Then(
  'Admin should see the previous page on the batch table',
  async ({ batchPage }) => {
    expect(
      Number(await batchPage.getCurrentPageNumber()),
      'Batch table should return to the first page'
    ).toBe(1);

    logger.info('Previous page navigation verified');
  }
);

// TC00B39 - First Page Navigation

Given(
  'Admin is on any page except the first page of batch table',
  async ({ batchPage }) => {
    logger.info('Navigating away from the first page');

    await batchPage.openBatchPageAndCloseMenu();

    await expect(
      batchPage.getNextPageButton()
    ).toBeEnabled();

    await batchPage.clickNextPage();

    expect(
      Number(await batchPage.getCurrentPageNumber())
    ).toBeGreaterThan(1);

    logger.info('Batch table is not on the first page');
  }
);

When(
  'Admin clicks the first page option in pagination',
  async ({ batchPage }) => {
    logger.info('Clicking First page button');

    await batchPage.clickFirstPage();

    logger.info('First page button clicked');
  }
);

Then(
  'Admin should see the very first page on the data table',
  async ({ batchPage }) => {
    expect(
      Number(await batchPage.getCurrentPageNumber()),
      'Batch table should navigate to the first page'
    ).toBe(1);

    logger.info('First page navigation verified');
  }
);

// TC00B40 - Previous Arrow Disabled

Given(
  'Admin is on the first page of batch table',
  async ({ batchPage }) => {
    logger.info('Opening Batch table on the first page');

    await batchPage.openBatchPageAndCloseMenu();

    expect(
      Number(await batchPage.getCurrentPageNumber()),
      'Batch table should start on the first page'
    ).toBe(1);
  }
);

Then(
  'Admin should see the Previous arrow disabled',
  async ({ batchPage }) => {
    const isDisabled =
      await batchPage.isPreviousPageButtonDisabled();

    expect(
      isDisabled,
      'Previous page arrow should be disabled on the first page'
    ).toBeTruthy();

    logger.info('Previous page arrow is disabled');
  }
);

// TC00B41 - First Page Arrow Disabled

Then(
  'Admin should see the First page arrow disabled',
  async ({ batchPage }) => {
    const isDisabled =
      await batchPage.isFirstPageButtonDisabled();

    expect(
      isDisabled,
      'First page arrow should be disabled on the first page'
    ).toBeTruthy();

    logger.info('First page arrow is disabled');
  }
);

// TC00B42 - Next Page Arrow Enabled

Then(
  'Admin should see the Next arrow enabled',
  async ({ batchPage }) => {
    const isEnabled =
      await batchPage.isNextPageButtonEnabled();

    expect(
      isEnabled,
      'Next page arrow should be enabled on the first page'
    ).toBeTruthy();

    logger.info('Next page arrow is enabled');
  }
);

// TC00B43 - Last Page Arrow Enabled

Then(
  'Admin should see the Last page arrow enabled',
  async ({ batchPage }) => {
    const isEnabled =
      await batchPage.isLastPageButtonEnabled();

    expect(
      isEnabled,
      'Last page arrow should be enabled on the first page'
    ).toBeTruthy();

    logger.info('Last page arrow is enabled');
  }
);


// --------------------------------------------------
// Batch Search - Excel Driven
// --------------------------------------------------

Given(
  'Admin loads batch search data from Excel and opens Batch page for {string}',
  async ({ page, batchPage }, scenarioName) => {
    logger.info(`Loading Batch search data for ${scenarioName}`);

    page.batchSearchData = getRow('Batch', 'valid');

    const data = page.batchSearchData;

    const searchColumnMap = {
      SearchBatchName: 'SearchBatchName',
      SearchDescription: 'SearchDescription',
      SearchProgram: 'SearchProgramName',
      SearchClasses: 'SearchNumberOfClasses',
      SearchInvalidBatch: 'SearchInvalidBatchName',
      SearchStatus: 'SearchStatus'
    };

    const column = searchColumnMap[scenarioName];

    expect(
      column,
      `Search column mapping should exist for ${scenarioName}`
    ).toBeTruthy();

    page.batchSearchValue = String(data[column] ?? '').trim();
    page.batchSearchScenarioName = scenarioName;
    page.batchSearchExpectedResult =
      scenarioName === 'SearchInvalidBatch' ? 'NoMatch' : 'Match';

    expect(
      page.batchSearchValue,
      `Excel search value should not be empty for ${scenarioName}`
    ).not.toBe('');

    logger.info(
      `Search value loaded from Excel: ${page.batchSearchValue}`
    );

    await batchPage.openBatchPageAndCloseMenu();

    logger.info('Batch page opened successfully');
  }
);
When(
  'Admin searches batch data using Excel',
  async ({ page, batchPage }) => {
    logger.info(
      `Searching Batch table using: ${page.batchSearchValue}`
    );

    await batchPage.searchBatch(page.batchSearchValue);

    logger.info('Batch search value entered successfully');
  }
);
Then(
  'Admin should see the expected batch search results',
  async ({ page, batchPage }) => {
    const searchValue = page.batchSearchValue;
    const expectedResult = page.batchSearchExpectedResult;

    logger.info(
      `Verifying Batch search results for: ${searchValue}`
    );

    const rows = batchPage.getBatchTableRows();

    await expect.poll(
      async () => {
        const rowTexts = await rows.allTextContents();

        return rowTexts.some(row =>
          row.toLowerCase().includes(searchValue.toLowerCase())
        );
      },
      {
        message: `Expected Batch table results for "${searchValue}"`,
        timeout: 10000
      }
    ).toBe(expectedResult === 'Match');

    if (expectedResult === 'Match') {
      logger.info(
        `Matching Batch records found for "${searchValue}"`
      );
    } else {
      logger.info(
        `No matching Batch records found for "${searchValue}"`
      );
    }
  }
);

// ==================================================
// Batch Sorting
// ==================================================

Given('Admin is on Batch page', async ({ batchPage }) => {
  logger.info('Opening Batch page');
  await batchPage.openBatchPage();
});

// ---------- Batch Name ----------
When('Admin clicks on Arrow next to batch name', async ({ batchPage }) => {
  await batchPage.clickSortHeader(batchPage.batchNameHeader);
});

Then('Admin should see the batch details sorted by batch Name in Ascending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchNameHeader).toHaveAttribute('aria-sort', 'ascending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchNameCells, 'ascending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Name ascending sort verified');
  });

Given('Admin is in Batch page where Batch names are sorted in ascending order',
  async ({ batchPage }) => {
    await batchPage.openBatchPage();
    await batchPage.clickSortHeader(batchPage.batchNameHeader);
    await expect(batchPage.batchNameHeader).toHaveAttribute('aria-sort', 'ascending');
  });

Then('Admin should see the batch Name is sorted in Descending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchNameHeader).toHaveAttribute('aria-sort', 'descending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchNameCells, 'descending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Name descending sort verified');
  });

// ---------- Batch Description ----------
When('Admin clicks on Arrow next to batch description', async ({ batchPage }) => {
  await batchPage.clickSortHeader(batchPage.batchDescriptionHeader);
});

Then('Admin should see the batch Description is sorted in Ascending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchDescriptionHeader).toHaveAttribute('aria-sort', 'ascending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchDescriptionCells, 'ascending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Description ascending sort verified');
  });

Given('Admin is in batch page where batch description are sorted in ascending order',
  async ({ batchPage }) => {
    await batchPage.openBatchPage();
    await batchPage.clickSortHeader(batchPage.batchDescriptionHeader);
    await expect(batchPage.batchDescriptionHeader).toHaveAttribute('aria-sort', 'ascending');
  });

Then('Admin should see the batch Description is sorted in Descending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchDescriptionHeader).toHaveAttribute('aria-sort', 'descending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchDescriptionCells, 'descending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Description descending sort verified');
  });

// ---------- No Of Classes ----------
When('Admin clicks on arrow next to number of classes', async ({ batchPage }) => {
  await batchPage.clickSortHeader(batchPage.noOfClassesHeader);
});

Then('Admin should see the batch details sorted by number of classes in ascending order',
  async ({ batchPage }) => {
    await expect(batchPage.noOfClassesHeader).toHaveAttribute('aria-sort', 'ascending');
    const { actual, expected } = await batchPage.getNumberSortData(
      batchPage.noOfClassesCells, 'ascending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual.every(n => !Number.isNaN(n))).toBe(true);
    expect(actual).toEqual(expected);
    logger.info('No Of Classes ascending sort verified');
  });

Given('Admin is in batch page where number of classes are sorted in ascending order',
  async ({ batchPage }) => {
    await batchPage.openBatchPage();
    await batchPage.clickSortHeader(batchPage.noOfClassesHeader);
    await expect(batchPage.noOfClassesHeader).toHaveAttribute('aria-sort', 'ascending');
  });

Then('Admin should see the batch details sorted by number of classes in descending order',
  async ({ batchPage }) => {
    await expect(batchPage.noOfClassesHeader).toHaveAttribute('aria-sort', 'descending');
    const { actual, expected } = await batchPage.getNumberSortData(
      batchPage.noOfClassesCells, 'descending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual.every(n => !Number.isNaN(n))).toBe(true);
    expect(actual).toEqual(expected);
    logger.info('No Of Classes descending sort verified');
  });

// ---------- Batch Status ----------
When('Admin clicks on Arrow next to batch status', async ({ batchPage }) => {
  await batchPage.clickSortHeader(batchPage.batchStatusHeader);
});

Then('Admin should see the batch status sorted in Ascending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchStatusHeader).toHaveAttribute('aria-sort', 'ascending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchStatusCells, 'ascending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Status ascending sort verified');
  });

Given('Admin is on batch where batch status are sorted in ascending order',
  async ({ batchPage }) => {
    await batchPage.openBatchPage();
    await batchPage.clickSortHeader(batchPage.batchStatusHeader);
    await expect(batchPage.batchStatusHeader).toHaveAttribute('aria-sort', 'ascending');
  });

Then('Admin should see the batch status sorted in Descending order',
  async ({ batchPage }) => {
    await expect(batchPage.batchStatusHeader).toHaveAttribute('aria-sort', 'descending');
    const { actual, expected } = await batchPage.getTextSortData(
      batchPage.batchStatusCells, 'descending');
    expect(actual.length).toBeGreaterThan(0);
    expect(actual).toEqual(expected);
    logger.info('Batch Status descending sort verified');
  });