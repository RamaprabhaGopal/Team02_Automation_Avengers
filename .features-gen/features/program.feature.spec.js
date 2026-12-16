// Generated from: features/program.feature
import { test } from "../../fixtures.js";

test.describe('Program', () => {

  test.beforeEach('Background', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('Admin is logged in to LMS Portal', null, { loginPage }); 
  });
  
  test('Admin creates a program with valid mandatory fields', { tag: ['@program'] }, async ({ Given, When, Then, programPage }) => { 
    await Given('Admin is on Program details dialog box', null, { programPage }); 
    await When('Admin enter valid details for mandatory fields and Click on save button', null, { programPage }); 
    await Then('Admin gets message "Successful"', null, { programPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/program.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":["@program"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is logged in to LMS Portal","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given Admin is on Program details dialog box","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When Admin enter valid details for mandatory fields and Click on save button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then Admin gets message \"Successful\"","stepMatchArguments":[{"group":{"start":19,"value":"\"Successful\"","children":[{"start":20,"value":"Successful","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end