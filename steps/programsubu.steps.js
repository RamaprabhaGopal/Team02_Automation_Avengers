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

Given('Admin is in program page where Program names are sorted in ascending order', async ({programPage}) => {
  // Step: Given Admin is in program page where Program names are sorted in ascending order
  // From: features/programsubu.feature:13:5
   await programPage.VerifyProgramPageOnAddProgram();
});

Then('Admin should See the Program Name is sorted in Descending order', async ({programPage1}) => {
  // Step: Then Admin should See the Program Name is sorted in Descending order
  // From: features/programsubu.feature:15:5
    await programPage1.clickProgramNameSortArrow();
     await programPage1.verifyProgramNamesDescending();
});


When('Admin clicks on Arrow next to ProgramDescription', async ({programPage1}) => {
  // Step: When Admin clicks on Arrow next to ProgramDescription
  // From: features/programsubu.feature:19:5
    await programPage1.clickProgramDescriptionArrow();
});

Then('Admin should See the program Description is sorted in Ascending order', async ({programPage1}) => {
  // Step: Then Admin should See the program Description is sorted in Ascending order
  // From: features/programsubu.feature:20:5
  await programPage1.verifyProgramDescriptionAscending();
});
Given('Admin is in program page where Program description are sorted in ascending order', async ({programPage}) => {
  // Step: Given Admin is in program page where Program description are sorted in ascending order
  // From: features/programsubu.feature:23:5
     await programPage.VerifyProgramPageOnAddProgram();
});

When('Admin clicks on Arrow next to ProgramDescription for descending order', async ({programPage1}) => {
  // Step: When Admin clicks on Arrow next to ProgramDescription for descending order
  // From: features/programsubu.feature:24:5
  await programPage1.clickProgramDescriptionArrow();

});

Then('Admin should See the program Description is sorted in Descending order', async ({programPage1}) => {
  // Step: Then Admin should See the program Description is sorted in Descending order
  // From: features/programsubu.feature:25:5
  await programPage1.verifyProgramDescriptionDescending() ;
});

When('Admin clicks on Arrow next to Program status', async ({programPage1}) => {
  // Step: When Admin clicks on Arrow next to Program status
  // From: features/programsubu.feature:29:5
  await programPage1.clickProgramStatusArrow();
});

Then('Admin should see the Program status sorted in Ascending order', async ({programPage1}) => {
  // Step: Then Admin should see the Program status sorted in Ascending order
  // From: features/programsubu.feature:30:5
  await programPage1.verifyProgramStatusAscending();
});

Given('Admin is in program page where Program status are sorted in ascending order', async ({programPage}) => {
  // Step: Given Admin is in program page where Program status are sorted in ascending order
  // From: features/programsubu.feature:33:5
  await programPage.VerifyProgramPageOnAddProgram();
  
  
});

When('Admin clicks on Arrow next to Program status for descending order', async ({programPage1}) => {
  // Step: When Admin clicks on Arrow next to Program status for descending order
  // From: features/programsubu.feature:34:5
  await programPage1.clickProgramStatusArrow();
});

Then('Admin should see the Program status sorted in Descending order', async ({programPage1}) => {
  // Step: Then Admin should see the Program status sorted in Descending order
  // From: features/programsubu.feature:35:5
  await programPage1.verifyProgramStatusDescending();
});



