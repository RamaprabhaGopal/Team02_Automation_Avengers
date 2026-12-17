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






























//////////////////////////////////////////////////////////

// Given('Admin is on Program details dialog box', async ({ programPage }) => {
//   await programPage.openAddProgram();
// });

// When('Admin enter valid details for mandatory fields and Click on save button',
//   async ({ programPage }) => {
//     const d = getRow('Program', 'valid');
//     await programPage.fillAndSave(d.ProgramName, d.Description, 'Active');
//   }
// );

// Then('Admin gets message {string}', async ({ programPage }, message) => {
//   await programPage.expectMessage(message);
// });