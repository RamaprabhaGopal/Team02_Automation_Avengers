// Generated from: features\program.feature
import { test } from "../../fixtures.js";

test.describe('Program', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test('Program page navigation', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should be navigated to Program page', null, { homePage }); 
  });

  test('Program-Sub menu displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see sub menu in menu bar as "Add New Program"', null, { programPage }); 
  });

  test('Manage program heading presence', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the heading "Manage Program"', null, { programPage }); 
  });

  test('Manage program heading alignment', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see manage program heading aligned on the left side', null, { programPage }); 
  });

  test('Multiple Delete button state', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see a Delete button in left top is disabled', null, { programPage }); 
  });

  test('Search box is displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see Search bar', null, { programPage }); 
  });

  test('Search placeholder presence', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see search... placeholder text', null, { programPage }); 
  });

  test('Column header name of data table', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete', null, { programPage }); 
  });

  test('Checkbox default state - header', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see checkbox default state as unchecked beside Program Name column header', null, { programPage }); 
  });

  test('Checkbox default state - datatable each rows', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see check box default state as unchecked on the left side in all rows against program name', null, { programPage }); 
  });

  test('Sort icon presence', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete', null, { programPage }); 
  });

  test('Edit and delete icon presence', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the Edit and Delete buttons on each row of the data table', null, { programPage }); 
  });

  test('Pagination controls are displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table', null, { programPage }); 
  });

  test('Footer message is displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the footer as "In total there are z programs"', null, { programPage }); 
  });

  test('Add New Program dialog is displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Program Details dialog', null, { programPage }); 
  });

  test('Mandatory fields indicator', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see red asterisk mark beside mandatory field "Name" and "status"', null, { programPage }); 
  });

  test('Name field is displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see the Name text box', null, { programPage }); 
  });

  test('Description field is displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see the Description text box', null, { programPage }); 
  });

  test('Status radio buttons are displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Active and Inactive radio buttons', null, { programPage }); 
  });

  test('Save and cancel buttons are displayed', { tag: ['@program', '@UIValidation1'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Save and Cancel button', null, { programPage }); 
  });

  test.describe('Empty form submission', () => {

    test('Example #1', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
      await Given('Admin is on Program details dialog box', null, { programPage }); 
      await When('Admin clicks Save button with invalid field details', null, { programPage }); 
      await Then('Admin gets message "Blank_Status" is required', null, { programPage }); 
    });

    test('Example #2', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
      await Given('Admin is on Program details dialog box', null, { programPage }); 
      await When('Admin clicks Save button with invalid field details', null, { programPage }); 
      await Then('Admin gets message "Blank_Programname" is required', null, { programPage }); 
    });

    test('Example #3', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
      await Given('Admin is on Program details dialog box', null, { programPage }); 
      await When('Admin clicks Save button with invalid field details', null, { programPage }); 
      await Then('Admin gets message "Numeric_Programname" is required', null, { programPage }); 
    });

  });

  test('Cancel button functionality', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin clicks Cancel button', null, { programPage }); 
    await Then('Admin can see Program Details form disappears', null, { programPage }); 
  });

  test('Close button (X) functionality', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin clicks X button', null, { programPage }); 
    await Then('Admin can see Program Details form disappears', null, { programPage }); 
  });

  test('Add new program with valid details', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin enter valid "Valid_ProgramCreation" for mandatory fields and Click on save button', null, { programPage }); 
    await Then('Admin gets message Program Created Successfully', null, { programPage }); 
  });

  test('Verify added Program is created', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin searches with newly created "Valid_ProgramCreation"', null, { programPage }); 
    await Then('Admin should see the Records of the newly created Program details', null, { programPage }); 
  });

  test('Edit icon functionality', { tag: ['@program', '@EditProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on Edit option for particular program "Valid_ProgramCreation"', null, { programPage }); 
    await Then('Admin should see Program Details dialog', null, { programPage }); 
  });

  test('Edit Program Name', { tag: ['@program', '@EditProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box with particular program "Valid_ProgramCreation"', null, { programPage }); 
    await When('Admin clicks save button after editing the program name "Valid_ProgramUpdation"', null, { programPage }); 
    await Then('Admin gets message \'Program Updated\'', null, { programPage }); 
  });

  test('Edit Description', { tag: ['@program', '@EditProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box with particular program "Valid_ProgramUpdation"', null, { programPage }); 
    await When('Admin clicks save button after editing the description "Valid_ProgramUpdation"', null, { programPage }); 
    await Then('Admin gets message \'Program Updated\'', null, { programPage }); 
  });

  test('Edit Status', { tag: ['@program', '@EditProgramFunctional'] }, async ({ Given, When, programPage }) => { 
    await Given('Admin is on Program details dialog box with particular program "Valid_ProgramUpdation"', null, { programPage }); 
    await When('Admin clicks save button after changing the status of the program "Valid_ProgramUpdation"', null, { programPage }); 
  });

  test('Verify edited Program details', { tag: ['@program', '@EditProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin searches with newly Updated Program "Valid_ProgramUpdation"', null, { programPage }); 
    await Then('Admin verifies that the details are correctly updated', null, { programPage }); 
  });

  test('Search by program name', { tag: ['@program', '@Search'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin enters the program name "Valid_ProgramUpdation" in search box', null, { programPage }); 
    await Then('Admin should see Program name, description, and status for searched program name', null, { programPage }); 
  });

  test('Search by program description', { tag: ['@program', '@Search'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin enters the program description "Valid_ProgramUpdation" in search box', null, { programPage }); 
    await Then('Admin should see Program name, description, and status for searched program description', null, { programPage }); 
  });

  test('Search by Non-Existent Program Name', { tag: ['@program', '@Search'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin enters the program "Numeric_Programname" in search box that does not exist', null, { programPage }); 
    await Then('There should be zero results', null, { programPage }); 
  });

  test('Search by partial program name', { tag: ['@program', '@Searchone'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin enters the partial name of program "Valid_ProgramUpdation" in search box', null, { programPage }); 
    await Then('Admin should be able to see Program name, description, and status for searched program name', null, { programPage }); 
  });

  test('Display Delete Confirmation', { tag: ['@program', '@DeleteProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on delete icon for a program "Valid_ProgramUpdation"', null, { programPage }); 
    await Then('Admin will get confirm deletion dialog box', null, { programPage }); 
  });

  test('Cancel Program Deletion', { tag: ['@program', '@DeleteProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"', null, { programPage }); 
    await When('Admin clicks on "No" button', null, { programPage }); 
    await Then('Admin can see Confirmation form disappears', null, { programPage }); 
  });

  test('Close Delete Confirmation', { tag: ['@program', '@DeleteProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"', null, { programPage }); 
    await When('Admin Click on "X" button', null, { programPage }); 
    await Then('Admin can see Confirmation form disappears', null, { programPage }); 
  });

  test('Delete Program Successfully', { tag: ['@program', '@DeleteProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Confirm deletion form for a program "Valid_ProgramUpdation"', null, { programPage }); 
    await When('Admin clicks on "Yes" button', null, { programPage }); 
    await Then('Admin gets message \'Program Deleted\'', null, { programPage }); 
  });

  test('Deleted Program visibility', { tag: ['@program', '@DeleteProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin Searches for Deleted Program name "Valid_ProgramUpdation"', null, { programPage }); 
    await Then('There should be zero results', null, { programPage }); 
  });

  test('Select multiple programs', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin selects program by clicking on the checkbox', null, { programPage }); 
    await Then('Mulitple delete box under manage program must be enabled', null, { programPage }); 
  });

  test('Show mutiple delete confirmation dialog', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on the delete button on the left top of the program page', null, { programPage }); 
    await Then('Admin lands on Confirmation form', null, { programPage }); 
  });

  test('Cancel Multiple Deletion and checks programs still selected', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Multiple delete Confirmation form "MultipleDeleteProgram1"', null, { programPage }); 
    await When('Admin clicks on "No" button', null, { programPage }); 
    await Then('Admin can see Programs are still selected and not deleted', null, { programPage }); 
  });

  test('Close Multiple deletion confirmation', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Multiple delete Confirmation form "MultipleDeleteProgram2"', null, { programPage }); 
    await When('Admin Click on "X" button', null, { programPage }); 
    await Then('Admin can see Confirmation form disappears', null, { programPage }); 
  });

  test('Delete selected program', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Multiple delete Confirmation form "MultipleDeleteProgram3"', null, { programPage }); 
    await When('Admin clicks on "Yes" button', null, { programPage }); 
    await Then('Admin gets message "Programs deleted"', null, { programPage }); 
  });

  test('Verify table after deleting program names', { tag: ['@program', '@MultipleDeleteProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin searches for all deleted program names "MultipleDeleteProgram3"', null, { programPage }); 
    await Then('There should be no programs after delete "MultipleDeleteProgram3"', null, { programPage }); 
  });

  test('Sorting of  Program name in Ascending order', { tag: ['@program', '@SortingProgram'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on Arrow next to programName', null, { programPage }); 
    await Then('Admin should  See the Program Name is sorted in Ascending order', null, { programPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\program.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Admin should be navigated to Program page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":14,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then Admin should see sub menu in menu bar as \"Add New Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":20,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":21,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the heading \"Manage Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":26,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then Admin should see manage program heading aligned on the left side","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":32,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a Delete button in left top is disabled","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":38,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":39,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Search bar","stepMatchArguments":[]}]},
  {"pwTestLine":46,"pickleLine":44,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":45,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then Admin should see search... placeholder text","stepMatchArguments":[]}]},
  {"pwTestLine":52,"pickleLine":50,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete","stepMatchArguments":[]}]},
  {"pwTestLine":58,"pickleLine":56,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":57,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then Admin should see checkbox default state as unchecked beside Program Name column header","stepMatchArguments":[]}]},
  {"pwTestLine":64,"pickleLine":62,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":63,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"Then Admin should see check box default state as unchecked on the left side in all rows against program name","stepMatchArguments":[]}]},
  {"pwTestLine":70,"pickleLine":68,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":69,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":71,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort arrow icon beside to each column header except Edit and Delete","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":74,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":75,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":76,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":77,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Edit and Delete buttons on each row of the data table","stepMatchArguments":[]}]},
  {"pwTestLine":82,"pickleLine":80,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":81,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the text as \"Showing x to y of z entries\" along with Pagination controls below the table","stepMatchArguments":[]}]},
  {"pwTestLine":88,"pickleLine":86,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":87,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":88,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the footer as \"In total there are z programs\"","stepMatchArguments":[]}]},
  {"pwTestLine":94,"pickleLine":92,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":95,"gherkinStepLine":93,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":94,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":95,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program Details dialog","stepMatchArguments":[]}]},
  {"pwTestLine":100,"pickleLine":98,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":101,"gherkinStepLine":99,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":100,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":101,"keywordType":"Outcome","textWithKeyword":"Then Admin should see red asterisk mark beside mandatory field \"Name\" and \"status\"","stepMatchArguments":[]}]},
  {"pwTestLine":106,"pickleLine":104,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":105,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":106,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":107,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Name text box","stepMatchArguments":[]}]},
  {"pwTestLine":112,"pickleLine":110,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":111,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":112,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":113,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Description text box","stepMatchArguments":[]}]},
  {"pwTestLine":118,"pickleLine":116,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":117,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":120,"gherkinStepLine":118,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":119,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Active and Inactive radio buttons","stepMatchArguments":[]}]},
  {"pwTestLine":124,"pickleLine":122,"tags":["@program","@UIValidation1"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":123,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":124,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":127,"gherkinStepLine":125,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Save and Cancel button","stepMatchArguments":[]}]},
  {"pwTestLine":132,"pickleLine":134,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":133,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":134,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Save button with invalid field details","stepMatchArguments":[]},{"pwStepLine":135,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message \"Blank_Status\" is required","stepMatchArguments":[{"group":{"start":19,"value":"\"Blank_Status\"","children":[{"start":20,"value":"Blank_Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":138,"pickleLine":135,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":139,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":140,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Save button with invalid field details","stepMatchArguments":[]},{"pwStepLine":141,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message \"Blank_Programname\" is required","stepMatchArguments":[{"group":{"start":19,"value":"\"Blank_Programname\"","children":[{"start":20,"value":"Blank_Programname","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":144,"pickleLine":136,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":145,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":146,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Save button with invalid field details","stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message \"Numeric_Programname\" is required","stepMatchArguments":[{"group":{"start":19,"value":"\"Numeric_Programname\"","children":[{"start":20,"value":"Numeric_Programname","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":152,"pickleLine":140,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":153,"gherkinStepLine":141,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":154,"gherkinStepLine":142,"keywordType":"Action","textWithKeyword":"When Admin clicks Cancel button","stepMatchArguments":[]},{"pwStepLine":155,"gherkinStepLine":143,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Program Details form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":158,"pickleLine":146,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":147,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":160,"gherkinStepLine":148,"keywordType":"Action","textWithKeyword":"When Admin clicks X button","stepMatchArguments":[]},{"pwStepLine":161,"gherkinStepLine":149,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Program Details form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":164,"pickleLine":152,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":165,"gherkinStepLine":153,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":166,"gherkinStepLine":154,"keywordType":"Action","textWithKeyword":"When Admin enter valid \"Valid_ProgramCreation\" for mandatory fields and Click on save button","stepMatchArguments":[{"group":{"start":18,"value":"\"Valid_ProgramCreation\"","children":[{"start":19,"value":"Valid_ProgramCreation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":167,"gherkinStepLine":155,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message Program Created Successfully","stepMatchArguments":[]}]},
  {"pwTestLine":170,"pickleLine":158,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":171,"gherkinStepLine":159,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":172,"gherkinStepLine":160,"keywordType":"Action","textWithKeyword":"When Admin searches with newly created \"Valid_ProgramCreation\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Valid_ProgramCreation\"","children":[{"start":35,"value":"Valid_ProgramCreation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":173,"gherkinStepLine":161,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Records of the newly created Program details","stepMatchArguments":[]}]},
  {"pwTestLine":176,"pickleLine":164,"tags":["@program","@EditProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":177,"gherkinStepLine":165,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":178,"gherkinStepLine":166,"keywordType":"Action","textWithKeyword":"When Admin clicks on Edit option for particular program \"Valid_ProgramCreation\"","stepMatchArguments":[{"group":{"start":51,"value":"\"Valid_ProgramCreation\"","children":[{"start":52,"value":"Valid_ProgramCreation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":179,"gherkinStepLine":167,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program Details dialog","stepMatchArguments":[]}]},
  {"pwTestLine":182,"pickleLine":170,"tags":["@program","@EditProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":183,"gherkinStepLine":171,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box with particular program \"Valid_ProgramCreation\"","stepMatchArguments":[{"group":{"start":63,"value":"\"Valid_ProgramCreation\"","children":[{"start":64,"value":"Valid_ProgramCreation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":184,"gherkinStepLine":172,"keywordType":"Action","textWithKeyword":"When Admin clicks save button after editing the program name \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":56,"value":"\"Valid_ProgramUpdation\"","children":[{"start":57,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":185,"gherkinStepLine":173,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message 'Program Updated'","stepMatchArguments":[{"group":{"start":19,"value":"'Program Updated'","children":[{"children":[{}]},{"start":20,"value":"Program Updated","children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":188,"pickleLine":176,"tags":["@program","@EditProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":189,"gherkinStepLine":177,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box with particular program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":63,"value":"\"Valid_ProgramUpdation\"","children":[{"start":64,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":190,"gherkinStepLine":178,"keywordType":"Action","textWithKeyword":"When Admin clicks save button after editing the description \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":55,"value":"\"Valid_ProgramUpdation\"","children":[{"start":56,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":191,"gherkinStepLine":179,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message 'Program Updated'","stepMatchArguments":[{"group":{"start":19,"value":"'Program Updated'","children":[{"children":[{}]},{"start":20,"value":"Program Updated","children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":194,"pickleLine":183,"tags":["@program","@EditProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":195,"gherkinStepLine":184,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box with particular program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":63,"value":"\"Valid_ProgramUpdation\"","children":[{"start":64,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":196,"gherkinStepLine":185,"keywordType":"Action","textWithKeyword":"When Admin clicks save button after changing the status of the program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":66,"value":"\"Valid_ProgramUpdation\"","children":[{"start":67,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":199,"pickleLine":188,"tags":["@program","@EditProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":200,"gherkinStepLine":189,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":201,"gherkinStepLine":190,"keywordType":"Action","textWithKeyword":"When Admin searches with newly Updated Program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":42,"value":"\"Valid_ProgramUpdation\"","children":[{"start":43,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":202,"gherkinStepLine":191,"keywordType":"Outcome","textWithKeyword":"Then Admin verifies that the details are correctly updated","stepMatchArguments":[]}]},
  {"pwTestLine":205,"pickleLine":194,"tags":["@program","@Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":206,"gherkinStepLine":195,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":207,"gherkinStepLine":196,"keywordType":"Action","textWithKeyword":"When Admin enters the program name \"Valid_ProgramUpdation\" in search box","stepMatchArguments":[{"group":{"start":30,"value":"\"Valid_ProgramUpdation\"","children":[{"start":31,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":208,"gherkinStepLine":197,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program name, description, and status for searched program name","stepMatchArguments":[]}]},
  {"pwTestLine":211,"pickleLine":200,"tags":["@program","@Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":212,"gherkinStepLine":201,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":213,"gherkinStepLine":202,"keywordType":"Action","textWithKeyword":"When Admin enters the program description \"Valid_ProgramUpdation\" in search box","stepMatchArguments":[{"group":{"start":37,"value":"\"Valid_ProgramUpdation\"","children":[{"start":38,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":214,"gherkinStepLine":203,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program name, description, and status for searched program description","stepMatchArguments":[]}]},
  {"pwTestLine":217,"pickleLine":206,"tags":["@program","@Search"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":218,"gherkinStepLine":207,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":219,"gherkinStepLine":208,"keywordType":"Action","textWithKeyword":"When Admin enters the program \"Numeric_Programname\" in search box that does not exist","stepMatchArguments":[{"group":{"start":25,"value":"\"Numeric_Programname\"","children":[{"start":26,"value":"Numeric_Programname","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":220,"gherkinStepLine":209,"keywordType":"Outcome","textWithKeyword":"Then There should be zero results","stepMatchArguments":[]}]},
  {"pwTestLine":223,"pickleLine":212,"tags":["@program","@Searchone"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":224,"gherkinStepLine":213,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":225,"gherkinStepLine":214,"keywordType":"Action","textWithKeyword":"When Admin enters the partial name of program \"Valid_ProgramUpdation\" in search box","stepMatchArguments":[{"group":{"start":41,"value":"\"Valid_ProgramUpdation\"","children":[{"start":42,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":226,"gherkinStepLine":215,"keywordType":"Outcome","textWithKeyword":"Then Admin should be able to see Program name, description, and status for searched program name","stepMatchArguments":[]}]},
  {"pwTestLine":229,"pickleLine":220,"tags":["@program","@DeleteProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":230,"gherkinStepLine":221,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":231,"gherkinStepLine":222,"keywordType":"Action","textWithKeyword":"When Admin clicks on delete icon for a program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":42,"value":"\"Valid_ProgramUpdation\"","children":[{"start":43,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":232,"gherkinStepLine":223,"keywordType":"Outcome","textWithKeyword":"Then Admin will get confirm deletion dialog box","stepMatchArguments":[]}]},
  {"pwTestLine":235,"pickleLine":226,"tags":["@program","@DeleteProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":236,"gherkinStepLine":227,"keywordType":"Context","textWithKeyword":"Given Admin is on Confirm deletion form for a program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":48,"value":"\"Valid_ProgramUpdation\"","children":[{"start":49,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":237,"gherkinStepLine":228,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"No\" button","stepMatchArguments":[]},{"pwStepLine":238,"gherkinStepLine":229,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Confirmation form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":241,"pickleLine":232,"tags":["@program","@DeleteProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":242,"gherkinStepLine":233,"keywordType":"Context","textWithKeyword":"Given Admin is on Confirm deletion form for a program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":48,"value":"\"Valid_ProgramUpdation\"","children":[{"start":49,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":243,"gherkinStepLine":234,"keywordType":"Action","textWithKeyword":"When Admin Click on \"X\" button","stepMatchArguments":[]},{"pwStepLine":244,"gherkinStepLine":235,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Confirmation form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":247,"pickleLine":238,"tags":["@program","@DeleteProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":248,"gherkinStepLine":239,"keywordType":"Context","textWithKeyword":"Given Admin is on Confirm deletion form for a program \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":48,"value":"\"Valid_ProgramUpdation\"","children":[{"start":49,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":249,"gherkinStepLine":240,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Yes\" button","stepMatchArguments":[]},{"pwStepLine":250,"gherkinStepLine":241,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message 'Program Deleted'","stepMatchArguments":[{"group":{"start":19,"value":"'Program Deleted'","children":[{"children":[{}]},{"start":20,"value":"Program Deleted","children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":253,"pickleLine":244,"tags":["@program","@DeleteProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":254,"gherkinStepLine":245,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":255,"gherkinStepLine":246,"keywordType":"Action","textWithKeyword":"When Admin Searches for Deleted Program name \"Valid_ProgramUpdation\"","stepMatchArguments":[{"group":{"start":40,"value":"\"Valid_ProgramUpdation\"","children":[{"start":41,"value":"Valid_ProgramUpdation","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":256,"gherkinStepLine":247,"keywordType":"Outcome","textWithKeyword":"Then There should be zero results","stepMatchArguments":[]}]},
  {"pwTestLine":259,"pickleLine":250,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":260,"gherkinStepLine":251,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":261,"gherkinStepLine":252,"keywordType":"Action","textWithKeyword":"When Admin selects program by clicking on the checkbox","stepMatchArguments":[]},{"pwStepLine":262,"gherkinStepLine":253,"keywordType":"Outcome","textWithKeyword":"Then Mulitple delete box under manage program must be enabled","stepMatchArguments":[]}]},
  {"pwTestLine":265,"pickleLine":256,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":266,"gherkinStepLine":257,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":267,"gherkinStepLine":258,"keywordType":"Action","textWithKeyword":"When Admin clicks on the delete button on the left top of the program page","stepMatchArguments":[]},{"pwStepLine":268,"gherkinStepLine":259,"keywordType":"Outcome","textWithKeyword":"Then Admin lands on Confirmation form","stepMatchArguments":[]}]},
  {"pwTestLine":271,"pickleLine":262,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":272,"gherkinStepLine":263,"keywordType":"Context","textWithKeyword":"Given Admin is on Multiple delete Confirmation form \"MultipleDeleteProgram1\"","stepMatchArguments":[{"group":{"start":46,"value":"\"MultipleDeleteProgram1\"","children":[{"start":47,"value":"MultipleDeleteProgram1","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":273,"gherkinStepLine":264,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"No\" button","stepMatchArguments":[]},{"pwStepLine":274,"gherkinStepLine":265,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Programs are still selected and not deleted","stepMatchArguments":[]}]},
  {"pwTestLine":277,"pickleLine":268,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":278,"gherkinStepLine":269,"keywordType":"Context","textWithKeyword":"Given Admin is on Multiple delete Confirmation form \"MultipleDeleteProgram2\"","stepMatchArguments":[{"group":{"start":46,"value":"\"MultipleDeleteProgram2\"","children":[{"start":47,"value":"MultipleDeleteProgram2","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":279,"gherkinStepLine":270,"keywordType":"Action","textWithKeyword":"When Admin Click on \"X\" button","stepMatchArguments":[]},{"pwStepLine":280,"gherkinStepLine":271,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Confirmation form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":283,"pickleLine":274,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":284,"gherkinStepLine":275,"keywordType":"Context","textWithKeyword":"Given Admin is on Multiple delete Confirmation form \"MultipleDeleteProgram3\"","stepMatchArguments":[{"group":{"start":46,"value":"\"MultipleDeleteProgram3\"","children":[{"start":47,"value":"MultipleDeleteProgram3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":285,"gherkinStepLine":276,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Yes\" button","stepMatchArguments":[]},{"pwStepLine":286,"gherkinStepLine":277,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message \"Programs deleted\"","stepMatchArguments":[{"group":{"start":19,"value":"\"Programs deleted\"","children":[{"start":20,"value":"Programs deleted","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":289,"pickleLine":280,"tags":["@program","@MultipleDeleteProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":290,"gherkinStepLine":281,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":291,"gherkinStepLine":282,"keywordType":"Action","textWithKeyword":"When Admin searches for all deleted program names \"MultipleDeleteProgram3\"","stepMatchArguments":[{"group":{"start":45,"value":"\"MultipleDeleteProgram3\"","children":[{"start":46,"value":"MultipleDeleteProgram3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":292,"gherkinStepLine":283,"keywordType":"Outcome","textWithKeyword":"Then There should be no programs after delete \"MultipleDeleteProgram3\"","stepMatchArguments":[{"group":{"start":41,"value":"\"MultipleDeleteProgram3\"","children":[{"start":42,"value":"MultipleDeleteProgram3","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":295,"pickleLine":289,"tags":["@program","@SortingProgram"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":296,"gherkinStepLine":290,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":297,"gherkinStepLine":291,"keywordType":"Action","textWithKeyword":"When Admin clicks on Arrow next to programName","stepMatchArguments":[]},{"pwStepLine":298,"gherkinStepLine":292,"keywordType":"Outcome","textWithKeyword":"Then Admin should  See the Program Name is sorted in Ascending order","stepMatchArguments":[]}]},
]; // bdd-data-end