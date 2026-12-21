// import { expect } from '@playwright/test';
// import { Given, When, Then } from '../fixtures.js';

// // ---------------- Program Name ----------------
// When('Admin clicks on Arrow next to programName', async ({ programPage1 }) => {
//   await programPage1.navigateToProgramPage();
//   await programPage1.clickProgramNameSortArrow();
// });

// Then('Admin should  See the Program Name is sorted in Ascending order', async ({ programPage1 }) => {
//   await expect(programPage1.programNameHeader).toHaveAttribute('aria-sort', 'ascending');
// });

// Given('Admin is in program page where Program names are sorted in ascending order', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
// });

// Then('Admin should See the Program Name is sorted in Descending order', async ({ programPage1 }) => {
//   await programPage1.clickProgramNameSortArrow();
//   await expect(programPage1.programNameHeader).toHaveAttribute('aria-sort', 'descending');
// });

// // ---------------- Program Description ----------------
// When('Admin clicks on Arrow next to ProgramDescription', async ({ programPage1 }) => {
//   await programPage1.clickProgramDescriptionArrow();
// });

// Then('Admin should See the program Description is sorted in Ascending order', async ({ programPage1 }) => {
//   await expect(programPage1.programDescriptionHeader).toHaveAttribute('aria-sort', 'ascending');
// });

// Given('Admin is in program page where Program description are sorted in ascending order', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
// });

// When('Admin clicks on Arrow next to ProgramDescription for descending order', async ({ programPage1 }) => {
//   await programPage1.clickProgramDescriptionArrow(2);
// });

// Then('Admin should See the program Description is sorted in Descending order', async ({ programPage1 }) => {
//   await expect(programPage1.programDescriptionHeader).toHaveAttribute('aria-sort', 'descending');
// });

// // ---------------- Program Status ----------------
// When('Admin clicks on Arrow next to Program status', async ({ programPage1 }) => {
//   await programPage1.clickProgramStatusArrow();
// });

// Then('Admin should see the Program status sorted in Ascending order', async ({ programPage1 }) => {
//   await expect(programPage1.programStatusHeader).toHaveAttribute('aria-sort', 'ascending');
// });

// Given('Admin is in program page where Program status are sorted in ascending order', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
// });

// When('Admin clicks on Arrow next to Program status for descending order', async ({ programPage1 }) => {
//   await programPage1.clickProgramStatusArrow(2);
// });

// Then('Admin should see the Program status sorted in Descending order', async ({ programPage1 }) => {
//   await expect(programPage1.programStatusHeader).toHaveAttribute('aria-sort', 'descending');
// });

// // ---------------- Next page ----------------
// Given('Admin is on Program page with multiple program records', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
//   await programPage1.captureStateOnMultiPageTable();
// });

// When('Admin clicks the next page option in the pagination control', async ({ programPage1 }) => {
//   await programPage1.clickNextPage();
// });

// Then('Admin should navigate to the next page and see the next set of program records', async ({ programPage1 }) => {
//   const before = programPage1.pageBefore;
//   await expect(programPage1.activePageNumber).toHaveText(String(before.pageNumber + 1));
//   await expect.poll(async () => (await programPage1.getPaginationRange()).start)
//     .toBe(before.range.end + 1);
//   const afterRows = await programPage1.getRowTexts();
//   expect(afterRows.length).toBeGreaterThan(0);
//   expect(afterRows).not.toEqual(before.rows);
// });

// // ---------------- Last page ----------------
// Given('Admin is on any page except the last page of Program table', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
//   await programPage1.captureStateOnMultiPageTable();
// });

// When('Admin clicks the last page option in the pagination control', async ({ programPage1 }) => {
//   await programPage1.clickLastPage();
// });

// Then('Admin should see the last page record on the table', async ({ programPage1 }) => {
//   const before = programPage1.pageBefore;
//   const pageSize = before.range.end - before.range.start + 1;
//   const total = before.range.total;
//   const lastPageNumber = Math.ceil(total / pageSize);
//   const expectedStart = (lastPageNumber - 1) * pageSize + 1;

//   await expect(programPage1.activePageNumber).toHaveText(String(lastPageNumber));
//   await expect.poll(async () => (await programPage1.getPaginationRange()).start).toBe(expectedStart);

//   const after = await programPage1.getPaginationRange();
//   expect(after.end).toBe(total);

//   const rows = await programPage1.getRowTexts();
//   expect(rows.length).toBe(total - expectedStart + 1);
//   expect(rows).not.toEqual(before.rows);

//   await expect(programPage1.nextPageButton).toBeDisabled();
//   await expect(programPage1.lastPageButton).toBeDisabled();
// });

// // ---------------- Previous page ----------------
// Given('Admin is on the Program table on any page except the first page', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
//   await programPage1.goToSecondPage();
// });

// When('Admin clicks the previous page option in the pagination control', async ({ programPage1 }) => {
//   await programPage1.clickPreviousPage();
// });

// Then('Admin should see the previous page record on the table', async ({ programPage1 }) => {
//   const before = programPage1.pageBefore;
//   const pageSize = before.range.end - before.range.start + 1;

//   await expect(programPage1.activePageNumber).toHaveText(String(before.pageNumber - 1));
//   await expect.poll(async () => (await programPage1.getPaginationRange()).start)
//     .toBe(before.range.start - pageSize);

//   const after = await programPage1.getPaginationRange();
//   expect(after.end).toBe(before.range.start - 1);

//   const rows = await programPage1.getRowTexts();
//   expect(rows.length).toBe(pageSize);
//   expect(rows).not.toEqual(before.rows);
// });

// // ---------------- First page ----------------
// Given('Admin is on any page except the first page of Program table', async ({ programPage1 }) => {
//   await programPage1.VerifyProgramPageOnAddProgram();
//   await programPage1.goToSecondPage();
// });

// When('Admin clicks the first page option in the pagination control', async ({ programPage1 }) => {
//   await programPage1.clickFirstPage();
// });

// Then('Admin should see the very first page record on the table', async ({ programPage1 }) => {
//   const before = programPage1.pageBefore;
//   const pageSize = before.range.end - before.range.start + 1;

//   await expect(programPage1.activePageNumber).toHaveText('1');
//   await expect.poll(async () => (await programPage1.getPaginationRange()).start).toBe(1);

//   const after = await programPage1.getPaginationRange();
//   expect(after.end).toBe(pageSize);

//   const rows = await programPage1.getRowTexts();
//   expect(rows).not.toEqual(before.rows);
//   expect(rows).toEqual(programPage1.firstPageRows);

//   await expect(programPage1.prevPageButton).toBeDisabled();
//   await expect(programPage1.firstPageButton).toBeDisabled();
// });