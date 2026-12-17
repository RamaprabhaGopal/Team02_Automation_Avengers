// Generated from: features/batch.feature
import { test } from "../../fixtures.js";

test.describe('Batch Page Navigation', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test('Admin navigates to Manage Batch page', { tag: ['@batch'] }, async ({ Given, When, Then, batchPage, page }) => { 
    await Given('Admin is on home page after Login', null, { page }); 
    await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
    await Then('Admin should be in the Manage Batch Page', null, { batchPage }); 
  });

  test('Verify Add New Batch submenu is displayed', { tag: ['@batch', '@Batch_Submenu'] }, async ({ Given, When, Then, batchPage, page }) => { 
    await Given('Admin is on home page after Login', null, { page }); 
    await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
    await Then('Admin should see submenu "Add New Batch"', null, { batchPage }); 
  });

  test.describe('Batch page heading is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Heading'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Manage Batch" on the Batch page', null, { batchPage }); 
    });

  });

  test.describe('Presence of disabled Delete Icon', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Disabled_Delete'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Delete" under the header in disabled state', null, { batchPage }); 
    });

  });

  test.describe('Pagination controls are displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Pagination'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Pagination" under the data table', null, { batchPage }); 
    });

  });

  test.describe('Edit icon in each row', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Edit_Icon'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Edit" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Delete icon is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Delete_Icon'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Delete" icon in each row', null, { batchPage }); 
    });

  });

  test.describe('Checkbox is displayed', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Row_Checkbox'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Checkbox" in each row', null, { batchPage }); 
    });

  });

  test.describe('Verify Batch datatable headers', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Name" in the datatable', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Description" in the datatable', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Status" in the datatable', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "No Of Classes" in the datatable', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Program Name" in the datatable', null, { batchPage }); 
    });

    test('Example #6', { tag: ['@batch', '@Batch_Table_Headers'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Edit / Delete" in the datatable', null, { batchPage }); 
    });

  });

  test.describe('Verify checkbox in datatable header', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Header_Checkbox'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Checkbox" in the datatable header row', null, { batchPage }); 
    });

  });

  test.describe('Sort icon presence', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Name"', null, { batchPage }); 
    });

    test('Example #2', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Description"', null, { batchPage }); 
    });

    test('Example #3', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Batch Status"', null, { batchPage }); 
    });

    test('Example #4', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "No Of Classes"', null, { batchPage }); 
    });

    test('Example #5', { tag: ['@batch', '@Batch_Sort_Icons'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the sort icon next to "Program Name"', null, { batchPage }); 
    });

  });

  test.describe('Verify Add New Batch dialog', () => {

    test('Example #1', { tag: ['@batch', '@Batch_Add_Dialog'] }, async ({ Given, When, Then, batchPage, page }) => { 
      await Given('Admin is on home page after Login', null, { page }); 
      await When('Admin clicks "Batch" on the navigation bar', null, { batchPage }); 
      await Then('Admin should see the "Batch Details" after clicking Add New Batch', null, { batchPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/batch.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":["@batch"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Admin should be in the Manage Batch Page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":15,"tags":["@batch","@Batch_Submenu"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then Admin should see submenu \"Add New Batch\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Add New Batch\"","children":[{"start":26,"value":"Add New Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":24,"pickleLine":32,"tags":["@batch","@Batch_Heading"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Manage Batch\" on the Batch page","stepMatchArguments":[{"group":{"start":21,"value":"\"Manage Batch\"","children":[{"start":22,"value":"Manage Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":34,"pickleLine":43,"tags":["@batch","@Batch_Disabled_Delete"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":37,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":38,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":39,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" under the header in disabled state","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":44,"pickleLine":54,"tags":["@batch","@Batch_Pagination"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":48,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":49,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":47,"gherkinStepLine":50,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Pagination\" under the data table","stepMatchArguments":[{"group":{"start":21,"value":"\"Pagination\"","children":[{"start":22,"value":"Pagination","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":54,"pickleLine":65,"tags":["@batch","@Batch_Edit_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":59,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":56,"gherkinStepLine":60,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":57,"gherkinStepLine":61,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit\"","children":[{"start":22,"value":"Edit","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":64,"pickleLine":76,"tags":["@batch","@Batch_Delete_Icon"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":70,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":71,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":67,"gherkinStepLine":72,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Delete\" icon in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Delete\"","children":[{"start":22,"value":"Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":74,"pickleLine":87,"tags":["@batch","@Batch_Row_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":81,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":77,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in each row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":84,"pickleLine":98,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":85,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":86,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":87,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Name\"","children":[{"start":22,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":90,"pickleLine":99,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":91,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":92,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":93,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Description\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Description\"","children":[{"start":22,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":96,"pickleLine":100,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":97,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":98,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":99,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Status\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Status\"","children":[{"start":22,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":102,"pickleLine":101,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":103,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":104,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":105,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"No Of Classes\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"No Of Classes\"","children":[{"start":22,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":108,"pickleLine":102,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":109,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":110,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":111,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Program Name\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Program Name\"","children":[{"start":22,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":114,"pickleLine":103,"tags":["@batch","@Batch_Table_Headers"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":115,"gherkinStepLine":92,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":116,"gherkinStepLine":93,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":117,"gherkinStepLine":94,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Edit / Delete\" in the datatable","stepMatchArguments":[{"group":{"start":21,"value":"\"Edit / Delete\"","children":[{"start":22,"value":"Edit / Delete","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":124,"pickleLine":114,"tags":["@batch","@Batch_Header_Checkbox"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":125,"gherkinStepLine":108,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":126,"gherkinStepLine":109,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":127,"gherkinStepLine":110,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Checkbox\" in the datatable header row","stepMatchArguments":[{"group":{"start":21,"value":"\"Checkbox\"","children":[{"start":22,"value":"Checkbox","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":134,"pickleLine":125,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":135,"gherkinStepLine":119,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":136,"gherkinStepLine":120,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":137,"gherkinStepLine":121,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Name\"","children":[{"start":40,"value":"Batch Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":140,"pickleLine":126,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":141,"gherkinStepLine":119,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":142,"gherkinStepLine":120,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":143,"gherkinStepLine":121,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Description\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Description\"","children":[{"start":40,"value":"Batch Description","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":146,"pickleLine":127,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":147,"gherkinStepLine":119,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":148,"gherkinStepLine":120,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":149,"gherkinStepLine":121,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Batch Status\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Batch Status\"","children":[{"start":40,"value":"Batch Status","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":152,"pickleLine":128,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":153,"gherkinStepLine":119,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":154,"gherkinStepLine":120,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":155,"gherkinStepLine":121,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"No Of Classes\"","stepMatchArguments":[{"group":{"start":39,"value":"\"No Of Classes\"","children":[{"start":40,"value":"No Of Classes","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":158,"pickleLine":129,"tags":["@batch","@Batch_Sort_Icons"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":159,"gherkinStepLine":119,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":160,"gherkinStepLine":120,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":161,"gherkinStepLine":121,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the sort icon next to \"Program Name\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Program Name\"","children":[{"start":40,"value":"Program Name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":168,"pickleLine":140,"tags":["@batch","@Batch_Add_Dialog"],"steps":[{"pwStepLine":7,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":169,"gherkinStepLine":134,"keywordType":"Context","textWithKeyword":"Given Admin is on home page after Login","stepMatchArguments":[]},{"pwStepLine":170,"gherkinStepLine":135,"keywordType":"Action","textWithKeyword":"When Admin clicks \"Batch\" on the navigation bar","stepMatchArguments":[{"group":{"start":13,"value":"\"Batch\"","children":[{"start":14,"value":"Batch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":171,"gherkinStepLine":136,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the \"Batch Details\" after clicking Add New Batch","stepMatchArguments":[{"group":{"start":21,"value":"\"Batch Details\"","children":[{"start":22,"value":"Batch Details","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end