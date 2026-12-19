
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
// TC00B18: Program Name Prefix

Given(
  'Admin is on the Batch Details dialog box',
  async ({ batchPage }) => {
    await batchPage.openBatchDetailsDialog();
  }
);

When(
  'Admin selects a program from the Program Name dropdown',
  async ({ batchPage }) => {
    await batchPage.selectProgramAndVerifyPrefix();
  }
);

Then(
  'Admin should see the selected program name in the batch name prefix',
  async ({ page }) => {
    await expect(page.locator('#batchProg')).not.toBeEmpty();
  }
);

// TC00B19: Batch suffix numeric validation
When(
  'Admin enters alphabets in the batch name suffix',
  async ({ batchPage }) => {
    await batchPage.enterAlphabetsInBatchSuffix();
  }
);

Then(
  'Admin should see a suffix validation message',
  async ({ batchPage }) => {
    await batchPage.verifySuffixValidation();
  }
);
// TC00B20: Batch Prefix Read Only
When(
  'Admin attempts to edit the batch name prefix',
  async ({ batchPage }) => {
    await batchPage.attemptToEditBatchPrefix();
  }
);

Then(
  'Admin should see the batch name prefix as read only',
  async ({ batchPage }) => {
    await batchPage.verifyBatchPrefixReadOnly();
  }
);
// TC00B21: Mandatory Fields
When(
  'Admin enters valid mandatory fields and saves the batch',
  async ({ batchPage }) => {
    await batchPage.createBatchUsingMandatoryFields();
  }
);

Then(
  'Admin should see a successful batch creation message',
  async ({ page }) => {
    // Temporary verification: check that the dialog closes after saving.
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
);
// TC00B22: Mandatory Field Validation
When(
  'Admin leaves the {string} blank and saves the batch',
  async ({ batchPage }, field) => {
    await batchPage.leaveMandatoryFieldBlank(field);
  }
);

Then(
  'Admin should see a validation message for the {string}',
  async ({ batchPage }, field) => {
    await batchPage.verifyMandatoryFieldValidation(field);
  }
);
// TC00B23: Cancel button
When(
  'Admin enters valid batch data and clicks Cancel',
  async ({ batchPage }) => {
    await batchPage.enterValidBatchDataAndCancel();
  }
);

Then(
  'Admin should see the Batch Details dialog closed',
  async ({ page }) => {
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
);

// TC00B24: Close icon
When(
  'Admin clicks the Close icon',
  async ({ batchPage }) => {
    await batchPage.clickBatchDialogCloseIcon();
  }
);



 // TC00B25: Click Edit icon
 When(
   'Admin clicks the edit icon',
   async ({ batchPage }) => {
     await batchPage.openEditBatchDialog();
   }
 );
 Then(
  'Admin should see the Batch Details dialog box',
  async ({ batchPage }) => {
    await expect(batchPage.editBatchDialog).toBeVisible();
  }
);

 // TC00B26: Check Batch Name field
 Given(
  'Admin has opened the Edit Batch dialog',
  async ({ batchPage }) => {
    await batchPage.openEditBatchDialog();
  }
);
 When(
   'Admin checks the {string} field',
   async ({ batchPage }, field) => {
     if (field === 'Batch Name') {
       await expect(batchPage.editBatchName).toBeVisible();
     }
   }
 );

 Then(
   'Admin should see the field as disabled',
   async ({ batchPage }) => {
     await expect(batchPage.editBatchName).toBeDisabled();
   }
 );

 // TC00B27: Invalid data validation
 When(
   'Admin updates the {string} with invalid data and clicks Save',
   async ({ batchPage }, field) => {
     if (field === 'Description') {
       await batchPage.editBatchDescription.fill('123');
     } else if (field === 'Number of Classes') {
       await batchPage.editBatchNoOfClasses.fill('0');
     }

     await batchPage.saveEditedBatch();
   }
 );

 // TC00B28: Valid update
 When(
   'Admin updates the batch with valid data and clicks Save',
   async ({ batchPage }) => {
     await batchPage.updateEditBatchDescription(
       `Updated SDET ${Date.now()}`
     );

     await batchPage.updateEditBatchNumberOfClasses(25);

     await batchPage.saveEditedBatch();
   }
 );

 Then(
   'Admin should see a successful batch update message',
   async ({ page }) => {
     await expect(page.getByRole('dialog')).toHaveCount(0);
   }
 );

 // TC00B29: Cancel update
 When(
   'Admin updates the batch with valid data and clicks Cancel',
   async ({ batchPage }) => {
     await batchPage.updateEditBatchDescription(
       `Cancel Test ${Date.now()}`
     );

     await batchPage.cancelEditedBatch();
   }
 );

