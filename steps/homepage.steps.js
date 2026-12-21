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


        const actualTitle = await homePage.getHomePageTitle();

        expect(actualTitle).toBe('LMS');

});
Then ('LMS title should be on the top left corner of page', async ({homePage}) => {
  //const homePage = new HomePage(page);
        // Check title visibility
        await expect(homePage.lmsTitle).toBeVisible();

        // Get LMS title position from POM
        const box = await homePage.getLMSTitleAlignment();

        // Verify bounding box exists
        expect(box).not.toBeNull();

        // Print coordinates
        console.log('LMS Title X:', box.x);
        console.log('LMS Title Y:', box.y);

        // Verify horizontal position
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x).toBeLessThan(100);

        // Verify vertical position
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeLessThan(100);

  
});
Then ('Admin should see correct spelling in navigation bar text', async ({homePage}) => {
 //const homePage = new HomePage(page);

  
        // Get navigation texts from POM
        const actualNavigationTexts =
            await homePage.getNavigationBarTexts();

        // Verify navigation bar spelling
        expect(actualNavigationTexts).toContain('Home');
        expect(actualNavigationTexts).toContain('Program');
        expect(actualNavigationTexts).toContain('Batch');
        expect(actualNavigationTexts).toContain('Logout');
});
Then('Admin should see correct spelling and space in LMS title', async ({homePage}) => {
  //const homePage = new HomePage(page);

 
        // Expected title
        const expectedTitle = 'LMS - Learning Management System';

        // Verify LMS title is visible
        await expect(homePage.lmsTitle).toBeVisible();

        // Get actual title from POM
        const actualTitle =
            await homePage.getLMSTitleSpellingAndSpace();

        // Verify spelling and spacing
        expect(actualTitle).not.toBeNull();
        expect(actualTitle.trim()).toBe(expectedTitle);
});
Then('Admin should see the navigation bar text on the top right side', async ({homePage}) => {
  //const homePage = new HomePage(page);

  

    const position = await homePage.verifyNavigationBarAlignment();

    // Verify navigation is at the top
    expect(position.y).toBeLessThan(100);

    // Verify navigation is on the right side
    expect(position.x).toBeGreaterThan(position.viewportWidth / 2);
 
});
Then('Admin should see home in the 1st place', async ({homePage}) => {
  //const homePage = new HomePage(page);
  const navigationTexts =
        await homePage.verifyHomeIsFirstInNavigationBar();

    // Verify Home is the first navigation item
    expect(navigationTexts[0]).toBe('Home');
});
Then('Admin should see Program in the 2nd place', async({homePage}) => {
    // console.log('Page object:', this.page);    
   // const homePage = new HomePage(page); 
  
    const navigationTexts =
        await homePage.verifyProgramIsSecondInNavigationBar();

    // Verify Program is in the second position
    expect(navigationTexts[1]).toBe('Program');    
});

Then('Admin should see batch in the  3rd place', async ({homePage}) => {
  // Step: Then Admin should see batch in the  3rd place
  // From: features/homepage.feature:32:5

   

    const batchText = await homePage.verifyBatchIsThirdInNavigationBar();

    // Verify Batch is in the third position
    expect(batchText).toBe('Batch');
});

Then('Admin should see logout in the 4th place', async ({homePage}) => {
    const logoutText = await homePage.verifyLogoutIsFourthInNavigationBar();

    // Verify Logout is in the fourth position
    expect(logoutText).toBe('Logout');
});

Then('Admin should see welcome message with user name and role', async ({homePage}) => {
  // Step: Then Admin should see welcome message with user name and role
  // From: features/homepage.feature:38:6
  
   const result = await homePage.verifyWelcomeMessageWithUserNameAndRole();

    // Verify Welcome message is visible
    expect(result.welcomeVisible).toBe(true);

    // Verify email is visible
    expect(result.emailVisible).toBe(true);
});

Then('Admin should see bar chart for Active and inactive user', async ({homePage}) => {
  // Step: Then Admin should see bar chart for Active and inactive user
  // From: features/homepage.feature:41:6
 
    const chartVisible = await homePage.verifyBarChartForActiveAndInactiveUsers();

    // Verify bar chart is visible
    expect(chartVisible).toBe(true);
});

Then('{string}', async ({homePage}, arg) => {
  // Step: Then "Admin should see user count Note : count includes Active and inactive "
  // From: features/homepage.feature:44:7
  

    const result = await homePage.verifyUserCountCard();

    // Verify User Count Card is visible
    expect(result.cardVisible).toBe(true);

    // Verify top section is visible
    expect(result.topVisible).toBe(true);

    // Verify bottom section displays User
    expect(result.bottomText).toBe('User');

});



Then('Admin should see Program count', async ({homePage}) => {
  // Step: Then Admin should see Program count
  // From: features/homepage.feature:47:7
 
    const result = await homePage.verifyProgramCountCard();

    // Verify Program Count Card is visible
    expect(result.cardVisible).toBe(true);

    // Verify top section is visible
    expect(result.topVisible).toBe(true);

    // Verify bottom section displays Programs
    expect(result.bottomText).toBe('Programs');
});

Then('Admin should see Staff count', async ({homePage}) => {
  // Step: Then Admin should see Staff count
  // From: features/homepage.feature:50:7
  
    const result = await homePage.verifyStaffCountCard();

    // Verify Staff Count Card is visible
    expect(result.cardVisible).toBe(true);

    // Verify top section is visible
    expect(result.topVisible).toBe(true);

    // Verify bottom section displays Staff
    expect(result.bottomText).toBe('Staff');
});
Then('Admin should see Batch count', async ({homePage}) => {
  // Step: Then Admin should see Batch count
  // From: features/homepage.feature:53:7
      const result = await homePage.verifyBatchCountCard();

    // Verify Batch Count Card is visible
    expect(result.cardVisible).toBe(true);

    // Verify top section is visible
    expect(result.topVisible).toBe(true);

    // Verify bottom section displays Batches
    expect(result.bottomText).toBe('Batches');
});
Then('Admin should see the Staff Data table', async ({homePage}) => {
  // Step: Then Admin should see the Staff Data table
  // From: features/homepage.feature:56:7
 
    const result = await homePage.verifyStaffDataTable();

    // Verify table visibility
    expect(result.tableVisible).toBe(true);

    // Verify column headers
    expect(result.header0).toBe('#');

    expect(result.header1).toBe('First Name');

    expect(result.header2).toBe('Last Name');

    expect(result.header3).toBe('Phone');
});
Then('Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table', async ({homePage}) => {
  // Step: Then Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table
  // From: features/homepage.feature:59:7
      const result = await homePage.verifyStaffTableHeaders();

    // Verify table is visible
    expect(result.tableVisible).toBe(true);

    // Verify header count
    expect(result.headerCount).toBe(4);

    // Verify individual headers
    expect(result.headers[0]).toBe('#');
    expect(result.headers[1]).toBe('First Name');
    expect(result.headers[2]).toBe('Last Name');
    expect(result.headers[3]).toBe('Phone');
});








