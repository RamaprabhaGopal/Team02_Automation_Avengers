import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';

//Scenario: Program page navigation

When('Admin clicks on Arrow next to programName', async ({programPage1 }) => {
  // Step: When Admin clicks on Arrow next to programName
  // From: features/programsubu.feature:9:5
  await programPage1.navigateToProgramPage();
  await programPage1.clickProgramNameSortArrow();

});


  Then('Admin should  See the Program Name is sorted in Ascending order', async ({programPage1}) => {
  // Step: Then Admin should  See the Program Name is sorted in Ascending order
  // From: features/programsubu.feature:10:5
    await programPage1.verifyProgramNameAscendingOrder();

});