// Generated from: features\batch.feature
import { test } from "../../fixtures.js";

test.describe('Batch Page Navigation', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test.describe('Create Batch using Excel data', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Excel'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin loads batch test data for "valid" from Excel', null, { page }); 
      await When('Admin creates a new Batch using Excel data', null, { batchPage, page }); 
      await Then('Admin should see the newly created Batch', null, { batchPage, page }); 
    });

  });

  test('Admin navigates to Manage Batch page', { tag: ['@batch'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
    await Then('Admin should be in the Manage Batch Page', null, { batchPage }); 
  });

  test('Verify Add New Batch submenu is displayed', { tag: ['@batch', '@Batch_Submenu'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
    await Given('Admin is on home page after Login', null, { homePage }); 
    await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
    await Then('Admin should see submenu "Add New Batch"', null, { batchPage }); 
  });

  test.describe('Batch page heading is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Heading'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Manage Batch" on the Batch page', null, { batchPage }); 
    });

  });

  test.describe('Presence of disabled Delete Icon', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Disabled_Delete'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Delete" under the header in disabled state', null, { batchPage }); 
    });

  });

  test.describe('Pagination controls are displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Pagination'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Pagination" under the data table', null, { batchPage }); 
    });

  });

  test.describe('Edit icon in each row', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Edit_Icon'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Edit" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Delete icon is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Delete_Icon'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Delete" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Checkbox is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Row_Checkbox'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Checkbox" in each row', null, { batchPage }); 
    });

  });

  test.describe('Verify Batch datatable headers', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Name" in the datatable', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Description" in the datatable', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Status" in the datatable', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "No Of Classes" in the datatable', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Program Name" in the datatable', null, { batchPage }); 
    });

    test('Example #6', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Edit / Delete" in the datatable', null, { batchPage }); 
    });

  });

  test.describe('Verify checkbox in datatable header', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Header_Checkbox'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Checkbox" in the datatable header row', null, { batchPage }); 
    });

  });

  test.describe('Sort icon presence', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Name"', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Description"', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Status"', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "No Of Classes"', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Program Name"', null, { batchPage }); 
    });

  });

  test.describe('Verify Add New Batch dialog', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Add_Dialog'] }, async ({ Given, When, Then, batchPage, homePage }) => { 
      await Given('Admin is on home page after Login', null, { homePage }); 
      await When('Admin clicks Batch on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Details" after clicking Add New Batch', null, { batchPage }); 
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
  {"pwTestLine":12,"pickleLine":15,"tags":["@batch","@Batch_Excel"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given Admin loads batch test data for \"valid\" from Excel","stepMatchArguments":[{"group":{"start":32,"value":"\"valid\"","children":[{"start":33,"value":"valid","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When Admin creates a new Batch using Excel data","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the newly created Batch","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":18,"tags":["@batch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":19,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"Then Admin should be in the Manage Batch Page","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":25,"tags":["@batch","@Batch_Submenu"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then Admin should see submenu \"Add New Batch\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Add New Batch\"","children":[{"start":26,"value":"Add New Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":34,"pickleLine":42,"tags":["@batch","@Batch_Heading"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":36,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Manage Batch\" on the Batch page","stepMatchArguments":[{"group":{"start":21,"value":"\"Manage Batch\"","children":[{"start":22,"value":"Manage Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":44,"pickleLine":53,"tags":["@batch","@Batch_Disabled_Delete"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":47,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":48,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":49,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" under the header in disabled state","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":54,"pickleLine":64,"tags":["@batch","@Batch_Pagination"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":58,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":59,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":57,"gherkinStepLine":60,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Pagination\" under the data table","stepMatchArguments":[{"group":{"start":21,"value":"\"Pagination\"","children":[{"start":22,"value":"Pagination","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":64,"pickleLine":75,"tags":["@batch","@Batch_Edit_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":69,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":67,"gherkinStepLine":71,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit\"","children":[{"start":22,"value":"Edit","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":74,"pickleLine":86,"tags":["@batch","@Batch_Delete_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":80,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":82,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":84,"pickleLine":97,"tags":["@batch","@Batch_Row_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":91,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":86,"gherkinStepLine":92,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":87,"gherkinStepLine":93,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":94,"pickleLine":108,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":95,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Name\"","children":[{"start":22,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":100,"pickleLine":109,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":101,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Description\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Description\"","children":[{"start":22,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":106,"pickleLine":110,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Status\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Status\"","children":[{"start":22,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":112,"pickleLine":111,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"No Of Classes\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"No Of Classes\"","children":[{"start":22,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":118,"pickleLine":112,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":120,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":121,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Program Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Program Name\"","children":[{"start":22,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":124,"pickleLine":113,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":102,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":103,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":127,"gherkinStepLine":104,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit / Delete\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit / Delete\"","children":[{"start":22,"value":"Edit / Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":134,"pickleLine":124,"tags":["@batch","@Batch_Header_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":135,"gherkinStepLine":118,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":136,"gherkinStepLine":119,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":137,"gherkinStepLine":120,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in the datatable header row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":144,"pickleLine":135,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":145,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":146,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Name\"","children":[{"start":40,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":150,"pickleLine":136,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":151,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":152,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":153,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Description\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Description\"","children":[{"start":40,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":156,"pickleLine":137,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":157,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":158,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Status\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Status\"","children":[{"start":40,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":162,"pickleLine":138,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":163,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":164,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":165,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"No Of Classes\"","stepMatchArguments":[{"group":{"start":39,"value":"\"No Of Classes\"","children":[{"start":40,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":168,"pickleLine":139,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":169,"gherkinStepLine":129,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":170,"gherkinStepLine":130,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":171,"gherkinStepLine":131,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Program Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Program Name\"","children":[{"start":40,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":178,"pickleLine":150,"tags":["@batch","@Batch_Add_Dialog"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":179,"gherkinStepLine":144,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":180,"gherkinStepLine":145,"keywordType":"Action","textWithKeyword":"When Admin clicks Batch on the navigation bar","stepMatchArguments":[]},{"pwStepLine":181,"gherkinStepLine":146,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Details\" after clicking Add New Batch","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Details\"","children":[{"start":22,"value":"Batch Details","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end