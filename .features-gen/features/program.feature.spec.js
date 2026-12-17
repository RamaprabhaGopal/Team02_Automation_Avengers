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
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\program.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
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
]; // bdd-data-end