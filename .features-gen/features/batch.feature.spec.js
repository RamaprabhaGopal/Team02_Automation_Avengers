// Generated from: features\batch.feature
import { test } from "../../fixtures.js";

test.describe('Batch Page Navigation', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test.describe('Create Batch using Excel data', () => {

    test('Example #1', { tag: ['@batch'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch test data for "valid" from Excel', null, { page }); 
      await When('Admin creates a new Batch using Excel data', null, { batchPage, page }); 
      await Then('Admin should see the newly created Batch', null, { batchPage, page }); 
    });

  });

  test('Admin navigates to Manage Batch page', { tag: ['@batch'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks Batch on the navigation bar', null, { page }); 
    await Then('Admin should be in the Manage Batch Page', null, { batchPage, page }); 
  });

  test('Verify Add New Batch submenu is displayed', { tag: ['@batch', '@Batch_Submenu'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks Batch on the navigation bar', null, { page }); 
    await Then('Admin should see submenu "Add New Batch"', null, { batchPage }); 
  });

  test.describe('Batch page heading is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Heading'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Manage Batch" on the Batch page', null, { batchPage }); 
    });

  });

  test.describe('Presence of disabled Delete Icon', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Disabled_Delete'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Delete" under the header in disabled state', null, { batchPage }); 
    });

  });

  test.describe('Pagination controls are displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Pagination'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Pagination" under the data table', null, { batchPage }); 
    });

  });

  test.describe('Edit icon in each row', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Edit_Icon'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Edit" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Delete icon is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Delete_Icon'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Delete" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Checkbox is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Row_Checkbox'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Checkbox" in each row', null, { batchPage }); 
    });

  });

  test.describe('Verify Batch datatable headers', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Batch Name" in the datatable', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Batch Description" in the datatable', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Batch Status" in the datatable', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "No Of Classes" in the datatable', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Program Name" in the datatable', null, { batchPage }); 
    });

    test('Example #6', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Edit / Delete" in the datatable', null, { batchPage }); 
    });

  });

  test.describe('Verify checkbox in datatable header', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Header_Checkbox'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the "Checkbox" in the datatable header row', null, { batchPage }); 
    });

  });

  test.describe('Sort icon presence', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the sort icon next to "Batch Name"', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the sort icon next to "Batch Description"', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the sort icon next to "Batch Status"', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the sort icon next to "No Of Classes"', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { page }); 
      await Then('Admin should see the sort icon next to "Program Name"', null, { batchPage }); 
    });

  });

  test.describe('Verify Add New Batch dialog', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Add_Dialog'] }, async ({ Given, When, Then, batchPage, homePage, page }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin opens the Add New Batch dialog', null, { batchPage, page }); 
      await Then('Admin should see the "Batch Details" after clicking Add New Batch', null, { batchPage }); 
    });

  });

  test.describe('Verify Add New Batch UI fields', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Add_UI'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch page', null, { batchPage }); 
      await When('Admin clicks Add New Batch', null, { batchPage }); 
      await Then('Admin should see the "Batch Name" on the Batch Details dialog box', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Add_UI'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch page', null, { batchPage }); 
      await When('Admin clicks Add New Batch', null, { batchPage }); 
      await Then('Admin should see the "Number of Classes" on the Batch Details dialog box', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Add_UI'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch page', null, { batchPage }); 
      await When('Admin clicks Add New Batch', null, { batchPage }); 
      await Then('Admin should see the "Description" on the Batch Details dialog box', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Add_UI'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch page', null, { batchPage }); 
      await When('Admin clicks Add New Batch', null, { batchPage }); 
      await Then('Admin should see the "Program Name dropdown" on the Batch Details dialog box', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Add_UI'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch page', null, { batchPage }); 
      await When('Admin clicks Add New Batch', null, { batchPage }); 
      await Then('Admin should see the "Status radio buttons" on the Batch Details dialog box', null, { batchPage }); 
    });

  });

  test('Verify selected program name appears as batch prefix', { tag: ['@batch', '@Batch_Program_Prefix'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin selects a program from the Program Name dropdown', null, { batchPage }); 
    await Then('Admin should see the selected program name in the batch name prefix', null, { batchPage }); 
  });

  test('Verify batch name suffix accepts only numbers', { tag: ['@batch', '@Batch_Suffix_Numeric'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin enters alphabets in the batch name suffix', null, { batchPage }); 
    await Then('Admin should see a suffix validation message', null, { batchPage }); 
  });

  test('Verify batch name prefix cannot be edited', { tag: ['@batch', '@Batch_Prefix_Readonly'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin attempts to edit the batch name prefix', null, { batchPage }); 
    await Then('Admin should see the batch name prefix as read only', null, { batchPage }); 
  });

  test('Create batch using only mandatory fields', { tag: ['@batch', '@Batch_Mandatory_Fields'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin enters valid mandatory fields and saves the batch', null, { batchPage }); 
    await Then('Admin should see a successful batch creation message', null, { batchPage }); 
  });

  test.describe('Verify mandatory field validation', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Mandatory_Validation'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
      await When('Admin leaves the "Batch Name" blank and saves the batch', null, { batchPage }); 
      await Then('Admin should see a validation message for the "Batch Name"', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Mandatory_Validation'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
      await When('Admin leaves the "Number of Classes" blank and saves the batch', null, { batchPage }); 
      await Then('Admin should see a validation message for the "Number of Classes"', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Mandatory_Validation'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
      await When('Admin leaves the "Program Name" blank and saves the batch', null, { batchPage }); 
      await Then('Admin should see a validation message for the "Program Name"', null, { batchPage }); 
    });

  });

  test('Verify Cancel button functionality', { tag: ['@batch', '@Batch_Cancel'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin enters valid batch data and clicks Cancel', null, { batchPage }); 
    await Then('Admin should see the Batch Details dialog closed', null, { batchPage }); 
  });

  test('Verify Close icon functionality', { tag: ['@batch', '@Batch_Close'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin clicks the Close icon', null, { batchPage }); 
    await Then('Admin should see the Batch Details dialog closed', null, { batchPage }); 
  });

  test.describe('Verify Batch Name field is disabled', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Edit_Name_Disabled'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin has opened the Edit Batch dialog', null, { batchPage }); 
      await When('Admin checks the "Batch Name" field', null, { batchPage }); 
      await Then('Admin should see the field as disabled', null, { batchPage }); 
    });

  });

  test.describe('Validate editing batch with invalid data', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Edit_Invalid'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
      await When('Admin updates the "Description" with invalid data and clicks Save', null, { batchPage }); 
      await Then('Admin should see a validation message for the "Description"', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Edit_Invalid'] }, async ({ Given, When, Then, batchPage }) => { 
      await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
      await When('Admin updates the "Number of Classes" with invalid data and clicks Save', null, { batchPage }); 
      await Then('Admin should see a validation message for the "Number of Classes"', null, { batchPage }); 
    });

  });

  test('Verify successful Batch update', { tag: ['@batch', '@Batch_Edit_Valid'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin has opened the Edit Batch dialog', null, { batchPage }); 
    await When('Admin updates the batch with valid data and clicks Save', null, { batchPage }); 
    await Then('Admin should see a successful batch update message', null, { batchPage }); 
  });

  test('Verify Cancel button functionality while editing batch', { tag: ['@batch', '@Batch_Edit_Cancel'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch Details dialog box', null, { batchPage }); 
    await When('Admin updates the batch with valid data and clicks Cancel', null, { batchPage }); 
    await Then('Admin should see the Batch Details dialog closed', null, { batchPage }); 
  });

  test('TC00B30 Display Delete Confirmation', { tag: ['@batch', '@deleteBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin clicks the delete icon on any batch row', null, { batchPage }); 
    await Then('Admin should see the delete confirmation alert box with Yes and No buttons', null, { batchPage }); 
  });

  test('TC00B31 Delete Batch Successfully', { tag: ['@batch', '@deleteBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin clicks the delete icon and confirms deletion by clicking Yes', null, { batchPage }); 
    await Then('Admin should see the successful deletion message and verify that the batch is deleted', null, { batchPage }); 
  });

  test('TC00B32 Cancel Batch Deletion', { tag: ['@batch', '@deleteBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin clicks the delete icon and cancels deletion by clicking No', null, { batchPage }); 
    await Then('Admin should see the confirmation alert box closed and verify that the batch is not deleted', null, { batchPage }); 
  });

  test('TC00B33 Close Delete Confirmation', { tag: ['@batch', '@deleteBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin clicks the delete icon and then clicks the close icon', null, { batchPage }); 
    await Then('Admin should see the confirmation alert box closed', null, { batchPage }); 
  });

  test('TC00B34 Verify Multiple Delete button is enabled after selecting multiple batches', { tag: ['@batch', '@deleteMultipleBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin selects more than one batch using checkbox', null, { batchPage }); 
    await Then('Admin should see the Multiple Delete button enabled', null, { batchPage }); 
  });

  test('TC00B35 Verify Multiple Delete Confirmation form', { tag: ['@batch', '@deleteMultipleBatch'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin selects more than one batch using checkbox', null, { batchPage }); 
    await When('Admin clicks the Multiple Delete button', null, { batchPage }); 
    await Then('Admin should see the multiple delete confirmation form', null, { batchPage }); 
  });

  test('TC00B36 Verify Next Page Navigation', { tag: ['@batch', '@Batch_Pagination', '@nextPage'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page with navigation menu closed', null, { batchPage }); 
    await When('Admin clicks the next page option in pagination', null, { batchPage }); 
    await Then('Admin should see the next page on the batch table', null, { batchPage }); 
  });

  test('TC00B37 Verify Last Page Navigation', { tag: ['@batch', '@Batch_Pagination', '@lastPage'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the Batch page except the last page', null, { batchPage }); 
    await When('Admin clicks the last page option in pagination', null, { batchPage }); 
    await Then('Admin should see the last page on the batch table', null, { batchPage }); 
  });

  test('TC00B38 Verify Previous Page Navigation', { tag: ['@batch', '@Batch_Pagination', '@previousPage'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on the batch table on any page except the first page', null, { batchPage }); 
    await When('Admin clicks the previous page option in pagination', null, { batchPage }); 
    await Then('Admin should see the previous page on the batch table', null, { batchPage }); 
  });

  test('TC00B39 Verify First Page Navigation', { tag: ['@batch', '@Batch_Pagination', '@firstPage'] }, async ({ Given, When, Then, batchPage }) => { 
    await Given('Admin is on any page except the first page of batch table', null, { batchPage }); 
    await When('Admin clicks the first page option in pagination', null, { batchPage }); 
    await Then('Admin should see the very first page on the data table', null, { batchPage }); 
  });

  test('TC00B40 Verify Previous arrow disabled on first page', { tag: ['@batch', '@Batch_Pagination', '@previousDisabled'] }, async ({ Given, Then, batchPage }) => { 
    await Given('Admin is on the first page of batch table', null, { batchPage }); 
    await Then('Admin should see the Previous arrow disabled', null, { batchPage }); 
  });

  test('TC00B41 Verify First page arrow disabled on first page', { tag: ['@batch', '@Batch_Pagination', '@firstDisabled'] }, async ({ Given, Then, batchPage }) => { 
    await Given('Admin is on the first page of batch table', null, { batchPage }); 
    await Then('Admin should see the First page arrow disabled', null, { batchPage }); 
  });

  test('TC00B42 Verify Next page arrow enabled on first page', { tag: ['@batch', '@Batch_Pagination', '@nextEnabled'] }, async ({ Given, Then, batchPage }) => { 
    await Given('Admin is on the first page of batch table', null, { batchPage }); 
    await Then('Admin should see the Next arrow enabled', null, { batchPage }); 
  });

  test('TC00B43 Verify Last page arrow enabled on first page', { tag: ['@batch', '@Batch_Pagination', '@lastEnabled'] }, async ({ Given, Then, batchPage }) => { 
    await Given('Admin is on the first page of batch table', null, { batchPage }); 
    await Then('Admin should see the Last page arrow enabled', null, { batchPage }); 
  });

  test.describe('Verify Batch Search using Excel data - <ScenarioName>', () => {

    test('Verify Batch Search using Excel data - SearchBatchName', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchBatchName"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

    test('Verify Batch Search using Excel data - SearchDescription', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchDescription"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

    test('Verify Batch Search using Excel data - SearchProgram', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchProgram"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

    test('Verify Batch Search using Excel data - SearchClasses', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchClasses"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

    test('Verify Batch Search using Excel data - SearchInvalidBatch', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchInvalidBatch"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

    test('Verify Batch Search using Excel data - SearchStatus', { tag: ['@batch', '@Batch_Search'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch search data from Excel and opens Batch page for "SearchStatus"', null, { batchPage, page }); 
      await When('Admin searches batch data using Excel', null, { batchPage, page }); 
      await Then('Admin should see the expected batch search results', null, { batchPage, page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\batch.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":14,"tags":["@batch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given Admin loads batch test data for \"valid\" from Excel","stepMatchArguments":[{"group":{"start":32,"value":"\"valid\"","children":[{"start":33,"value":"valid","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When Admin creates a new Batch using Excel data","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the newly created Batch","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":17,"tags":["@batch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":18,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then Admin should be in the Manage Batch Page","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":24,"tags":["@batch","@Batch_Submenu"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":25,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then Admin should see submenu \"Add New Batch\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Add New Batch\"","children":[{"start":26,"value":"Add New Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":34,"pickleLine":41,"tags":["@batch","@Batch_Heading"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Manage Batch\" on the Batch page","stepMatchArguments":[{"group":{"start":21,"value":"\"Manage Batch\"","children":[{"start":22,"value":"Manage Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":44,"pickleLine":52,"tags":["@batch","@Batch_Disabled_Delete"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":46,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" under the header in disabled state","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":54,"pickleLine":63,"tags":["@batch","@Batch_Pagination"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":57,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Pagination\" under the data table","stepMatchArguments":[{"group":{"start":21,"value":"\"Pagination\"","children":[{"start":22,"value":"Pagination","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":64,"pickleLine":74,"tags":["@batch","@Batch_Edit_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":68,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":69,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":70,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit\"","children":[{"start":22,"value":"Edit","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":74,"pickleLine":85,"tags":["@batch","@Batch_Delete_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":79,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":81,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":84,"pickleLine":96,"tags":["@batch","@Batch_Row_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":90,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":86,"gherkinStepLine":91,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":87,"gherkinStepLine":92,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":94,"pickleLine":107,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":95,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Name\"","children":[{"start":22,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":100,"pickleLine":108,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":101,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Description\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Description\"","children":[{"start":22,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":106,"pickleLine":109,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Status\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Status\"","children":[{"start":22,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":112,"pickleLine":110,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"No Of Classes\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"No Of Classes\"","children":[{"start":22,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":118,"pickleLine":111,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":120,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Program Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Program Name\"","children":[{"start":22,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":124,"pickleLine":112,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":101,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":102,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":127,"gherkinStepLine":103,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit / Delete\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit / Delete\"","children":[{"start":22,"value":"Edit / Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":134,"pickleLine":123,"tags":["@batch","@Batch_Header_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":135,"gherkinStepLine":117,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":136,"gherkinStepLine":118,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":137,"gherkinStepLine":119,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in the datatable header row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":144,"pickleLine":134,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":145,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":146,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":130,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Name\"","children":[{"start":40,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":150,"pickleLine":135,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":151,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":152,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":153,"gherkinStepLine":130,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Description\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Description\"","children":[{"start":40,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":156,"pickleLine":136,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":157,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":158,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":130,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Status\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Status\"","children":[{"start":40,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":162,"pickleLine":137,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":163,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":164,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":165,"gherkinStepLine":130,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"No Of Classes\"","stepMatchArguments":[{"group":{"start":39,"value":"\"No Of Classes\"","children":[{"start":40,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":168,"pickleLine":138,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":169,"gherkinStepLine":128,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":170,"gherkinStepLine":129,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":171,"gherkinStepLine":130,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Program Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Program Name\"","children":[{"start":40,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":178,"pickleLine":150,"tags":["@batch","@Batch_Add_Dialog"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":179,"gherkinStepLine":143,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":180,"gherkinStepLine":145,"keywordType":"Action","textWithKeyword":"When Admin opens the Add New Batch dialog","stepMatchArguments":[]},{"pwStepLine":181,"gherkinStepLine":146,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Details\" after clicking Add New Batch","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Details\"","children":[{"start":22,"value":"Batch Details","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":188,"pickleLine":162,"tags":["@batch","@Batch_Add_UI"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":189,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page","stepMatchArguments":[]},{"pwStepLine":190,"gherkinStepLine":157,"keywordType":"Action","textWithKeyword":"When Admin clicks Add New Batch","stepMatchArguments":[]},{"pwStepLine":191,"gherkinStepLine":158,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Name\" on the Batch Details dialog box","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Name\"","children":[{"start":22,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":194,"pickleLine":163,"tags":["@batch","@Batch_Add_UI"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":195,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page","stepMatchArguments":[]},{"pwStepLine":196,"gherkinStepLine":157,"keywordType":"Action","textWithKeyword":"When Admin clicks Add New Batch","stepMatchArguments":[]},{"pwStepLine":197,"gherkinStepLine":158,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Number of Classes\" on the Batch Details dialog box","stepMatchArguments":[{"group":{"start":21,"value":"\"Number of Classes\"","children":[{"start":22,"value":"Number of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":200,"pickleLine":164,"tags":["@batch","@Batch_Add_UI"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":201,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page","stepMatchArguments":[]},{"pwStepLine":202,"gherkinStepLine":157,"keywordType":"Action","textWithKeyword":"When Admin clicks Add New Batch","stepMatchArguments":[]},{"pwStepLine":203,"gherkinStepLine":158,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Description\" on the Batch Details dialog box","stepMatchArguments":[{"group":{"start":21,"value":"\"Description\"","children":[{"start":22,"value":"Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":206,"pickleLine":165,"tags":["@batch","@Batch_Add_UI"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":207,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page","stepMatchArguments":[]},{"pwStepLine":208,"gherkinStepLine":157,"keywordType":"Action","textWithKeyword":"When Admin clicks Add New Batch","stepMatchArguments":[]},{"pwStepLine":209,"gherkinStepLine":158,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Program Name dropdown\" on the Batch Details dialog box","stepMatchArguments":[{"group":{"start":21,"value":"\"Program Name dropdown\"","children":[{"start":22,"value":"Program Name dropdown","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":212,"pickleLine":166,"tags":["@batch","@Batch_Add_UI"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":213,"gherkinStepLine":156,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page","stepMatchArguments":[]},{"pwStepLine":214,"gherkinStepLine":157,"keywordType":"Action","textWithKeyword":"When Admin clicks Add New Batch","stepMatchArguments":[]},{"pwStepLine":215,"gherkinStepLine":158,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Status radio buttons\" on the Batch Details dialog box","stepMatchArguments":[{"group":{"start":21,"value":"\"Status radio buttons\"","children":[{"start":22,"value":"Status radio buttons","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":220,"pickleLine":171,"tags":["@batch","@Batch_Program_Prefix"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":221,"gherkinStepLine":172,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":222,"gherkinStepLine":173,"keywordType":"Action","textWithKeyword":"When Admin selects a program from the Program Name dropdown","stepMatchArguments":[]},{"pwStepLine":223,"gherkinStepLine":174,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the selected program name in the batch name prefix","stepMatchArguments":[]}]},
  {"pwTestLine":226,"pickleLine":178,"tags":["@batch","@Batch_Suffix_Numeric"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":227,"gherkinStepLine":179,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":228,"gherkinStepLine":180,"keywordType":"Action","textWithKeyword":"When Admin enters alphabets in the batch name suffix","stepMatchArguments":[]},{"pwStepLine":229,"gherkinStepLine":181,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a suffix validation message","stepMatchArguments":[]}]},
  {"pwTestLine":232,"pickleLine":185,"tags":["@batch","@Batch_Prefix_Readonly"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":233,"gherkinStepLine":186,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":234,"gherkinStepLine":187,"keywordType":"Action","textWithKeyword":"When Admin attempts to edit the batch name prefix","stepMatchArguments":[]},{"pwStepLine":235,"gherkinStepLine":188,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the batch name prefix as read only","stepMatchArguments":[]}]},
  {"pwTestLine":238,"pickleLine":192,"tags":["@batch","@Batch_Mandatory_Fields"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":239,"gherkinStepLine":193,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":240,"gherkinStepLine":194,"keywordType":"Action","textWithKeyword":"When Admin enters valid mandatory fields and saves the batch","stepMatchArguments":[]},{"pwStepLine":241,"gherkinStepLine":195,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a successful batch creation message","stepMatchArguments":[]}]},
  {"pwTestLine":246,"pickleLine":206,"tags":["@batch","@Batch_Mandatory_Validation"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":247,"gherkinStepLine":200,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":248,"gherkinStepLine":201,"keywordType":"Action","textWithKeyword":"When Admin leaves the \"Batch Name\" blank and saves the batch","stepMatchArguments":[{"group":{"start":17,"value":"\"Batch Name\"","children":[{"start":18,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":249,"gherkinStepLine":202,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a validation message for the \"Batch Name\"","stepMatchArguments":[{"group":{"start":46,"value":"\"Batch Name\"","children":[{"start":47,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":252,"pickleLine":207,"tags":["@batch","@Batch_Mandatory_Validation"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":253,"gherkinStepLine":200,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":254,"gherkinStepLine":201,"keywordType":"Action","textWithKeyword":"When Admin leaves the \"Number of Classes\" blank and saves the batch","stepMatchArguments":[{"group":{"start":17,"value":"\"Number of Classes\"","children":[{"start":18,"value":"Number of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":255,"gherkinStepLine":202,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a validation message for the \"Number of Classes\"","stepMatchArguments":[{"group":{"start":46,"value":"\"Number of Classes\"","children":[{"start":47,"value":"Number of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":258,"pickleLine":208,"tags":["@batch","@Batch_Mandatory_Validation"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":259,"gherkinStepLine":200,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":260,"gherkinStepLine":201,"keywordType":"Action","textWithKeyword":"When Admin leaves the \"Program Name\" blank and saves the batch","stepMatchArguments":[{"group":{"start":17,"value":"\"Program Name\"","children":[{"start":18,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":261,"gherkinStepLine":202,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a validation message for the \"Program Name\"","stepMatchArguments":[{"group":{"start":46,"value":"\"Program Name\"","children":[{"start":47,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":266,"pickleLine":212,"tags":["@batch","@Batch_Cancel"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":267,"gherkinStepLine":213,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":268,"gherkinStepLine":214,"keywordType":"Action","textWithKeyword":"When Admin enters valid batch data and clicks Cancel","stepMatchArguments":[]},{"pwStepLine":269,"gherkinStepLine":215,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Batch Details dialog closed","stepMatchArguments":[]}]},
  {"pwTestLine":272,"pickleLine":219,"tags":["@batch","@Batch_Close"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":273,"gherkinStepLine":220,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":274,"gherkinStepLine":221,"keywordType":"Action","textWithKeyword":"When Admin clicks the Close icon","stepMatchArguments":[]},{"pwStepLine":275,"gherkinStepLine":222,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Batch Details dialog closed","stepMatchArguments":[]}]},
  {"pwTestLine":280,"pickleLine":237,"tags":["@batch","@Batch_Edit_Name_Disabled"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":281,"gherkinStepLine":231,"keywordType":"Context","textWithKeyword":"Given Admin has opened the Edit Batch dialog","stepMatchArguments":[]},{"pwStepLine":282,"gherkinStepLine":232,"keywordType":"Action","textWithKeyword":"When Admin checks the \"Batch Name\" field","stepMatchArguments":[{"group":{"start":17,"value":"\"Batch Name\"","children":[{"start":18,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":283,"gherkinStepLine":233,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the field as disabled","stepMatchArguments":[]}]},
  {"pwTestLine":290,"pickleLine":247,"tags":["@batch","@Batch_Edit_Invalid"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":291,"gherkinStepLine":241,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":292,"gherkinStepLine":242,"keywordType":"Action","textWithKeyword":"When Admin updates the \"Description\" with invalid data and clicks Save","stepMatchArguments":[{"group":{"start":18,"value":"\"Description\"","children":[{"start":19,"value":"Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":293,"gherkinStepLine":243,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a validation message for the \"Description\"","stepMatchArguments":[{"group":{"start":46,"value":"\"Description\"","children":[{"start":47,"value":"Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":296,"pickleLine":248,"tags":["@batch","@Batch_Edit_Invalid"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":297,"gherkinStepLine":241,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":298,"gherkinStepLine":242,"keywordType":"Action","textWithKeyword":"When Admin updates the \"Number of Classes\" with invalid data and clicks Save","stepMatchArguments":[{"group":{"start":18,"value":"\"Number of Classes\"","children":[{"start":19,"value":"Number of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":299,"gherkinStepLine":243,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a validation message for the \"Number of Classes\"","stepMatchArguments":[{"group":{"start":46,"value":"\"Number of Classes\"","children":[{"start":47,"value":"Number of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":304,"pickleLine":252,"tags":["@batch","@Batch_Edit_Valid"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":305,"gherkinStepLine":253,"keywordType":"Context","textWithKeyword":"Given Admin has opened the Edit Batch dialog","stepMatchArguments":[]},{"pwStepLine":306,"gherkinStepLine":254,"keywordType":"Action","textWithKeyword":"When Admin updates the batch with valid data and clicks Save","stepMatchArguments":[]},{"pwStepLine":307,"gherkinStepLine":255,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a successful batch update message","stepMatchArguments":[]}]},
  {"pwTestLine":310,"pickleLine":259,"tags":["@batch","@Batch_Edit_Cancel"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":311,"gherkinStepLine":260,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch Details dialog box","stepMatchArguments":[]},{"pwStepLine":312,"gherkinStepLine":261,"keywordType":"Action","textWithKeyword":"When Admin updates the batch with valid data and clicks Cancel","stepMatchArguments":[]},{"pwStepLine":313,"gherkinStepLine":262,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Batch Details dialog closed","stepMatchArguments":[]}]},
  {"pwTestLine":316,"pickleLine":266,"tags":["@batch","@deleteBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":317,"gherkinStepLine":267,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":318,"gherkinStepLine":268,"keywordType":"Action","textWithKeyword":"When Admin clicks the delete icon on any batch row","stepMatchArguments":[]},{"pwStepLine":319,"gherkinStepLine":269,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the delete confirmation alert box with Yes and No buttons","stepMatchArguments":[]}]},
  {"pwTestLine":322,"pickleLine":272,"tags":["@batch","@deleteBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":323,"gherkinStepLine":273,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":324,"gherkinStepLine":274,"keywordType":"Action","textWithKeyword":"When Admin clicks the delete icon and confirms deletion by clicking Yes","stepMatchArguments":[]},{"pwStepLine":325,"gherkinStepLine":275,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the successful deletion message and verify that the batch is deleted","stepMatchArguments":[]}]},
  {"pwTestLine":328,"pickleLine":278,"tags":["@batch","@deleteBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":329,"gherkinStepLine":279,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":330,"gherkinStepLine":280,"keywordType":"Action","textWithKeyword":"When Admin clicks the delete icon and cancels deletion by clicking No","stepMatchArguments":[]},{"pwStepLine":331,"gherkinStepLine":281,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the confirmation alert box closed and verify that the batch is not deleted","stepMatchArguments":[]}]},
  {"pwTestLine":334,"pickleLine":284,"tags":["@batch","@deleteBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":335,"gherkinStepLine":285,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":336,"gherkinStepLine":286,"keywordType":"Action","textWithKeyword":"When Admin clicks the delete icon and then clicks the close icon","stepMatchArguments":[]},{"pwStepLine":337,"gherkinStepLine":287,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the confirmation alert box closed","stepMatchArguments":[]}]},
  {"pwTestLine":340,"pickleLine":294,"tags":["@batch","@deleteMultipleBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":341,"gherkinStepLine":295,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":342,"gherkinStepLine":296,"keywordType":"Action","textWithKeyword":"When Admin selects more than one batch using checkbox","stepMatchArguments":[]},{"pwStepLine":343,"gherkinStepLine":297,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Multiple Delete button enabled","stepMatchArguments":[]}]},
  {"pwTestLine":346,"pickleLine":301,"tags":["@batch","@deleteMultipleBatch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":347,"gherkinStepLine":302,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":348,"gherkinStepLine":303,"keywordType":"Action","textWithKeyword":"When Admin selects more than one batch using checkbox","stepMatchArguments":[]},{"pwStepLine":349,"gherkinStepLine":304,"keywordType":"Action","textWithKeyword":"When Admin clicks the Multiple Delete button","stepMatchArguments":[]},{"pwStepLine":350,"gherkinStepLine":305,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the multiple delete confirmation form","stepMatchArguments":[]}]},
  {"pwTestLine":353,"pickleLine":313,"tags":["@batch","@Batch_Pagination","@nextPage"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":354,"gherkinStepLine":314,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page with navigation menu closed","stepMatchArguments":[]},{"pwStepLine":355,"gherkinStepLine":315,"keywordType":"Action","textWithKeyword":"When Admin clicks the next page option in pagination","stepMatchArguments":[]},{"pwStepLine":356,"gherkinStepLine":316,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the next page on the batch table","stepMatchArguments":[]}]},
  {"pwTestLine":359,"pickleLine":320,"tags":["@batch","@Batch_Pagination","@lastPage"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":360,"gherkinStepLine":321,"keywordType":"Context","textWithKeyword":"Given Admin is on the Batch page except the last page","stepMatchArguments":[]},{"pwStepLine":361,"gherkinStepLine":322,"keywordType":"Action","textWithKeyword":"When Admin clicks the last page option in pagination","stepMatchArguments":[]},{"pwStepLine":362,"gherkinStepLine":323,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the last page on the batch table","stepMatchArguments":[]}]},
  {"pwTestLine":365,"pickleLine":327,"tags":["@batch","@Batch_Pagination","@previousPage"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":366,"gherkinStepLine":328,"keywordType":"Context","textWithKeyword":"Given Admin is on the batch table on any page except the first page","stepMatchArguments":[]},{"pwStepLine":367,"gherkinStepLine":329,"keywordType":"Action","textWithKeyword":"When Admin clicks the previous page option in pagination","stepMatchArguments":[]},{"pwStepLine":368,"gherkinStepLine":330,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the previous page on the batch table","stepMatchArguments":[]}]},
  {"pwTestLine":371,"pickleLine":334,"tags":["@batch","@Batch_Pagination","@firstPage"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":372,"gherkinStepLine":335,"keywordType":"Context","textWithKeyword":"Given Admin is on any page except the first page of batch table","stepMatchArguments":[]},{"pwStepLine":373,"gherkinStepLine":336,"keywordType":"Action","textWithKeyword":"When Admin clicks the first page option in pagination","stepMatchArguments":[]},{"pwStepLine":374,"gherkinStepLine":337,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the very first page on the data table","stepMatchArguments":[]}]},
  {"pwTestLine":377,"pickleLine":341,"tags":["@batch","@Batch_Pagination","@previousDisabled"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":378,"gherkinStepLine":342,"keywordType":"Context","textWithKeyword":"Given Admin is on the first page of batch table","stepMatchArguments":[]},{"pwStepLine":379,"gherkinStepLine":343,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Previous arrow disabled","stepMatchArguments":[]}]},
  {"pwTestLine":382,"pickleLine":347,"tags":["@batch","@Batch_Pagination","@firstDisabled"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":383,"gherkinStepLine":348,"keywordType":"Context","textWithKeyword":"Given Admin is on the first page of batch table","stepMatchArguments":[]},{"pwStepLine":384,"gherkinStepLine":349,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the First page arrow disabled","stepMatchArguments":[]}]},
  {"pwTestLine":387,"pickleLine":353,"tags":["@batch","@Batch_Pagination","@nextEnabled"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":388,"gherkinStepLine":354,"keywordType":"Context","textWithKeyword":"Given Admin is on the first page of batch table","stepMatchArguments":[]},{"pwStepLine":389,"gherkinStepLine":355,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Next arrow enabled","stepMatchArguments":[]}]},
  {"pwTestLine":392,"pickleLine":359,"tags":["@batch","@Batch_Pagination","@lastEnabled"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":393,"gherkinStepLine":360,"keywordType":"Context","textWithKeyword":"Given Admin is on the first page of batch table","stepMatchArguments":[]},{"pwStepLine":394,"gherkinStepLine":361,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Last page arrow enabled","stepMatchArguments":[]}]},
  {"pwTestLine":399,"pickleLine":377,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":400,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchBatchName\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchBatchName\"","children":[{"start":67,"value":"SearchBatchName","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":401,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":402,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
  {"pwTestLine":405,"pickleLine":378,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":406,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchDescription\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchDescription\"","children":[{"start":67,"value":"SearchDescription","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":407,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":408,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
  {"pwTestLine":411,"pickleLine":379,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":412,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchProgram\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchProgram\"","children":[{"start":67,"value":"SearchProgram","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":413,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":414,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
  {"pwTestLine":417,"pickleLine":380,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":418,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchClasses\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchClasses\"","children":[{"start":67,"value":"SearchClasses","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":419,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":420,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
  {"pwTestLine":423,"pickleLine":381,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":424,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchInvalidBatch\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchInvalidBatch\"","children":[{"start":67,"value":"SearchInvalidBatch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":425,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":426,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
  {"pwTestLine":429,"pickleLine":382,"tags":["@batch","@Batch_Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":430,"gherkinStepLine":371,"keywordType":"Context","textWithKeyword":"Given Admin loads batch search data from Excel and opens Batch page for \"SearchStatus\"","stepMatchArguments":[{"group":{"start":66,"value":"\"SearchStatus\"","children":[{"start":67,"value":"SearchStatus","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":431,"gherkinStepLine":372,"keywordType":"Action","textWithKeyword":"When Admin searches batch data using Excel","stepMatchArguments":[]},{"pwStepLine":432,"gherkinStepLine":373,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the expected batch search results","stepMatchArguments":[]}]},
]; // bdd-data-end