// import { ProgramPage } from './ProgramPage.js';

// export class ProgramPage1 extends ProgramPage {
//   constructor(page) {
//     super(page);

//     // ===== MOVE THESE LINES INTO THE ProgramPage CONSTRUCTOR AT FINAL MERGE =====
//     // (skip the three header locators, ProgramPage already has them)
//     this.programNameHeader        = page.locator('th[psortablecolumn="programName"]');
//     this.programDescriptionHeader = page.locator('th[psortablecolumn="programDescription"]');
//     this.programStatusHeader      = page.locator('th[psortablecolumn="programStatus"]');
//     this.overlayBackdrop = page.locator('.cdk-overlay-backdrop.cdk-overlay-backdrop-showing');
//     this.nextPageButton  = page.locator('.p-paginator-next');
//     this.prevPageButton  = page.locator('.p-paginator-prev');
//     this.firstPageButton = page.locator('.p-paginator-first');
//     this.lastPageButton  = page.locator('.p-paginator-last');
//     this.activePageNumber = page.locator('.p-paginator-page.p-highlight');
//     this.tableRows = page.locator('table tbody tr');
//     this.pageBefore = null;
//     this.firstPageRows = null;
  
// this.confirmDialog = page.locator('.p-confirm-dialog:visible');
//   }

//   // ===== MOVE THE METHODS BELOW INTO ProgramPage AT FINAL MERGE =====

//   async navigateToProgramPage() {
//     await this.page.goto('/program');
//     await this.programNameHeader.waitFor({ state: 'visible' });
//   }

//   async dismissOverlay() {
//     if (await this.overlayBackdrop.isVisible()) await this.page.keyboard.press('Escape');
//     await this.overlayBackdrop.waitFor({ state: 'hidden' });
//   }

//   async clickSort(header, times = 1) {
//     await this.dismissOverlay();
//     for (let i = 0; i < times; i++) await header.click();
//   }

//   async clickProgramNameSortArrow()             { await this.clickSort(this.programNameHeader); }
//   async clickProgramDescriptionArrow(times = 1) { await this.clickSort(this.programDescriptionHeader, times); }
//   async clickProgramStatusArrow(times = 1)      { await this.clickSort(this.programStatusHeader, times); }

//   // ---------- pagination: readers ----------
//   async getPaginationRange() {
//     const text = await this.paginationInfo.textContent();
//     const m = text.match(/Showing (\d+) to (\d+) of (\d+) entries/i);
//     if (!m) throw new Error(`Unexpected pagination text: "${text}"`);
//     return { start: Number(m[1]), end: Number(m[2]), total: Number(m[3]) };
//   }

//   async getRowTexts() {
//     return this.tableRows.allInnerTexts();
//   }

//   async capturePageState() {
//     await this.tableRows.first().waitFor({ state: 'visible' });
//     await this.paginationInfo.waitFor({ state: 'visible' });
//     this.pageBefore = {
//       range: await this.getPaginationRange(),
//       rows: await this.getRowTexts(),
//       pageNumber: Number(await this.activePageNumber.innerText())
//     };
//   }

//   // ---------- pagination: Given helpers ----------
//   async captureStateOnMultiPageTable() {
//     await this.capturePageState();
//     const { end, total } = this.pageBefore.range;
//     if (total <= end) {
//       throw new Error('Precondition not met: Program table has only one page of records');
//     }
//   }

//   async waitForPage(pageNumber) {
//     await this.activePageNumber.filter({ hasText: new RegExp(`^\\s*${pageNumber}\\s*$`) })
//       .waitFor({ state: 'visible' });
//   }

//   async goToSecondPage() {
//     await this.captureStateOnMultiPageTable();
//     this.firstPageRows = this.pageBefore.rows;
//     const firstPageEnd = this.pageBefore.range.end;
//     await this.clickNextPage();
//     await this.waitForPage(2);
//     await this.paginationInfo.filter({ hasText: `Showing ${firstPageEnd + 1} to` })
//       .waitFor({ state: 'visible' });
//     await this.capturePageState();
//   }

//   // ---------- pagination: actions ----------
//   async clickNextPage()     { await this.dismissOverlay(); await this.nextPageButton.click(); }
//   async clickPreviousPage() { await this.dismissOverlay(); await this.prevPageButton.click(); }
//   async clickFirstPage()    { await this.dismissOverlay(); await this.firstPageButton.click(); }
//   async clickLastPage()     { await this.dismissOverlay(); await this.lastPageButton.click(); }

//   // ---------- chaining : helper methods ----------
// async openAddProgramDialog() {
//   await this.program.click();
//   await this.addNewProgram.click();
//   await this.dialog.waitFor({ state: 'visible' });
// }

// async enterProgramDetails(name, description, status = 'Active') {
//   await this.programNameInput.fill(name);
//   await this.descriptionInput.fill(description);
//   await this.selectStatus(status);
// }

// getProgramRow(name) {
//   return this.tableRows.filter({ hasText: name });
// }

// async deleteProgramByName(name) {
//   await this.searchProgram(name);
//   const row = this.getProgramRow(name).first();
//   await row.waitFor({ state: 'visible' });
//   await row.locator('#deleteProgram').click();
//   await this.confirmDialog.waitFor({ state: 'visible' });
// }

// async clickConfirmButton(buttonName) {
//   await this.confirmDialog
//     .getByRole('button', { name: buttonName, exact: true })
//     .click();
// }
// }