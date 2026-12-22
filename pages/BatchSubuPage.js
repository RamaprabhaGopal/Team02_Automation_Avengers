// import { BatchPage } from './BatchPage.js';

// export class BatchSubuPage extends BatchPage {
//   constructor(page) {
//     super(page);

//     this.overlayBackdrop = page.locator('.cdk-overlay-backdrop-showing');
//     this.bodyRows = page.locator('table tbody tr');

//     // Sortable headers
//     this.batchNameHeader = page.getByRole('columnheader', { name: 'Batch Name' });
//     this.batchDescriptionHeader = page.getByRole('columnheader', { name: 'Batch Description' });
//     this.batchStatusHeader = page.getByRole('columnheader', { name: 'Batch Status' });
//     this.noOfClassesHeader = page.getByRole('columnheader', { name: 'No Of Classes' });
//     this.programNameHeader = page.getByRole('columnheader', { name: 'Program Name' });

   
//     this.batchNameCells = this.bodyRows.locator('td:nth-child(2)');
//     this.batchDescriptionCells = this.bodyRows.locator('td:nth-child(3)');
//     this.batchStatusCells = this.bodyRows.locator('td:nth-child(4)');
//     this.noOfClassesCells = this.bodyRows.locator('td:nth-child(5)');
//     this.programNameCells = this.bodyRows.locator('td:nth-child(6)');
//   }

//   async openBatchPage() {
//     await this.clickBatchMenu();
//     await this.manageBatchHeading.waitFor({ state: 'visible', timeout: 10000 });

//     // close the Batch dropdown so its backdrop does not block clicks
//     await this.page.keyboard.press('Escape');
//     await this.overlayBackdrop.waitFor({ state: 'hidden', timeout: 5000 });

//     await this.bodyRows.first().waitFor({ state: 'visible', timeout: 15000 });
//   }

//   async clickSortHeader(header) {
//     await header.waitFor({ state: 'visible' });
//     await header.click();
//   }

//   async getTexts(cells) {
//     return (await cells.allTextContents()).map(v => v.trim());
//   }

//     async createBatchWithProgram({ programName, batchDigits, description, numberOfClasses }) {
//     const option = this.programOptions.filter({ hasText: programName });

//     await this.openBatchDetailsDialog();

//     await this.programInput.click();
//     await this.programInput.pressSequentially(programName, { delay: 50 });

//     await option.first().waitFor({ state: 'visible', timeout: 5000 }).catch(async () => {
//       await this.dropdownButton.click();
//       await option.first().waitFor({ state: 'visible', timeout: 15000 });
//     });
//     await option.first().click();

//     await this.page.waitForFunction(
//       (name) => document.querySelector('#batchProg')?.value === name,
//       programName
//     );
//     const prefix = await this.batchPrefixInput.inputValue();

//     await this.batchNameInput.fill(String(batchDigits));
//     await this.batchDescriptionInput.fill(String(description));
//     await this.batchNoOfClassesInput.fill(String(numberOfClasses));
//     await this.batchDetailsDialog
//       .locator('p-radiobutton:has(input#Active) .p-radiobutton-box')
//       .click();
//     await this.saveButton.click();

//     return prefix;
//   }

//   async deleteBatchByName(name) {
//     await this.searchBatch(name);
//     const row = this.getBatchRow(name).first();
//     await row.waitFor({ state: 'visible' });
//     await row.locator('button:has(.pi-trash)').click();
//     await this.getDeleteConfirmationDialog().waitFor({ state: 'visible' });
//   }

//     async getTextSortData(cells, order) {
//     const byText = (a, b) => a.toLowerCase().localeCompare(b.toLowerCase());
//     const actual = await this.getTexts(cells);
//     const expected = [...actual].sort((a, b) =>
//       order === 'ascending' ? byText(a, b) : byText(b, a)
//     );
//     return { actual, expected };
//   }

//   async getNumberSortData(cells, order) {
//     const actual = (await this.getTexts(cells)).map(Number);
//     const expected = [...actual].sort((a, b) =>
//       order === 'ascending' ? a - b : b - a
//     );
//     return { actual, expected };
//   }
// }