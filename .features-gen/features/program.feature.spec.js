// Generated from: features\program.feature
import { test } from "../../fixtures.js";

test.describe('Program', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test('Program page navigation', { tag: ['@program', '@Navigation'] }, async ({ Given, When, Then, homePage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should be navigated to Program page', null, { homePage }); 
  });

  test('Program-Sub menu displayed', { tag: ['@program', '@MenuBar'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see sub menu in menu bar as "Add New Program"', null, { programPage }); 
  });

  test('Manage program heading presence', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the heading "Manage Program"', null, { programPage }); 
  });

  test('Manage program heading alignment', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see manage program heading aligned on the left side', null, { programPage }); 
  });

  test('Multiple Delete button state', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see a Delete button in left top is disabled', null, { programPage }); 
  });

  test('Search box is displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see Search bar', null, { programPage }); 
  });

  test('Search placeholder presence', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see search... placeholder text', null, { programPage }); 
  });

  test('Column header name of data table', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete', null, { programPage }); 
  });

  test('Checkbox default state - header', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see checkbox default state as unchecked beside Program Name column header', null, { programPage }); 
  });

  test('Checkbox default state - datatable each rows', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see check box default state as unchecked on the left side in all rows against program name', null, { programPage }); 
  });

  test('Sort icon presence', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete', null, { programPage }); 
  });

  test('Edit and delete icon presence', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the Edit and Delete buttons on each row of the data table', null, { programPage }); 
  });

  test('Pagination controls are displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table', null, { programPage }); 
  });

  test('Footer message is displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, homePage, programPage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks "Program" on the navigation bar', null, { homePage }); 
    await Then('Admin should see the footer as "In total there are z programs"', null, { programPage }); 
<<<<<<< HEAD
=======
  });

  test('Add New Program dialog is displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Program Details dialog', null, { programPage }); 
  });

  test('Mandatory fields indicator', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see red asterisk mark beside mandatory field "Name" and "status"', null, { programPage }); 
  });

  test('Name field is displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see the Name text box', null, { programPage }); 
  });

  test('Description field is displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see the Description text box', null, { programPage }); 
  });

  test('Status radio buttons are displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Active and Inactive radio buttons', null, { programPage }); 
  });

  test('Save and cancel buttons are displayed', { tag: ['@program', '@UIValidation'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin clicks on "Add New Program" under the "Program" menu bar', null, { programPage }); 
    await Then('Admin should see Save and Cancel button', null, { programPage }); 
  });

  test('Empty form submission', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin clicks Save button without entering mandatory', null, { programPage }); 
    await Then('Admin gets message field is required', null, { programPage }); 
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
    await When('Admin enter valid details for mandatory fields and Click on save button', null, { programPage }); 
    await Then('Admin gets message \'Program Created Successfully\'', null, { programPage }); 
  });

  test('Add new program with numeric program name', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin enters a numeric value as the Program Name', null, { programPage }); 
    await Then('Admin should see error message \'Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed\'', null, { programPage }); 
  });

  test('Verify added Program is created', { tag: ['@program', '@AddProgramFunctional'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program page', null, { programPage }); 
    await When('Admin searches with newly created "Python"', null, { programPage }); 
    await Then('Admin should see the Records of the newly created Program details "Python"', null, { programPage }); 
>>>>>>> rama
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\program.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
<<<<<<< HEAD
  {"pwTestLine":10,"pickleLine":9,"tags":["@program","@Navigation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Admin should be navigated to Program page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":15,"tags":["@program","@MenuBar"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then Admin should see sub menu in menu bar as \"Add New Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":21,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the heading \"Manage Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":27,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then Admin should see manage program heading aligned on the left side","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":33,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":34,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":35,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":36,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a Delete button in left top is disabled","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":39,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":40,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Search bar","stepMatchArguments":[]}]},
  {"pwTestLine":46,"pickleLine":45,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":46,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":47,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":48,"keywordType":"Outcome","textWithKeyword":"Then Admin should see search... placeholder text","stepMatchArguments":[]}]},
  {"pwTestLine":52,"pickleLine":51,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":52,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":53,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":54,"keywordType":"Outcome","textWithKeyword":"Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete","stepMatchArguments":[]}]},
  {"pwTestLine":58,"pickleLine":57,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":58,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"Then Admin should see checkbox default state as unchecked beside Program Name column header","stepMatchArguments":[]}]},
  {"pwTestLine":64,"pickleLine":63,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":64,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":65,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":66,"keywordType":"Outcome","textWithKeyword":"Then Admin should see check box default state as unchecked on the left side in all rows against program name","stepMatchArguments":[]}]},
  {"pwTestLine":70,"pickleLine":69,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":70,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":71,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort arrow icon beside to each column header except Edit and Delete","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":75,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":76,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":78,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Edit and Delete buttons on each row of the data table","stepMatchArguments":[]}]},
  {"pwTestLine":82,"pickleLine":81,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":82,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":84,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the text as \"Showing x to y of z entries\" along with Pagination controls below the table","stepMatchArguments":[]}]},
  {"pwTestLine":88,"pickleLine":87,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":88,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":89,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":90,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the footer as \"In total there are z programs\"","stepMatchArguments":[]}]},
=======
  {"pwTestLine":10,"pickleLine":8,"tags":["@program","@Navigation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Admin should be navigated to Program page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":14,"tags":["@program","@MenuBar"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then Admin should see sub menu in menu bar as \"Add New Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":20,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":21,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the heading \"Manage Program\"","stepMatchArguments":[]}]},
  {"pwTestLine":28,"pickleLine":26,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Then Admin should see manage program heading aligned on the left side","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":32,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":33,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then Admin should see a Delete button in left top is disabled","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":38,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":39,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Search bar","stepMatchArguments":[]}]},
  {"pwTestLine":46,"pickleLine":44,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":45,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then Admin should see search... placeholder text","stepMatchArguments":[]}]},
  {"pwTestLine":52,"pickleLine":50,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete","stepMatchArguments":[]}]},
  {"pwTestLine":58,"pickleLine":56,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":57,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then Admin should see checkbox default state as unchecked beside Program Name column header","stepMatchArguments":[]}]},
  {"pwTestLine":64,"pickleLine":62,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":63,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"Then Admin should see check box default state as unchecked on the left side in all rows against program name","stepMatchArguments":[]}]},
  {"pwTestLine":70,"pickleLine":68,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":69,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":71,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort arrow icon beside to each column header except Edit and Delete","stepMatchArguments":[]}]},
  {"pwTestLine":76,"pickleLine":74,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":75,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":76,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":79,"gherkinStepLine":77,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Edit and Delete buttons on each row of the data table","stepMatchArguments":[]}]},
  {"pwTestLine":82,"pickleLine":80,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":81,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the text as \"Showing x to y of z entries\" along with Pagination controls below the table","stepMatchArguments":[]}]},
  {"pwTestLine":88,"pickleLine":86,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":87,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":88,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Program\" on the navigation bar","stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the footer as \"In total there are z programs\"","stepMatchArguments":[]}]},
  {"pwTestLine":94,"pickleLine":92,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":95,"gherkinStepLine":93,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":94,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":95,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program Details dialog","stepMatchArguments":[]}]},
  {"pwTestLine":100,"pickleLine":98,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":101,"gherkinStepLine":99,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":100,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":101,"keywordType":"Outcome","textWithKeyword":"Then Admin should see red asterisk mark beside mandatory field \"Name\" and \"status\"","stepMatchArguments":[]}]},
  {"pwTestLine":106,"pickleLine":104,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":105,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":106,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":107,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Name text box","stepMatchArguments":[]}]},
  {"pwTestLine":112,"pickleLine":110,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":111,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":112,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":113,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Description text box","stepMatchArguments":[]}]},
  {"pwTestLine":118,"pickleLine":116,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":117,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":120,"gherkinStepLine":118,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":119,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Active and Inactive radio buttons","stepMatchArguments":[]}]},
  {"pwTestLine":124,"pickleLine":122,"tags":["@program","@UIValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":123,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":124,"keywordType":"Action","textWithKeyword":"When Admin clicks on \"Add New Program\" under the \"Program\" menu bar","stepMatchArguments":[]},{"pwStepLine":127,"gherkinStepLine":125,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Save and Cancel button","stepMatchArguments":[]}]},
  {"pwTestLine":130,"pickleLine":128,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":131,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":132,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Save button without entering mandatory","stepMatchArguments":[]},{"pwStepLine":133,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message field is required","stepMatchArguments":[]}]},
  {"pwTestLine":136,"pickleLine":134,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":137,"gherkinStepLine":135,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":138,"gherkinStepLine":136,"keywordType":"Action","textWithKeyword":"When Admin clicks Cancel button","stepMatchArguments":[]},{"pwStepLine":139,"gherkinStepLine":137,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Program Details form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":142,"pickleLine":140,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":143,"gherkinStepLine":141,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":144,"gherkinStepLine":142,"keywordType":"Action","textWithKeyword":"When Admin clicks X button","stepMatchArguments":[]},{"pwStepLine":145,"gherkinStepLine":143,"keywordType":"Outcome","textWithKeyword":"Then Admin can see Program Details form disappears","stepMatchArguments":[]}]},
  {"pwTestLine":148,"pickleLine":146,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":149,"gherkinStepLine":147,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":150,"gherkinStepLine":148,"keywordType":"Action","textWithKeyword":"When Admin enter valid details for mandatory fields and Click on save button","stepMatchArguments":[]},{"pwStepLine":151,"gherkinStepLine":149,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message 'Program Created Successfully'","stepMatchArguments":[{"group":{"start":19,"value":"'Program Created Successfully'","children":[{"children":[{}]},{"start":20,"value":"Program Created Successfully","children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":154,"pickleLine":152,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":155,"gherkinStepLine":153,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":156,"gherkinStepLine":154,"keywordType":"Action","textWithKeyword":"When Admin enters a numeric value as the Program Name","stepMatchArguments":[]},{"pwStepLine":157,"gherkinStepLine":155,"keywordType":"Outcome","textWithKeyword":"Then Admin should see error message 'Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed'","stepMatchArguments":[{"group":{"start":31,"value":"'Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed'","children":[{"children":[{}]},{"start":32,"value":"Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed","children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":160,"pickleLine":158,"tags":["@program","@AddProgramFunctional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":161,"gherkinStepLine":159,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":162,"gherkinStepLine":160,"keywordType":"Action","textWithKeyword":"When Admin searches with newly created \"Python\"","stepMatchArguments":[{"group":{"start":34,"value":"\"Python\"","children":[{"start":35,"value":"Python","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":163,"gherkinStepLine":161,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the Records of the newly created Program details \"Python\"","stepMatchArguments":[{"group":{"start":66,"value":"\"Python\"","children":[{"start":67,"value":"Python","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
>>>>>>> rama
]; // bdd-data-end