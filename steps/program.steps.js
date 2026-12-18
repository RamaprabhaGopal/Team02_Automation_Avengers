import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';

//Scenario: Program page navigation
Given('Admin is on home page after Login', async ({ homePage }) => {
  await homePage.checkHomePage();
});
When('Admin clicks "Program" on the navigation bar',  async ({ homePage }) => {
    await homePage.clickProgramOnNavigation();    
  }
);
Then('Admin should be navigated to Program page', async ({ homePage }) => {
    await homePage.VerifyProgramPage();   
});
//Scenario: Program-Sub menu displayed
Then('Admin should see sub menu in menu bar as "Add New Program"', async ({ programPage }) => {
    await programPage.verifyAddNewProgramSubMenu();
});
//Scenario: Manage program heading presence
Then('Admin should see the heading "Manage Program"', async ({ programPage }) => {
    await programPage.verifyManageProgramTitle();
});
//Scenario: Manage program heading alignment
Then('Admin should see manage program heading aligned on the left side', async ({ programPage }) => {
    await programPage.verifyManageProgramHeadingAlignment();
});
//Scenario: Multiple Delete button state
Then('Admin should see a Delete button in left top is disabled', async ({ programPage }) => {
    await programPage.verifyMultilpeDeleteDisabled();
});
//Scenario: Search box is displayed
Then('Admin should see Search bar', async ({ programPage }) => {
    await programPage.verifySearchbar();
});
//Scenario: Search placeholder presence
Then('Admin should see search... placeholder text', async ({ programPage }) => {
    await programPage.verifySearchPlaceholder();
});
//Scenario: Column header name of data table
Then('Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit\\/Delete',async ({ programPage }) => {
 await programPage.verifyProgramTableHeader();
});
//Scenario: Checkbox default state - header
Then('Admin should see checkbox default state as unchecked beside Program Name column header',async ({ programPage }) => {
 await programPage.verifyCheckboxUnchecked();
});
//Scenario: Checkbox default state - datatable each rows
Then('Admin should see check box default state as unchecked on the left side in all rows against program name',async ({ programPage }) => {
 await programPage.verifyCheckboxUncheckedEachrow();
});
//Scenario: Sort icon presence
Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete',async ({ programPage }) => {
 await programPage.verifySortIconPresence();
});
//Scenario: Edit and delete icon presence
Then('Admin should see the Edit and Delete buttons on each row of the data table',async ({ programPage }) => {
 await programPage.verifyEditDeleteIconPresence();
});
//Scenario: Pagination controls are displayed
Then('Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table',async ({ programPage }) => {
 await programPage.verifyPaginationPresence();
});
//Scenario: Footer message is displayed
Then('Admin should see the footer as "In total there are z programs"',async ({ programPage }) => {
 await programPage.verifyFooterMessage();
});

/////////////////////////////ADD PROGRAM UI VALIDATION////////////////////////
Given('Admin is on Program page', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
});
When('Admin clicks on "Add New Program" under the "Program" menu bar',  async ({ programPage }) => {
    await programPage.clickAddNewProgram();    
  }
);
Then('Admin should see Program Details dialog', async ({ programPage }) => {
    await programPage.verifyProgramDetailsDialog();   
});
//Scenario: Mandatory fields indicator
Then('Admin should see red asterisk mark beside mandatory field "Name" and "status"', async ({ programPage }) => {
    await programPage.verifyMandatoryFieldAsterisks();  
});
//Scenario: Name field is displayed
Then('Admin should see the Name text box', async ({ programPage }) => {
    await programPage.verifyProgramNameTextBox();  
});
//Scenario: Description field is displayed
Then('Admin should see the Description text box', async ({ programPage }) => {
    await programPage.verifyDescriptionTextBox();  
});
//Scenario: Status radio buttons are displayed
Then('Admin should see Active and Inactive radio buttons', async ({ programPage }) => {
    await programPage.verifyRadioButtons();  
});
//Scenario: Save and cancel buttons are displayed
Then('Admin should see Save and Cancel button', async ({ programPage }) => {
    await programPage.verifySaveCancelButtons();  
});


////////////////////////// ADD PROGRAM FUNCTIONAL VALIDATION ////////////////////////////////////////////

//Scenario: Empty form submission
Given('Admin is on Program details dialog box', async ({ programPage }) => {
  await programPage.verifyProgramDialog();
});
When('Admin clicks Save button without entering mandatory',  async ({ programPage }) => {
    await programPage.clickSaveButton();    
  }
);
Then('Admin gets message field is required', async ({ programPage }) => {
    await programPage.verifyMandatoryFieldValidation();   
});
//Scenario: Cancel button functionality
When('Admin clicks Cancel button',  async ({ programPage }) => {
    await programPage.clickCancelButton();    
  }
);
Then('Admin can see Program Details form disappears', async ({ programPage }) => {
    await programPage.verifyProgramDetailsFormDisappears();   
});
//Scenario: Close button (X) functionality
When('Admin clicks X button',  async ({ programPage }) => {
    await programPage.clickCloseButton();    
  }
);
// Scenario: Add new program with valid details
let programName;
When('Admin enter valid details for mandatory fields and Click on save button',  async ({ programPage }) => {
    programName = await programPage.generateUniqueProgramName();
    await programPage.enterValidProgramDetails(programName);   
    await programPage.clickSaveButton();
  }
);
Then('Admin gets message {string}', async ({ programPage }, message) => {
    await programPage.expectMessage(message);
});
//Scenario: Add new program with numeric program name
When('Admin enters a numeric value as the Program Name',  async ({ programPage }) => {
     await programPage.enterNumericProgramName();  
  }
);
Then('Admin should see error message {string}', async ({ programPage }, message) => {
    await programPage.expectMessage(message);
});
//Scenario: Verify added Program is created
When('Admin searches with newly created {string}',  async ({ programPage }, programName) => {
    await programPage.searchProgram(programName);    
});
Then('Admin should see the Records of the newly created Program details {string}', async ({ programPage }, programName) => {
    await programPage.verifyProgramDetails(programName);
});

