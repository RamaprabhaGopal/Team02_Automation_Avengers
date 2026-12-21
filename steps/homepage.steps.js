
import { Given, When, Then } from '../fixtures.js';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import {logger} from '../utils/logger.js';
 
Then('Admin should see LMS -Learning management system as title', async ({ homePage }) => {

          logger.info('Verifying Home Page Title');
        const actualTitle = await homePage.getHomePageTitle();

        expect(actualTitle).toBe('LMS');
            logger.info(`Actual Page Title: ${actualTitle}`);
            logger.info('Expected Page Title: LMS');

});
Then ('LMS title should be on the top left corner of page', async ({homePage}) => {

     
        await expect(homePage.lmsTitle).toBeVisible();

        const box = await homePage.getLMSTitleAlignment();

       
        expect(box).not.toBeNull();

    
    logger.info(`LMS Title X Coordinate: ${box.x}`);
    logger.info(`LMS Title Y Coordinate: ${box.y}`);

       
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x).toBeLessThan(100);

    logger.info('LMS title horizontal alignment verified successfully');
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeLessThan(100);
    logger.info('LMS title vertical alignment verified successfully');

    logger.info('LMS title alignment test passed');
  
});
Then ('Admin should see correct spelling in navigation bar text', async ({homePage}) => {
        logger.info('Verifying navigation bar text spelling');
        const actualNavigationTexts =
            await homePage.getNavigationBarTexts();
        expect(actualNavigationTexts).toContain('Home');
        expect(actualNavigationTexts).toContain('Program');
        expect(actualNavigationTexts).toContain('Batch');
        expect(actualNavigationTexts).toContain('Logout');
});
Then('Admin should see correct spelling and space in LMS title', async ({homePage}) => {
  
        logger.info('LMS title is visible');
        const expectedTitle = 'LMS - Learning Management System';
       await expect(homePage.lmsTitle).toBeVisible();
        const actualTitle =
         await homePage.getLMSTitleSpellingAndSpace();
         expect(actualTitle).not.toBeNull();
        expect(actualTitle.trim()).toBe(expectedTitle);
        logger.info('LMS title spelling and spacing verified successfully');
});
Then('Admin should see the navigation bar text on the top right side', async ({homePage}) => {
      logger.info('Starting navigation bar alignment verification');
      const position = await homePage.verifyNavigationBarAlignment();
      expect(position.y).toBeLessThan(100);
     expect(position.x).toBeGreaterThan(position.viewportWidth / 2);
    logger.info('Navigation bar alignment verification completed successfully');
 
});
Then('Admin should see home in the 1st place', async ({homePage}) => {
     logger.info('Verifying Home is first in navigation bar');
      const navigationTexts =
      await homePage.verifyHomeIsFirstInNavigationBar();
      logger.info(`Navigation items: ${navigationTexts.join(', ')}`);
      logger.info(`Expected: Home | Actual: ${navigationTexts[0]}`);
       expect(navigationTexts[0]).toBe('Home');
});
Then('Admin should see Program in the 2nd place', async({homePage}) => {
        logger.info('Verifying Program is in the second position of navigation bar');
      const navigationTexts =
        await homePage.verifyProgramIsSecondInNavigationBar();
      expect(navigationTexts[1]).toBe('Program'); 
    logger.info('PASS: Program is displayed in the second position');   
});

Then('Admin should see batch in the  3rd place', async ({homePage}) => {

    logger.info('Verifying Batch is in the third position of navigation bar');

    const batchText = await homePage.verifyBatchIsThirdInNavigationBar();

    logger.info(`Expected: Batch | Actual: ${batchText}`);

    try {
        expect(batchText).toBe('Batch');

        logger.info('PASS: Batch is displayed in the third position');

    } catch (error) {
        logger.error(`FAIL: Expected Batch but found ${batchText}`);
        throw error;
    }
});

Then('Admin should see logout in the 4th place', async ({homePage}) => {
 
       logger.info('Verifying Logout is in the fourth position of navigation bar');

    const logoutText = await homePage.verifyLogoutIsFourthInNavigationBar();

    logger.info(`Expected: Logout | Actual: ${logoutText}`);

    try {
        expect(logoutText).toBe('Logout');

        logger.info('PASS: Logout is displayed in the fourth position');

    } catch (error) {
        logger.error(`FAIL: Expected Logout but found ${logoutText}`);
        throw error;
    }
});

Then('Admin should see welcome message with user name and role', async ({homePage}) => {

  
   logger.info('Verifying welcome message with user name and role');

    const result = await homePage.verifyWelcomeMessageWithUserNameAndRole();

    logger.info(`Welcome message visible: ${result.welcomeVisible}`);
    logger.info(`User email visible: ${result.emailVisible}`);

    try {
        expect(result.welcomeVisible).toBe(true);

        logger.info('PASS: Welcome message is visible');

        expect(result.emailVisible).toBe(true);

        logger.info('PASS: User email is visible');

    } catch (error) {
        logger.error(`FAIL: Welcome message verification failed: ${error.message}`);
        throw error;
    }

});

Then('Admin should see bar chart for Active and inactive user', async ({homePage}) => {

    logger.info('Verifying bar chart for Active and Inactive users');

    const chartVisible = await homePage.verifyBarChartForActiveAndInactiveUsers();

    logger.info(`Expected: true | Actual: ${chartVisible}`);

    try {
        expect(chartVisible).toBe(true);

        logger.info('PASS: Active and Inactive Users bar chart is visible');

    } catch (error) {
        logger.error(`FAIL: Active and Inactive Users bar chart verification failed: ${error.message}`);
        throw error;
    }
});

Then('{string}', async ({homePage}, arg) => {
 
    logger.info('Verifying User Count Card on homepage');

    const result = await homePage.verifyUserCountCard();

    logger.info(`User Count Card visible: ${result.cardVisible}`);
    logger.info(`Top count visible: ${result.topVisible}`);
    logger.info(`Expected bottom text: User | Actual: ${result.bottomText}`);

    try {
        expect(result.cardVisible).toBe(true);

        logger.info('PASS: User Count Card is visible');

        expect(result.topVisible).toBe(true);

        logger.info('PASS: User count is displayed at the top');

        expect(result.bottomText).toBe('User');

        logger.info('PASS: User text is displayed at the bottom');

    } catch (error) {
        logger.error(`FAIL: User Count Card verification failed: ${error.message}`);
        throw error;
    }


});



Then('Admin should see Program count', async ({homePage}) => {


   logger.info('Verifying Program Count Card on homepage');

    const result = await homePage.verifyProgramCountCard();

    logger.info(`Program Count Card visible: ${result.cardVisible}`);
    logger.info(`Top count visible: ${result.topVisible}`);
    logger.info(`Expected bottom text: Programs | Actual: ${result.bottomText}`);

    try {
        expect(result.cardVisible).toBe(true);

        logger.info('PASS: Program Count Card is visible');

        expect(result.topVisible).toBe(true);

        logger.info('PASS: Program count is displayed at the top');

        expect(result.bottomText).toBe('Programs');

        logger.info('PASS: Programs text is displayed at the bottom');

    } catch (error) {
        logger.error(`FAIL: Program Count Card verification failed: ${error.message}`);
        throw error;
    }
});

Then('Admin should see Staff count', async ({homePage}) => {
 
  
 
  const result = await homePage.verifyStaffCountCard();

    logger.info(`Staff Count Card visible: ${result.cardVisible}`);
    logger.info(`Top count visible: ${result.topVisible}`);
    logger.info(`Expected bottom text: Staff | Actual: ${result.bottomText}`);

    try {
        expect(result.cardVisible).toBe(true);

        logger.info('PASS: Staff Count Card is visible');

        expect(result.topVisible).toBe(true);

        logger.info('PASS: Staff count is displayed at the top');

        expect(result.bottomText).toBe('Staff');

        logger.info('PASS: Staff text is displayed at the bottom');

    } catch (error) {
        logger.error(`FAIL: Staff Count Card verification failed: ${error.message}`);
        throw error;
    }
});
Then('Admin should see Batch count', async ({homePage}) => {
 
 
         logger.info('Verifying Batch Count Card on homepage');

       const result = await homePage.verifyBatchCountCard();

    logger.info(`Batch Count Card visible: ${result.cardVisible}`);
    logger.info(`Top count visible: ${result.topVisible}`);
    logger.info(`Expected bottom text: Batches | Actual: ${result.bottomText}`);

    try {
        expect(result.cardVisible).toBe(true);

        logger.info('PASS: Batch Count Card is visible');

        expect(result.topVisible).toBe(true);

        logger.info('PASS: Batch count is displayed at the top');

        expect(result.bottomText).toBe('Batches');

        logger.info('PASS: Batches text is displayed at the bottom');

    } catch (error) {
        logger.error(`FAIL: Batch Count Card verification failed: ${error.message}`);
        throw error;
    }

});
Then('Admin should see the Staff Data table', async ({homePage}) => {
 
    logger.info('Verifying Staff Data table on homepage');
    const result = await homePage.verifyStaffDataTable();
    logger.info(`Staff Data table visible: ${result.tableVisible}`);
    logger.info(`Header 0: ${result.header0}`);
    logger.info(`Header 1: ${result.header1}`);
    logger.info(`Header 2: ${result.header2}`);
    logger.info(`Header 3: ${result.header3}`);
        try {
        expect(result.tableVisible).toBe(true);
        logger.info('PASS: Staff Data table is visible');

        expect(result.header0).toBe('#');
        logger.info('PASS: First column header is #');

        expect(result.header1).toBe('First Name');
        logger.info('PASS: Second column header is First Name');

        expect(result.header2).toBe('Last Name');
        logger.info('PASS: Third column header is Last Name');

        expect(result.header3).toBe('Phone');
        logger.info('PASS: Fourth column header is Phone');

        logger.info('PASS: All Staff Data table headers verified successfully');

    } catch (error) {
        logger.error(`FAIL: Staff Data table verification failed: ${error.message}`);
        throw error;
    }

});
Then('Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table', async ({homePage}) => {
         logger.info('Verifying Staff Data table headers');
         const result = await homePage.verifyStaffTableHeaders();
          logger.info(`Staff Data table visible: ${result.tableVisible}`);
         logger.info(`Expected header count: 4 | Actual: ${result.headerCount}`);
         logger.info(`Actual headers: ${result.headers.join(', ')}`);
  try {
        expect(result.tableVisible).toBe(true);
        logger.info('PASS: Staff Data table is visible');

        expect(result.headerCount).toBe(4);
        logger.info('PASS: Staff Data table contains 4 headers');

        expect(result.headers[0]).toBe('#');
        logger.info('PASS: First header is #');

        expect(result.headers[1]).toBe('First Name');
        logger.info('PASS: Second header is First Name');

        expect(result.headers[2]).toBe('Last Name');
        logger.info('PASS: Third header is Last Name');

        expect(result.headers[3]).toBe('Phone');
        logger.info('PASS: Fourth header is Phone');

        logger.info('PASS: All Staff Data table headers verified successfully');

    } catch (error) {
        logger.error(`FAIL: Staff Data table headers verification failed: ${error.message}`);
        throw error;
    }
});








