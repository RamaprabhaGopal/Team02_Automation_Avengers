// import { Given, When, Then } from '../fixtures.js';
// import { expect } from '@playwright/test';
// import { logger } from '../utils/logger.js';

// const byText = (a, b) => a.toLowerCase().localeCompare(b.toLowerCase());

// async function verifyTextSort(page, header, cells, order) {
//   await expect(header).toHaveAttribute('aria-sort', order);

//   const actual = await page.getTexts(cells);
//   const expected = [...actual].sort((a, b) =>
//     order === 'ascending' ? byText(a, b) : byText(b, a)
//   );

//   expect(actual.length).toBeGreaterThan(0);
//   expect(actual).toEqual(expected);
// }

// // Common
// Given('Admin is on Batch page', async ({ batchSubuPage }) => {
//   logger.info('Opening Batch page');
//   await batchSubuPage.openBatchPage();
// });

// // Batch Name
// When('Admin clicks on Arrow next to batch name', async ({ batchSubuPage }) => {
//   await batchSubuPage.clickSortHeader(batchSubuPage.batchNameHeader);
// });

// Then('Admin should see the batch details sorted by batch Name in Ascending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(batchSubuPage, batchSubuPage.batchNameHeader,
//       batchSubuPage.batchNameCells, 'ascending');
//     logger.info('Batch Name ascending sort verified');
//   });

// Given('Admin is in Batch page where Batch names are sorted in ascending order',
//   async ({ batchSubuPage }) => {
//     await batchSubuPage.openBatchPage();
//     await batchSubuPage.clickSortHeader(batchSubuPage.batchNameHeader);
//     await expect(batchSubuPage.batchNameHeader).toHaveAttribute('aria-sort', 'ascending');
//   });

// Then('Admin should see the batch Name is sorted in Descending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(batchSubuPage, batchSubuPage.batchNameHeader,
//       batchSubuPage.batchNameCells, 'descending');
//     logger.info('Batch Name descending sort verified');
//   });

// // Batch Description
// When('Admin clicks on Arrow next to batch description', async ({ batchSubuPage }) => {
//   await batchSubuPage.clickSortHeader(batchSubuPage.batchDescriptionHeader);
// });

// Then('Admin should see the batch Description is sorted in Ascending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(batchSubuPage, batchSubuPage.batchDescriptionHeader,
//       batchSubuPage.batchDescriptionCells, 'ascending');
//     logger.info('Batch Description ascending sort verified');
//   });

// Given('Admin is in batch page where batch description are sorted in ascending order',
//   async ({ batchSubuPage }) => {
//     await batchSubuPage.openBatchPage();
//     await batchSubuPage.clickSortHeader(batchSubuPage.batchDescriptionHeader);
//     await expect(batchSubuPage.batchDescriptionHeader).toHaveAttribute('aria-sort', 'ascending');
//   });

// Then('Admin should see the batch Description is sorted in Descending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(batchSubuPage, batchSubuPage.batchDescriptionHeader,
//       batchSubuPage.batchDescriptionCells, 'descending');
//     logger.info('Batch Description descending sort verified');
//   });

// // No Of Classes
// When('Admin clicks on arrow next to number of classes', async ({ batchSubuPage }) => {
//   await batchSubuPage.clickSortHeader(batchSubuPage.noOfClassesHeader);
// });

// Then('Admin should see the batch details sorted by number of classes in ascending order',
//   async ({ batchSubuPage }) => {
//     await expect(batchSubuPage.noOfClassesHeader).toHaveAttribute('aria-sort', 'ascending');

//     const actual = (await batchSubuPage.getTexts(batchSubuPage.noOfClassesCells)).map(Number);
//     const expected = [...actual].sort((a, b) => a - b);

//     expect(actual.length).toBeGreaterThan(0);
//     expect(actual.every(n => !Number.isNaN(n))).toBe(true);
//     expect(actual).toEqual(expected);
//     logger.info('No Of Classes ascending sort verified');
//   });

//   Given(
//   'Admin is in batch page where number of classes are sorted in ascending order',
//   async ({ batchSubuPage }) => {
//     logger.info('Opening Batch page and sorting No Of Classes ascending');

//     await batchSubuPage.openBatchPage();
//     await batchSubuPage.clickSortHeader(batchSubuPage.noOfClassesHeader);

//     await expect(batchSubuPage.noOfClassesHeader)
//       .toHaveAttribute('aria-sort', 'ascending');
//   }
// );

// Then(
//   'Admin should see the batch details sorted by number of classes in descending order',
//   async ({ batchSubuPage }) => {
//     logger.info('Verifying No Of Classes descending sort');

//     await expect(batchSubuPage.noOfClassesHeader)
//       .toHaveAttribute('aria-sort', 'descending');

//     const actual = (await batchSubuPage.getTexts(batchSubuPage.noOfClassesCells)).map(Number);
//     const expected = [...actual].sort((a, b) => b - a);

//     expect(actual.length).toBeGreaterThan(0);
//     expect(actual.every(n => !Number.isNaN(n))).toBe(true);
//     expect(actual).toEqual(expected);

//     logger.info('No Of Classes descending sort verified');
//   }
// );

// When('Admin clicks on Arrow next to batch status', async ({ batchSubuPage }) => {
//   await batchSubuPage.clickSortHeader(batchSubuPage.batchStatusHeader);
// });

// Then(
//   'Admin should see the batch status sorted in Ascending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(
//       batchSubuPage,
//       batchSubuPage.batchStatusHeader,
//       batchSubuPage.batchStatusCells,
//       'ascending'
//     );
//     logger.info('Batch Status ascending sort verified');
//   }
// );

// Given(
//   'Admin is on batch where batch status are sorted in ascending order',
//   async ({ batchSubuPage }) => {
//     logger.info('Opening Batch page and sorting Batch Status ascending');

//     await batchSubuPage.openBatchPage();
//     await batchSubuPage.clickSortHeader(batchSubuPage.batchStatusHeader);

//     await expect(batchSubuPage.batchStatusHeader)
//       .toHaveAttribute('aria-sort', 'ascending');
//   }
// );

// Then(
//   'Admin should see the batch status sorted in Descending order',
//   async ({ batchSubuPage }) => {
//     await verifyTextSort(
//       batchSubuPage,
//       batchSubuPage.batchStatusHeader,
//       batchSubuPage.batchStatusCells,
//       'descending'
//     );
//     logger.info('Batch Status descending sort verified');
//   }
// );