import { Given, When, Then } from '../fixtures.js';
import { getRow} from '../utils/excel-util.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';

//Scenario: Program page navigation
Given('Admin is on home page after Login', async ({ homePage }) => {
    logger.info('Admin is on home page after Login');
    await expect(homePage.page).toHaveURL('https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/');

});
When('Admin clicks "Program" on the navigation bar',  async ({ homePage }) => {
    await homePage.page.getByText('Program', { exact: true }).click(); 
  }
);
Then('Admin should be navigated to Program page', async ({ homePage }) => {
    await expect(homePage.page).toHaveURL('https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/program');    
});
//Scenario: Program-Sub menu displayed
Then('Admin should see sub menu in menu bar as "Add New Program"', async ({ programPage }) => {
    logger.info('Admin is on Program page after Login');
    await expect(programPage.addNewProgram).toBeVisible();
});
//Scenario: Manage program heading presence
Then('Admin should see the heading "Manage Program"', async ({ programPage }) => {
    await expect(programPage.manageProgramHeading).toBeVisible();
});
//Scenario: Manage program heading alignment
Then('Admin should see manage program heading aligned on the left side', async ({ programPage }) => {
    await expect(programPage.manageProgramHeading).toBeVisible();
    const alignment = await programPage.verifyManageProgramHeadingAlignment();
    expect(alignment.textAlign).toBe('center');
    expect(alignment.left - alignment.parentLeft).toBeLessThanOrEqual(10);
});
//Scenario: Multiple Delete button state
Then('Admin should see a Delete button in left top is disabled', async ({ programPage }) => {
    await expect(programPage.multipleDeleteButton).toBeDisabled();
});
//Scenario: Search box is displayed
Then('Admin should see Search bar', async ({ programPage }) => {
    await expect(programPage.searchBar).toBeVisible();
});
//Scenario: Search placeholder presence
Then('Admin should see search... placeholder text', async ({ programPage }) => {
    await expect(programPage.searchText).toBeVisible();
});
//Scenario: Column header name of data table
Then('Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit\\/Delete',async ({ programPage }) => {
    await expect(programPage.programNameHeader).toBeVisible();
    await expect(programPage.programDescriptionHeader).toBeVisible();
    await expect(programPage.programStatusHeader).toBeVisible();
    await expect(programPage.programEditDeleteHeader).toBeVisible();
});
//Scenario: Checkbox default state - header
Then('Admin should see checkbox default state as unchecked beside Program Name column header',async ({ programPage }) => {
    await expect(programPage.programNameCheckbox).not.toBeChecked();;
});
//Scenario: Checkbox default state - datatable each rows
Then('Admin should see check box default state as unchecked on the left side in all rows against program name',async ({ programPage }) => {
    const result = await programPage.verifyEachRowCheckboxUnchecked();
    expect(result.count).toBeGreaterThan(0);
    for (const state of result.checkboxStates){
        expect(state).toBe('false');
    }
});
//Scenario: Sort icon presence
Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete',async ({ programPage }) => {
    const result = await programPage.verifySortIconPresence();
    // At least one sortable header should exist
    expect(result.headerCount).toBeGreaterThan(0);
    // Every sortable header should have a sort icon
    expect(result.iconCount).toBe(result.headerCount);
    // Every sort icon should be visible
    for (const visible of result.iconVisibility) {
        expect(visible).toBe(true);
    }
});
//Scenario: Edit and delete icon presence
Then('Admin should see the Edit and Delete buttons on each row of the data table',async ({ programPage }) => {
    const result = await programPage.verifyEditDeleteIconPresence();
    expect(result.rowCount).toBeGreaterThan(0);
    for (const icons of result.iconVisibility) {
        expect(icons.editVisible).toBe(true);
        expect(icons.deleteVisible).toBe(true);
    }
});
//Scenario: Pagination controls are displayed
Then('Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table',async ({ programPage }) => {
    const result = await programPage.verifyPaginationPresence();
    // Verify pagination information
    expect(result.paginationInfoVisible).toBe(true);
    // Verify pagination text format
    expect(result.matchFound).toBe(true);
    // Validate record numbers
    expect(result.startRecord).toBeGreaterThan(0);
    expect(result.endRecord).toBeGreaterThanOrEqual(result.startRecord);
    expect(result.totalRecords).toBeGreaterThanOrEqual(result.endRecord);
    // Verify pagination controls
    expect(result.paginationControlsVisible).toBe(true);
});
//Scenario: Footer message is displayed
Then('Admin should see the footer as "In total there are z programs"',async ({ programPage }) => {
    const result = await programPage.verifyFooterMessage();
    // Verify footer message is visible
    expect(result.footerVisible).toBe(true);
    // Verify footer text format
    expect(result.matchFound).toBe(true);
    // Verify total programs count
    expect(result.totalPrograms).toBeGreaterThanOrEqual(0);
});

/////////////////////////////ADD PROGRAM UI VALIDATION////////////////////////
Given('Admin is on Program page', async ({ programPage }) => {
   const currentURL = await programPage.VerifyProgramPageOnAddProgram();
//    expect(currentURL).toBe(
//         'https://lms-frontend-hackathon-6dcccb9dd0fa.herokuapp.com/program'
//    );
});
When('Admin clicks on "Add New Program" under the "Program" menu bar',  async ({ programPage }) => {
    //await programPage.clickAddNewProgram();
    await programPage.addNewProgram.click();    
  }
);
Then('Admin should see Program Details dialog', async ({ programPage }) => {
    //await programPage.verifyProgramDetailsDialog();  
    await expect(programPage.dialog).toBeVisible();
    await expect(programPage.dialog.locator('.p-dialog-title')).toHaveText('Program Details');
});
//Scenario: Mandatory fields indicator
Then('Admin should see red asterisk mark beside mandatory field "Name" and "status"', async ({ programPage }) => {
    await expect(programPage.nameAsterisk).toHaveText('*');
    await expect(programPage.nameAsterisk).toHaveCSS('color', 'rgb(255, 0, 0)');
    await expect(programPage.statusAsterisk).toHaveText('*');
    await expect(programPage.statusAsterisk).toHaveCSS('color', 'rgb(255, 0, 0)');   
});
//Scenario: Name field is displayed
Then('Admin should see the Name text box', async ({ programPage }) => {
    await expect(programPage.programNameInput).toBeVisible(); 
});
//Scenario: Description field is displayed
Then('Admin should see the Description text box', async ({ programPage }) => {
    await expect(programPage.descriptionInput).toBeVisible();  
});
//Scenario: Status radio buttons are displayed
Then('Admin should see Active and Inactive radio buttons', async ({ programPage }) => {
    await expect(programPage.activeRadioButton).toBeVisible();
    await expect(programPage.inactiveRadioButton).toBeVisible(); 
});
//Scenario: Save and cancel buttons are displayed
Then('Admin should see Save and Cancel button', async ({ programPage }) => {
    await expect(programPage.saveButton ).toBeVisible();
    await expect(programPage.cancelButton ).toBeVisible(); 
});


////////////////////////// ADD PROGRAM FUNCTIONAL VALIDATION ////////////////////////////////////////////

//Scenario: Empty form submission
Given('Admin is on Program details dialog box', async ({ programPage }) => {
    const result = await programPage.verifyProgramDialog();
    expect(result.dialogVisible).toBe(true);
    expect(result.dialogTitle.trim()).toBe('Program Details');
});
When('Admin clicks Save button with invalid field details',  async ({ programPage }) => {
    await programPage.saveButton.click();
  }
);
Then('Admin gets message {string} is required', async ({ programPage}, scenario) => {
    const Data = getRow('Program', scenario);
    const result = await programPage.verifyMandatoryFieldValidation(Data);
    if (Data.Expectedmessage.trim() === "Program Name is required") {

        expect(result.programNameEmpty).toBe(true);
        expect(result.errorVisible).toBe(true);
    }
    if (Data.Expectedmessage === "Status is required") {
        expect(result.activeUnchecked).toBe(true);
        expect(result.inactiveUnchecked).toBe(true);
        expect(result.errorVisible).toBe(true);
    }
    if (Data.Expectedmessage === "Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed") {
        expect(result.programNameValue).toMatch(/\d+/);
        expect(result.errorVisible).toBe(true);
    }
});
//Scenario: Cancel button functionality
When('Admin clicks Cancel button',  async ({ programPage }) => {
     await programPage.cancelButton.click();   
  }
);
Then('Admin can see Program Details form disappears', async ({ programPage }) => {
    await expect(programPage.dialog).toBeHidden();   
});
//Scenario: Close button (X) functionality
When('Admin clicks X button',  async ({ programPage }) => {
     await programPage.closeButton.click();    
  }
);
// Scenario: Add new program with valid details
let programName;
let Data;
When('Admin enter valid {string} for mandatory fields and Click on save button',  async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    } 
    await programPage.enterValidProgramDetails(Data);   
    await programPage.clickSaveButton();
  }
);
Then('Admin gets message Program Created Successfully', async ({ programPage }) => {
    const isVisible = await programPage.verifyMessage(Data.Expectedmessage);
    //expect(isVisible).toBe(true);
});

//Scenario: Verify added Program is created
When('Admin searches with newly created {string}',  async ({ programPage}, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    } 
    await programPage.searchProgram(Data.Programname);    
});
Then('Admin should see the Records of the newly created Program details', async ({ programPage }) => {
    const result = await programPage.verifyProgramDetails(Data);
    expect(result.programName).toBe(Data.Programname);
    expect(result.description).toBe(Data.Description);
    expect(result.status).toBe(Data.Status);
});


//////////////////////////////EDIT PROGRAM ///////////////////////////////

//Scenario: Edit icon functionality
When('Admin clicks on Edit option for particular program {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    } 
    await programPage.clickProgramEditOption(Data.Programname);  
});

//Scenario: Edit Program Name
Given('Admin is on Program details dialog box with particular program {string}', async ({ programPage }, scenario) => {
    await programPage.VerifyProgramPageOnAddProgram();
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    } 
    await programPage.clickProgramEditOption(Data.Programname); 
});
When('Admin clicks save button after editing the program name {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    } 
    //await programPage.editProgramName(Data.Programname); 
    await programPage.programNameInput.fill(Data.Programname);
    await programPage.clickSaveButton();
});
//Scenario: Edit Description
When('Admin clicks save button after editing the description {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    //await programPage.editProgramDescription(Data.Description); 
    await programPage.descriptionInput.fill(Data.Description);
    await programPage.clickSaveButton();    
});
// //Scenario: Edit Status
When('Admin clicks save button after changing the status of the program {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    //await programPage.editProgramStatus(Data.Status); 
    await programPage.selectStatus(Data.Status);
    await programPage.clickSaveButton();    
});
Then('Admin gets message {string}', async ({ programPage }, message) => {
    const isVisible = await programPage.verifyMessage(message);
    expect(isVisible).toBe(true);
});
//Scenario: Verify edited Program details
When('Admin searches with newly Updated Program {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    const result = await programPage.findProgramBySearch(Data.Programname);
    //expect(result.rowCount).toBe(1);
});
Then('Admin verifies that the details are correctly updated', async ({ programPage }) => {
    const result = await programPage.verifyProgramDetails(Data);
    expect(result.programName).toBe(Data.Programname);
    expect(result.description).toBe(Data.Description);
    expect(result.status).toBe(Data.Status);
});

//////////////////////////////////////SEARCH FUNCTIONALITY///////////////////////////

//Scenario: Search by program name
When('Admin enters the program name {string} in search box', async ({ programPage}, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.searchProgram(Data.Programname);
});
Then('Admin should see Program name, description, and status for searched program name', async ({ programPage }) => {
    const result = await programPage.verifyProgramDetails(Data);
    expect(result.programName).toBe(Data.Programname);
    expect(result.description).toBe(Data.Description);
    expect(result.status).toBe(Data.Status);
});

//Scenario: Search by program description
When('Admin enters the program description {string} in search box', async ({ programPage}, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.searchProgram(Data.Description);
});
Then('Admin should see Program name, description, and status for searched program description', async ({ programPage }) => {
    const result = await programPage.verifyProgramDetails(Data);
    expect(result.programName).toBe(Data.Programname);
    expect(result.description).toBe(Data.Description);
    expect(result.status).toBe(Data.Status);
});

//Scenario: Search by Non-Existent Program Name
When('Admin enters the program {string} in search box that does not exist', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.searchProgram(Data.Programname);
});

//Search by partial program name
When('Admin enters the partial name of program {string} in search box', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.searchProgram(Data.Programname.substring(0, 4));
});
Then('Admin should be able to see Program name, description, and status for searched program name', async ({ programPage }) => {
    const result = await programPage.verifyMultipleProgramDetailsByPartialName(Data.Programname.substring(0, 4));
    for (const program of result.programDetails) {
        expect(program.programName).toContain(Data.Programname.substring(0, 4));
        expect(program.status).not.toBe('');
    }
});



//////////////////////////////////DELETE PROGRAM //////////////////////////////////////
//Scenario: Display Delete Confirmation
When('Admin clicks on delete icon for a program {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.clickProgramDeleteOption(Data.Programname); 
});
Then('Admin will get confirm deletion dialog box', async ({ programPage }) => {
    await expect(programPage.deleteConfirmationDialog).toBeVisible();
});
//Scenario: Cancel Program Deletion
When('Admin clicks on "No" button', async ({ programPage }) => {
    await programPage.noButton.click();
});
Then('Admin can see Confirmation form disappears', async ({ programPage }) => {
    await expect(programPage.deleteConfirmationDialog).not.toBeVisible();
});
//Scenario: Delete Program Successfully
Given('Admin is on Confirm deletion form for a program {string}', async ({ programPage }, scenario) => {
    await programPage.VerifyProgramPageOnAddProgram();
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.clickProgramDeleteOption(Data.Programname); 
    await expect(programPage.deleteConfirmationDialog).toBeVisible();
});
When('Admin clicks on "Yes" button', async ({ programPage }) => {
    await programPage.yesButton.click();
});
//Scenario: Deleted Program visibility
When('Admin Searches for Deleted Program name {string}', async ({ programPage }, scenario) => {
    Data = getRow('Program', scenario);
    if (!Data) {
        throw new Error(`Test case ${scenario} not found in excel sheet`);
    }
    await programPage.searchProgram(Data.Programname);
});
Then('There should be zero results', async ({ programPage }) => {
    const result = await programPage.findProgramBySearch(Data.Programname);
    expect(result.rowCount).toBe(0);
});
//Scenario: Close Delete Confirmation
When('Admin Click on "X" button', async ({ programPage }) => {
    await programPage.closeConfirmationButton.click();
});


/////////////////////////////////// MULTIPLE DELETE PROGRAM //////////////////////
//Scenario: Select multiple programs
When('Admin selects program by clicking on the checkbox', async ({ programPage }) => {
    const result = await programPage.selectMultiplePrograms();
    expect(result.count).toBeGreaterThan(0);
    for (const state of result.checkboxStates) {
        expect(state).toBe('true');
    }
});
Then('Mulitple delete box under manage program must be enabled', async ({ programPage }) => {
    await expect(programPage.multipleDeleteButton).toBeEnabled();
});
// Scenario: Show mutiple delete confirmation dialog
When('Admin clicks on the delete button on the left top of the program page', async ({ programPage }) => {
    const result = await programPage.selectMultiplePrograms();
   // expect(result.count).toBeGreaterThan(0);
    for (const state of result.checkboxStates) {
        expect(state).toBe('true');
    }
    await programPage.multipleDeleteButton.click();
});
Then('Admin lands on Confirmation form', async ({ programPage }) => {
    await expect(programPage.deleteConfirmationDialog).toBeVisible();
});
// // Scenario: Delete selected program
Given('Admin is on Multiple delete Confirmation form {string}', async ({ programPage }, scenario) => {
    await programPage.createAndDeleteMultiplePrograms(scenario);    
    await expect(programPage.deleteConfirmationDialog).toBeVisible();
});

//# Scenario: Verify table after deleting program names
When('Admin searches for all deleted program names {string}', async ({ programPage }, scenario) => {
    await programPage.searchDeletedPrograms(scenario);
});
Then('There should be no programs after delete {string}', async ({ programPage }, scenario) => {
    const results = await programPage.verifyDeletedProgramsNotVisible(scenario);
    expect(results.length).toBeGreaterThan(0);
    for (const result of results) {
        console.log(`Program: ${result.programName}, Matching rows: ${result.rowCount}`);
        expect(result.rowCount).toBe(0);
    }
});

//Scenario: Cancel Multiple Deletion and checks programs still selected
Then('Admin can see Programs are still selected and not deleted', async ({ programPage }) => {
    const results = await programPage.verifyProgramsStillSelected();
    expect(results.length).toBeGreaterThan(0);
    for (const result of results) {
        logger.info('Program:', result.programName);
        logger.info('Row count:', result.rowCount);
        logger.info('Checkbox state:', result.checkboxState);
        expect(result.rowCount).toBe(1);
        expect(result.checkboxState).toBe('true');
    }
});


//////////////////////////////SORTING AND PAGINATION//////////////////////

// ---------------- Program Name ----------------
When('Admin clicks on Arrow next to programName', async ({ programPage }) => {
  await programPage.navigateToProgramPage();
  await programPage.clickProgramNameSortArrow();
});

Then('Admin should  See the Program Name is sorted in Ascending order', async ({ programPage }) => {
  await expect(programPage.programNameHeader).toHaveAttribute('aria-sort', 'ascending');
});

Given('Admin is in program page where Program names are sorted in ascending order', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
});

Then('Admin should See the Program Name is sorted in Descending order', async ({ programPage }) => {
  await programPage.clickProgramNameSortArrow();
  await expect(programPage.programNameHeader).toHaveAttribute('aria-sort', 'descending');
});

// ---------------- Program Description ----------------
When('Admin clicks on Arrow next to ProgramDescription', async ({ programPage }) => {
  await programPage.clickProgramDescriptionArrow();
});

Then('Admin should See the program Description is sorted in Ascending order', async ({ programPage }) => {
  await expect(programPage.programDescriptionHeader).toHaveAttribute('aria-sort', 'ascending');
});

Given('Admin is in program page where Program description are sorted in ascending order', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
});

When('Admin clicks on Arrow next to ProgramDescription for descending order', async ({ programPage }) => {
  await programPage.clickProgramDescriptionArrow(2);
});

Then('Admin should See the program Description is sorted in Descending order', async ({ programPage }) => {
  await expect(programPage.programDescriptionHeader).toHaveAttribute('aria-sort', 'descending');
});

// ---------------- Program Status ----------------
When('Admin clicks on Arrow next to Program status', async ({ programPage }) => {
  await programPage.clickProgramStatusArrow();
});

Then('Admin should see the Program status sorted in Ascending order', async ({ programPage }) => {
  await expect(programPage.programStatusHeader).toHaveAttribute('aria-sort', 'ascending');
});

Given('Admin is in program page where Program status are sorted in ascending order', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
});

When('Admin clicks on Arrow next to Program status for descending order', async ({ programPage }) => {
  await programPage.clickProgramStatusArrow(2);
});

Then('Admin should see the Program status sorted in Descending order', async ({ programPage }) => {
  await expect(programPage.programStatusHeader).toHaveAttribute('aria-sort', 'descending');
});

// ---------------- Next page ----------------
Given('Admin is on Program page with multiple program records', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
  await programPage.captureStateOnMultiPageTable();
});

When('Admin clicks the next page option in the pagination control', async ({ programPage }) => {
  await programPage.clickNextPage();
});

Then('Admin should navigate to the next page and see the next set of program records', async ({ programPage }) => {
  const before = programPage.pageBefore;
  await expect(programPage.activePageNumber).toHaveText(String(before.pageNumber + 1));
  await expect.poll(async () => (await programPage.getPaginationRange()).start)
    .toBe(before.range.end + 1);
  const afterRows = await programPage.getRowTexts();
  expect(afterRows.length).toBeGreaterThan(0);
  expect(afterRows).not.toEqual(before.rows);
});

// ---------------- Last page ----------------
Given('Admin is on any page except the last page of Program table', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
  await programPage.captureStateOnMultiPageTable();
});

When('Admin clicks the last page option in the pagination control', async ({ programPage }) => {
  await programPage.clickLastPage();
});

Then('Admin should see the last page record on the table', async ({ programPage }) => {
  const before = programPage.pageBefore;
  const pageSize = before.range.end - before.range.start + 1;
  const total = before.range.total;
  const lastPageNumber = Math.ceil(total / pageSize);
  const expectedStart = (lastPageNumber - 1) * pageSize + 1;

  await expect(programPage.activePageNumber).toHaveText(String(lastPageNumber));
  await expect.poll(async () => (await programPage.getPaginationRange()).start).toBe(expectedStart);

  const after = await programPage.getPaginationRange();
  expect(after.end).toBe(total);

  const rows = await programPage.getRowTexts();
  expect(rows.length).toBe(total - expectedStart + 1);
  expect(rows).not.toEqual(before.rows);

  await expect(programPage.nextPageButton).toBeDisabled();
  await expect(programPage.lastPageButton).toBeDisabled();
});

// ---------------- Previous page ----------------
Given('Admin is on the Program table on any page except the first page', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
  await programPage.goToSecondPage();
});

When('Admin clicks the previous page option in the pagination control', async ({ programPage }) => {
  await programPage.clickPreviousPage();
});

Then('Admin should see the previous page record on the table', async ({ programPage }) => {
  const before = programPage.pageBefore;
  const pageSize = before.range.end - before.range.start + 1;

  await expect(programPage.activePageNumber).toHaveText(String(before.pageNumber - 1));
  await expect.poll(async () => (await programPage.getPaginationRange()).start)
    .toBe(before.range.start - pageSize);

  const after = await programPage.getPaginationRange();
  expect(after.end).toBe(before.range.start - 1);

  const rows = await programPage.getRowTexts();
  expect(rows.length).toBe(pageSize);
  expect(rows).not.toEqual(before.rows);
});

// ---------------- First page ----------------
Given('Admin is on any page except the first page of Program table', async ({ programPage }) => {
  await programPage.VerifyProgramPageOnAddProgram();
  await programPage.goToSecondPage();
});

When('Admin clicks the first page option in the pagination control', async ({ programPage }) => {
  await programPage.clickFirstPage();
});

Then('Admin should see the very first page record on the table', async ({ programPage }) => {
  const before = programPage.pageBefore;
  const pageSize = before.range.end - before.range.start + 1;

  await expect(programPage.activePageNumber).toHaveText('1');
  await expect.poll(async () => (await programPage.getPaginationRange()).start).toBe(1);

  const after = await programPage.getPaginationRange();
  expect(after.end).toBe(pageSize);

  const rows = await programPage.getRowTexts();
  expect(rows).not.toEqual(before.rows);
  expect(rows).toEqual(programPage.firstPageRows);

  await expect(programPage.prevPageButton).toBeDisabled();
  await expect(programPage.firstPageButton).toBeDisabled();
});