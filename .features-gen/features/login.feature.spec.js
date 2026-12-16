// Generated from: features/login.feature
import { test } from "../../fixtures.js";

test.describe('Login', () => {

  test('Admin logs in with valid credentials', { tag: ['@login'] }, async ({ Given, When, Then, loginPage }) => { 
    await Given('Admin is on login Page', null, { loginPage }); 
    await When('Admin clicks login in button after entering a valid credential', null, { loginPage }); 
    await Then('Admin should land on home page', null, { loginPage }); 
  });

  test.describe('Login fails with invalid data', () => {

    test('Example #1', { tag: ['@login'] }, async ({ Given, When, Then, loginPage }) => { 
      await Given('Admin is on login Page', null, { loginPage }); 
      await When('Admin logs in using the "invalid_credentials" data from Excel', null, { loginPage }); 
      await Then('Admin should see the error message from Excel', null, { loginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering a valid credential","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on home page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":16,"tags":["@login"],"steps":[{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When Admin logs in using the \"invalid_credentials\" data from Excel","stepMatchArguments":[{"group":{"start":24,"value":"\"invalid_credentials\"","children":[{"start":25,"value":"invalid_credentials","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the error message from Excel","stepMatchArguments":[]}]},
]; // bdd-data-end