// Generated from: features\login.feature
import { test } from "../../fixtures.js";

test.describe('Login', () => {

  test('Admin logs in with valid credentials', { tag: ['@login', '@FunctionalValidation'] }, async ({ Given, When, Then, loginPage }) => { 
    await Given('Admin is on login Page', null, { loginPage }); 
    await When('Admin clicks login in button after entering a valid credential', null, { loginPage }); 
    await Then('Admin should land on home page', null, { loginPage }); 
  });

  test.describe('Login fails with invalid data', () => {

    test('Example #1', { tag: ['@login', '@FunctionalValidation'] }, async ({ Given, When, Then, loginPage }) => { 
      await Given('Admin is on login Page', null, { loginPage }); 
      await When('Admin logs in using the "invalid_credentials" data from Excel', null, { loginPage }); 
      await Then('Admin should see the error message from Excel', null, { loginPage }); 
    });

    test('Example #2', { tag: ['@login', '@FunctionalValidation'] }, async ({ Given, When, Then, loginPage }) => { 
      await Given('Admin is on login Page', null, { loginPage }); 
      await When('Admin logs in using the "empty_username" data from Excel', null, { loginPage }); 
      await Then('Admin should see the error message from Excel', null, { loginPage }); 
    });

    test('Example #3', { tag: ['@login', '@FunctionalValidation'] }, async ({ Given, When, Then, loginPage }) => { 
      await Given('Admin is on login Page', null, { loginPage }); 
      await When('Admin logs in using the "empty_password" data from Excel', null, { loginPage }); 
      await Then('Admin should see the error message from Excel', null, { loginPage }); 
    });

  });

  test('Login page is displayed successfully', { tag: ['@login', '@UIValidation'] }, async ({ Given, Then, loginPage }) => { 
    await Given('Admin is on login Page', null, { loginPage }); 
    await Then('Admin should land on the login page', null, { loginPage }); 
  });

  test('Access app with invalid URL', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the invalid LMS app URL', null, { page }); 
    await Then('Admin should receive application error'); 
  });

  test('Broken link verification', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see the link is not broken'); 
  });

  test('Application title is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see the page title "LMS"', null, { page }); 
  });

  test('Application Logo is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see the application logo', null, { loginPage }); 
  });

  test('Company name is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see company name below the app name', null, { loginPage }); 
  });

  test('Login instruction message is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see "Please login to LMS application"', null, { page }); 
  });

  test('Input field is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see two text field', null, { loginPage }); 
  });

  test('Role Dropdown is displayed', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see one dropdown', null, { loginPage }); 
  });

  test('Text presence on the first field', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see "User" in the first text field', null, { loginPage }); 
  });

  test('Text presence on the second field', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see "Password" in the second text field', null, { loginPage }); 
  });

  test('Asterisk is displayed for user field', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see asterisk mark(*) symbol next to text for user field', null, { loginPage }); 
  });

  test('Asterisk is displayed for password field', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see asterisk mark symbol next to password text', null, { loginPage }); 
  });

  test('Placeholder presence in dropdown', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see "select the role" placeholder in dropdown', null, { loginPage }); 
  });

  test('Dropdown options to select role', { tag: ['@login', '@UIValidation'] }, async ({ Given, When, Then, loginPage, page }) => { 
    await Given('Admin is on the browser', null, { page }); 
    await When('Admin enters the valid LMS app URL', null, { page }); 
    await Then('Admin should see "Admin", "Staff", "Student" options in dropdown', null, { loginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@login","@FunctionalValidation"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering a valid credential","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on home page","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":16,"tags":["@login","@FunctionalValidation"],"steps":[{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When Admin logs in using the \"invalid_credentials\" data from Excel","stepMatchArguments":[{"group":{"start":24,"value":"\"invalid_credentials\"","children":[{"start":25,"value":"invalid_credentials","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the error message from Excel","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":17,"tags":["@login","@FunctionalValidation"],"steps":[{"pwStepLine":21,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When Admin logs in using the \"empty_username\" data from Excel","stepMatchArguments":[{"group":{"start":24,"value":"\"empty_username\"","children":[{"start":25,"value":"empty_username","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the error message from Excel","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":18,"tags":["@login","@FunctionalValidation"],"steps":[{"pwStepLine":27,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When Admin logs in using the \"empty_password\" data from Excel","stepMatchArguments":[{"group":{"start":24,"value":"\"empty_password\"","children":[{"start":25,"value":"empty_password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the error message from Excel","stepMatchArguments":[]}]},
  {"pwTestLine":34,"pickleLine":20,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":35,"gherkinStepLine":21,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on the login page","stepMatchArguments":[]}]},
  {"pwTestLine":39,"pickleLine":24,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":40,"gherkinStepLine":25,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When Admin enters the invalid LMS app URL","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then Admin should receive application error","stepMatchArguments":[]}]},
  {"pwTestLine":45,"pickleLine":29,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":46,"gherkinStepLine":30,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the link is not broken","stepMatchArguments":[]}]},
  {"pwTestLine":51,"pickleLine":34,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":52,"gherkinStepLine":35,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the page title \"LMS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"LMS\"","children":[{"start":33,"value":"LMS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":57,"pickleLine":39,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":58,"gherkinStepLine":40,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then Admin should see the application logo","stepMatchArguments":[]}]},
  {"pwTestLine":63,"pickleLine":44,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":64,"gherkinStepLine":45,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then Admin should see company name below the app name","stepMatchArguments":[]}]},
  {"pwTestLine":69,"pickleLine":50,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":70,"gherkinStepLine":51,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":71,"gherkinStepLine":52,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":72,"gherkinStepLine":53,"keywordType":"Outcome","textWithKeyword":"Then Admin should see \"Please login to LMS application\"","stepMatchArguments":[{"group":{"start":17,"value":"\"Please login to LMS application\"","children":[{"start":18,"value":"Please login to LMS application","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":75,"pickleLine":56,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":76,"gherkinStepLine":57,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":58,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":78,"gherkinStepLine":59,"keywordType":"Outcome","textWithKeyword":"Then Admin should see two text field","stepMatchArguments":[]}]},
  {"pwTestLine":81,"pickleLine":62,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":82,"gherkinStepLine":63,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":83,"gherkinStepLine":64,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":84,"gherkinStepLine":65,"keywordType":"Outcome","textWithKeyword":"Then Admin should see one dropdown","stepMatchArguments":[]}]},
  {"pwTestLine":87,"pickleLine":68,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":88,"gherkinStepLine":69,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":89,"gherkinStepLine":70,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":90,"gherkinStepLine":71,"keywordType":"Outcome","textWithKeyword":"Then Admin should see \"User\" in the first text field","stepMatchArguments":[{"group":{"start":17,"value":"\"User\"","children":[{"start":18,"value":"User","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":93,"pickleLine":74,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":94,"gherkinStepLine":75,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":95,"gherkinStepLine":76,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":96,"gherkinStepLine":77,"keywordType":"Outcome","textWithKeyword":"Then Admin should see \"Password\" in the second text field","stepMatchArguments":[{"group":{"start":17,"value":"\"Password\"","children":[{"start":18,"value":"Password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":99,"pickleLine":80,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":100,"gherkinStepLine":81,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":101,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":102,"gherkinStepLine":83,"keywordType":"Outcome","textWithKeyword":"Then Admin should see asterisk mark(*) symbol next to text for user field","stepMatchArguments":[]}]},
  {"pwTestLine":105,"pickleLine":86,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":106,"gherkinStepLine":87,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":107,"gherkinStepLine":88,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":108,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"Then Admin should see asterisk mark symbol next to password text","stepMatchArguments":[]}]},
  {"pwTestLine":111,"pickleLine":92,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":112,"gherkinStepLine":93,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":113,"gherkinStepLine":94,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":114,"gherkinStepLine":95,"keywordType":"Outcome","textWithKeyword":"Then Admin should see \"select the role\" placeholder in dropdown","stepMatchArguments":[{"group":{"start":17,"value":"\"select the role\"","children":[{"start":18,"value":"select the role","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":117,"pickleLine":98,"tags":["@login","@UIValidation"],"steps":[{"pwStepLine":118,"gherkinStepLine":99,"keywordType":"Context","textWithKeyword":"Given Admin is on the browser","stepMatchArguments":[]},{"pwStepLine":119,"gherkinStepLine":100,"keywordType":"Action","textWithKeyword":"When Admin enters the valid LMS app URL","stepMatchArguments":[]},{"pwStepLine":120,"gherkinStepLine":101,"keywordType":"Outcome","textWithKeyword":"Then Admin should see \"Admin\", \"Staff\", \"Student\" options in dropdown","stepMatchArguments":[{"group":{"start":17,"value":"\"Admin\"","children":[{"start":18,"value":"Admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":26,"value":"\"Staff\"","children":[{"start":27,"value":"Staff","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"Student\"","children":[{"start":36,"value":"Student","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end