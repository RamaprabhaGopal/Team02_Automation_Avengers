//import { Given, When, Then } from '../fixtures.js';
//import { getRow } from '../utils/excel-util.js';
//import { getRole } from '../utils/credentials.js';
//import { HomePage } from '../pages/HomePage.js';

//let expectedError;
//Then('Admin should see LMS -Learning management system as title', async ({}) => {
//   await HomePage.verifyLMSTitle();
//}

import { Given, When, Then } from '../fixtures.js';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

 
Then('Admin should see LMS -Learning management system as title', async ({ homePage }) => {
  //  console.log("Current URL:", page.url());
  // console.log("Actual Page Title:", await page.title());
  //await expect(page).toHaveTitle('LMS - Learning Management System');
  // await expect(page).toHaveTitle('LMS');
  //const homePage = new HomePage(page);

  await homePage.verifyHomePageTitle();

});
Then ('LMS title should be on the top left corner of page', async ({homePage}) => {
  //const homePage = new HomePage(page);

  await homePage.verifyLMSTitleAlignment();
});
Then ('Admin should see correct spelling in navigation bar text', async ({homePage}) => {
 //const homePage = new HomePage(page);

  await homePage.verifyNavigationBarTextSpelling();
});
Then('Admin should see correct spelling and space in LMS title', async ({homePage}) => {
  //const homePage = new HomePage(page);

  await homePage.verifyLMSTitleSpellingAndSpace();
});
Then('Admin should see the navigation bar text on the top right side', async ({homePage}) => {
  //const homePage = new HomePage(page);

  await homePage.verifyNavigationBarAlignment();
});
Then('Admin should see home in the 1st place', async ({homePage}) => {
  //const homePage = new HomePage(page);

  await homePage.verifyHomeIsFirstInNavigationBar() ;
});
Then('Admin should see Program in the 2nd place', async({homePage}) => {
    // console.log('Page object:', this.page);    
   // const homePage = new HomePage(page); 
    await homePage.verifyProgramIsSecondInNavigationBar();        
});

Then('Admin should see batch in the  3rd place', async ({homePage}) => {
  // Step: Then Admin should see batch in the  3rd place
  // From: features/homepage.feature:32:5
  await homePage.verifyBatchIsThirdInNavigationBar();
});

Then('Admin should see logout in the 4th place', async ({homePage}) => {
  await homePage.verifyLogoutIsFourthInNavigationBar();
});

Then('Admin should see welcome message with user name and role', async ({homePage}) => {
  // Step: Then Admin should see welcome message with user name and role
  // From: features/homepage.feature:38:6
  await homePage.verifyWelcomeMessageWithUserNameAndRole();
});

Then('Admin should see bar chart for Active and inactive user', async ({homePage}) => {
  // Step: Then Admin should see bar chart for Active and inactive user
  // From: features/homepage.feature:41:6
  await homePage.verifyBarChartForActiveAndInactiveUsers();
});

Then('{string}', async ({homePage}, arg) => {
  // Step: Then "Admin should see user count Note : count includes Active and inactive "
  // From: features/homepage.feature:44:7
    await homePage.verifyUserCountCard();

});



Then('Admin should see Program count', async ({homePage}) => {
  // Step: Then Admin should see Program count
  // From: features/homepage.feature:47:7
  await homePage.verifyProgramCountCard();
});

Then('Admin should see Staff count', async ({homePage}) => {
  // Step: Then Admin should see Staff count
  // From: features/homepage.feature:50:7
    await homePage.verifyStaffCountCard();
});
Then('Admin should see Batch count', async ({homePage}) => {
  // Step: Then Admin should see Batch count
  // From: features/homepage.feature:53:7
  await homePage.verifyBatchCountCard()
});
Then('Admin should see the Staff Data table', async ({homePage}) => {
  // Step: Then Admin should see the Staff Data table
  // From: features/homepage.feature:56:7
  await homePage.verifyStaffDataTable();
});
Then('Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table', async ({homePage}) => {
  // Step: Then Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table
  // From: features/homepage.feature:59:7
  await homePage.verifyStaffTableHeaders();
});








