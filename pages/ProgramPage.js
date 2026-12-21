import { logger } from '../utils/logger.js';
import { readSheet } from '../utils/excel-util.js';


export class ProgramPage {
  constructor(page) {
    this.page = page;
    this.program = page.locator('#program');
    this.addNewProgram = page.getByRole('menuitem', { name: /add new program/i });
    this.manageProgramHeading = this.page.locator('mat-card-title .box').filter({ hasText: 'Manage Program' });
    this.multipleDeleteButton = this.page.locator('mat-card-title div.box button.p-button-danger');
    this.searchBar = page.locator('#filterGlobal');
    this.searchText = this.page.getByPlaceholder('Search...');
    // Program table column headers
    this.programNameHeader = this.page.locator('th[psortablecolumn="programName"]');
    this.programDescriptionHeader = this.page.locator('th[psortablecolumn="programDescription"]');
    this.programStatusHeader = this.page.locator('th[psortablecolumn="programStatus"]');
    this.programEditDeleteHeader = this.page.getByRole('columnheader', {name: 'Edit / Delete'});
    this.programNameCheckbox = this.page.locator('p-tableheadercheckbox input[type="checkbox"]');
    this.rowCheckboxes = this.page.locator('p-tablecheckbox [role="checkbox"]');
    this.sortableHeaders = this.page.locator('th.p-sortable-column');
    this.sortIcons = this.page.locator('th.p-sortable-column p-sorticon i.p-sortable-column-icon');
    this.paginationInfo = this.page.locator('text=/Showing \\d+ to \\d+ of \\d+ entries/i');
    this.paginationControls = this.page.locator('.p-paginator');
    this.footerMessage = this.page.locator('text=/In total there are \\d+ programs/i');
    this.dialog = this.page.getByRole('dialog', {name: 'Program Details'});
    this.nameAsterisk = this.page.locator('label[for="programName"] span');
    this.statusAsterisk = this.page.locator('.radio lable span');
    this.programNameInput = this.page.locator('#programName');
    this.descriptionInput = this.page.locator('#programDescription');
    this.activeRadioButton = this.page.locator('p-radiobutton[ng-reflect-value="Active"] .p-radiobutton-box');
    this.inactiveRadioButton = this.page.locator('p-radiobutton[ng-reflect-value="Inactive"] .p-radiobutton-box');
    this.saveButton = this.page.getByRole('button', { name: 'Save' });
    this.cancelButton = this.page.getByRole('button', { name: 'Cancel' });
    this.closeButton = this.dialog.locator('button.p-dialog-header-close');
    this.searchBox = this.page.getByPlaceholder('Search');
    this.editButton = this.page.locator('#editProgram');
    this.deleteButton = this.page.locator('#deleteProgram');
    this.deleteConfirmationDialog = page.locator('.p-confirm-dialog');
    this.deleteConfirmationMessage = page.locator('.p-confirm-dialog-message');
    this.yesButton = page.locator('.p-confirm-dialog-accept');
    this.noButton = page.locator('.p-confirm-dialog-reject');
    this.closeConfirmationButton = page.locator('.p-dialog-header-close');
    this.programCheckboxes = this.page.locator('table tbody tr div[role="checkbox"].p-checkbox-box');
    this.multipleDeleteButton = this.page.locator('div.box button.p-button-danger:has(.pi-trash)');
    //this.firstPageButton = this.page.locator('button.p-paginator-first');
    //this.nextPageButton = this.page.locator('button.p-paginator-next');
    /////////// sorting and pagination
    this.overlayBackdrop = page.locator('.cdk-overlay-backdrop.cdk-overlay-backdrop-showing');
    this.nextPageButton  = page.locator('.p-paginator-next');
    this.prevPageButton  = page.locator('.p-paginator-prev');
    this.firstPageButton = page.locator('.p-paginator-first');
    this.lastPageButton  = page.locator('.p-paginator-last');
    this.activePageNumber = page.locator('.p-paginator-page.p-highlight');
    this.tableRows = page.locator('table tbody tr');
    this.pageBefore = null;
    this.firstPageRows = null;  
    this.confirmDialog = page.locator('.p-confirm-dialog:visible');
   
  }
  async verifyManageProgramHeadingAlignment() {
      const alignment = await this.manageProgramHeading.evaluate(element => {
          const style = window.getComputedStyle(element);
          const rect = element.getBoundingClientRect();

          return {
              textAlign: style.textAlign,
              left: rect.left,
              parentLeft: element.parentElement.getBoundingClientRect().left
          };
      });
      return alignment;
  }
  async verifyEachRowCheckboxUnchecked() {
    const count = await this.rowCheckboxes.count();
    const checkboxStates = [];
    for (let i = 0; i < count; i++) {
        const state = await this.rowCheckboxes.nth(i).getAttribute('aria-checked');
        checkboxStates.push(state);
    }
    return { count, checkboxStates };
  }
  async verifySortIconPresence() {
    const headerCount = await this.sortableHeaders.count();
    const iconCount = await this.sortIcons.count();
    const iconVisibility = [];
    for (let i = 0; i < iconCount; i++) {
        const isVisible = await this.sortIcons.nth(i).isVisible();
        iconVisibility.push(isVisible);
    }
    return {headerCount,iconCount,iconVisibility};
  }
 async verifyEditDeleteIconPresence() {
    const rows = this.page.locator('table tbody tr');
    const rowCount = await rows.count();
    const iconVisibility = [];
    for (let i = 0; i < rowCount; i++) {
        const row = rows.nth(i);
        const editButton = row.locator('#editProgram');
        const deleteButton = row.locator('#deleteProgram');
        iconVisibility.push({
            editVisible: await editButton.isVisible(),
            deleteVisible: await deleteButton.isVisible()
        });
    }
    return { rowCount, iconVisibility };
  }
  async verifyPaginationPresence() {
    const paginationText = await this.paginationInfo.textContent();
    const match = paginationText.match(
        /Showing (\d+) to (\d+) of (\d+) entries/i
    );
    let startRecord = null;
    let endRecord = null;
    let totalRecords = null;
    if (match) {
        startRecord = Number(match[1]);
        endRecord = Number(match[2]);
        totalRecords = Number(match[3]);
    }
    const paginationInfoVisible = await this.paginationInfo.isVisible();
    const paginationControlsVisible = await this.paginationControls.isVisible();
    return {
        paginationInfoVisible,
        paginationControlsVisible,
        matchFound: match !== null,
        startRecord,
        endRecord,
        totalRecords
    };
  }

  async verifyFooterMessage() {
    const footerText = await this.footerMessage.textContent();
    const match = footerText.match(/In total there are (\d+) programs/i);
    let totalPrograms = null;
    if (match) {
        totalPrograms = Number(match[1]);
    }
    const footerVisible = await this.footerMessage.isVisible();
    return {
        footerVisible,
        matchFound: match !== null,
        totalPrograms
    };
}

///////////////// ADD PROGRAM UI VALIDATION ///////////////
async VerifyProgramPageOnAddProgram() {
  await this.program.click();
  return await this.page.url();
}

////////////////////////////ADD PROGRAM FUNCTIONAL VALIDATION//////////////////////////////////////
async verifyProgramDialog() {
    await this.program.click();
    await this.addNewProgram.click();
    const dialogVisible = await this.dialog.isVisible();
    const dialogTitle = await this.dialog.locator('.p-dialog-title').textContent();
    return {
        dialogVisible,
        dialogTitle
    };
}
async clickSaveButton() {
    await this.saveButton.click();
}
async verifyMandatoryFieldValidation(Data) {
    const result = {};
    if (Data.Expectedmessage.trim() === "Program Name is required") {
        result.programNameEmpty = await this.programNameInput.evaluate(
            element => element.value === ''
        );
        result.errorVisible = await this.page.getByText(Data.Expectedmessage.trim(),
        { exact: false }).first().isVisible();
    }
    if (Data.Expectedmessage === "Status is required") {
        result.activeUnchecked = !(await this.page.locator('#Active').isChecked());
        result.inactiveUnchecked = !(await this.page.locator('#Inactive').isChecked());
        result.errorVisible = await this.page.getByText(Data.Expectedmessage,{ exact: false }).first().isVisible();
    }
    if (Data.Expectedmessage === "Enter 4–25 characters, starting with a letter. Only letters and hyphens are allowed") {
        await this.programNameInput.fill(Data.Programname);
        result.programNameValue = await this.programNameInput.inputValue();
        result.errorVisible = await this.page.getByText(
        Data.Expectedmessage,{ exact: false }).first().isVisible();
    }
    return result;
}

async enterValidProgramDetails(Data) {
    await this.programNameInput.fill(Data.Programname);
    await this.descriptionInput.fill(Data.Description);
    await this.selectStatus(Data.Status);
}
async selectStatus(status) {
  await this.dialog.locator(`p-radiobutton:has(input[id="${status}"]) .p-radiobutton-box`)
    .click();
}
async verifyMessage(message) {
    const messageLocator = this.page.getByText(message, {exact: false}).first();
    const isVisible = await messageLocator.isVisible();
    console.log("Expected message:", message);
    return isVisible;
}
async findProgramBySearch(programName) {
    console.log("Program name:", programName);
    await this.searchBox.fill(programName);
    const programRow = this.page.locator('table tbody tr').filter({
        hasText: programName
    });
    const rowCount = await programRow.count();
    return {programRow, rowCount};
}
async searchProgram(programName) {
    await this.searchBox.fill(programName);
    await this.searchBox.press('Enter');
}

async verifyProgramDetails(Data) {
    console.log("verifyProgramDetails: program name", Data.Programname);
    if (!Data.Programname) {
        throw new Error('Programname is undefined in Excel data');
    }
    const programRow = this.page.locator('table tbody tr').filter({
        has: this.page.getByText(Data.Programname, { exact: true })
    });
    const programName = await programRow.locator('td').nth(1).textContent();
    const description = await programRow.locator('td').nth(2).textContent();
    const status = await programRow.locator('td').nth(3).textContent();
    return {
        programName: programName.trim(),
        description: description.trim(),
        status: status.trim()
    };
}


//////////////////////////////////EDIT PROGRAM ////////////////////
async clickProgramEditOption(ProgramName) {
    await this.page.keyboard.press('Escape');
    const result = await this.findProgramBySearch(ProgramName);
    const programRow = result.programRow;
    await programRow.locator('#editProgram').click();
}

////////////////////////////////DELETE PROGRAM ////////////////////
async clickProgramDeleteOption(ProgramName) {
    await this.page.keyboard.press('Escape');
    const result = await this.findProgramBySearch(ProgramName);
    const programRow = result.programRow;
    await programRow.locator('#deleteProgram').click();
}


///////////////////////// SEARCH PROGRAM/////////////////////////


async verifyMultipleProgramDetailsByPartialName(partialProgramName) {
    const programRows = this.page.locator('table tbody tr').filter({
        hasText: partialProgramName });
    const count = await programRows.count();
    const programDetails = [];
    console.log('Number of matching programs:', count);
    for (let i = 0; i < count; i++) {
        const row = programRows.nth(i);
        const programName = await row.locator('td').nth(1).textContent();
        const description = await row.locator('td').nth(2).textContent();
        const status = await row.locator('td').nth(3).textContent();
        programDetails.push({
            programName: programName?.trim(),
            description: description?.trim(),
            status: status?.trim()
        });
    }
    await this.page.waitForTimeout(1000);
    return {count,
        programDetails
    };
}

///////////////////////////////MULTIPLE DELETE /////////////////////////
async selectMultiplePrograms() {
    await this.page.keyboard.press('Escape');
    const count = await this.programCheckboxes.count();
    for (let i = 0; i < count; i++) {
        const checkbox = this.programCheckboxes.nth(i);
        await checkbox.click();
    }
    const checkboxStates = [];
    for (let i = 0; i < count; i++) {
        const state = await this.programCheckboxes.nth(i)
            .getAttribute('aria-checked');
        checkboxStates.push(state);
    }
    return {count, checkboxStates};
}
async findProgramOnEveryPage(programName) {    
    while (true) {
        const row = this.page.locator('table tbody tr').filter({
            hasText: programName
        });
        // Check whether the program exists on the current page
        if (await row.count() > 0) {
            return row;
        }
        // Stop if there are no more pages
        if (!(await this.nextPageButton.isEnabled())) {
            throw new Error(`Program "${programName}" was not found on any page`);
        }
        await this.nextPageButton.click();
        await this.page.waitForTimeout(300);
    }
}

async createAndDeleteMultiplePrograms(scenario) {
    // Read all program records from Excel
    const programData = readSheet('Program').filter(
        row => row.scenario === scenario);
    this.selectedProgramNames = [];
    // Create all programs
    for (const Data of programData) {
        await this.program.click();
        await this.addNewProgram.click();
        await this.programNameInput.fill(Data.Programname);
        await this.descriptionInput.fill(Data.Description);
        await this.selectStatus(Data.Status);
        await this.saveButton.click();
    }      
    // Select all created programs
    for (const Data of programData) {
        await this.page.keyboard.press('Escape');
        if (await this.firstPageButton.isEnabled()) {
          await this.firstPageButton.click();
        }
        const row = await this.findProgramOnEveryPage(Data.Programname);
        const checkbox = row.locator(
            'div[role="checkbox"].p-checkbox-box'
        );
        await checkbox.click();
        this.selectedProgramNames.push(Data.Programname);
    }
    // Click multiple delete
    await this.multipleDeleteButton.click();   
}

async searchDeletedPrograms(scenario) {
    const programData = readSheet('Program').filter(
        row => row.scenario === scenario
    );
    for (const Data of programData) {
        await this.searchBox.fill(Data.Programname);
        await this.searchBox.press('Enter');
    }
}
async verifyDeletedProgramsNotVisible(scenario) {
    const programData = readSheet('Program').filter(
        row => row.scenario === scenario
    );
    const searchResults = [];
    for (const Data of programData) {
        await this.searchBox.fill(Data.Programname);
        const rows = this.page.locator('table tbody tr').filter({
            hasText: Data.Programname
        });
        const count = await rows.count();
        searchResults.push({programName: Data.Programname,
            rowCount: count
        });
    }
    return searchResults;
}

async verifyProgramsStillSelected() {
    const programStates = [];
    for (const programName of this.selectedProgramNames) {
        const row = this.page.locator('table tbody tr').filter({
            hasText: programName
        });
        const rowCount = await row.count();
        let checkboxState = null;
        if (rowCount === 1) {
            const checkbox = row.locator(
                'div[role="checkbox"].p-checkbox-box'
            );
            checkboxState = await checkbox.getAttribute('aria-checked');
        }
        programStates.push({programName, rowCount, checkboxState});
    }
    return programStates;
}


// ===== MOVE THE METHODS BELOW INTO ProgramPage AT FINAL MERGE =====

  async navigateToProgramPage() {
    await this.page.goto('/program');
    await this.programNameHeader.waitFor({ state: 'visible' });
  }

  async dismissOverlay() {
    if (await this.overlayBackdrop.isVisible()) await this.page.keyboard.press('Escape');
    await this.overlayBackdrop.waitFor({ state: 'hidden' });
  }

  async clickSort(header, times = 1) {
    await this.dismissOverlay();
    for (let i = 0; i < times; i++) await header.click();
  }

  async clickProgramNameSortArrow()             { await this.clickSort(this.programNameHeader); }
  async clickProgramDescriptionArrow(times = 1) { await this.clickSort(this.programDescriptionHeader, times); }
  async clickProgramStatusArrow(times = 1)      { await this.clickSort(this.programStatusHeader, times); }

  // ---------- pagination: readers ----------
  async getPaginationRange() {
    const text = await this.paginationInfo.textContent();
    const m = text.match(/Showing (\d+) to (\d+) of (\d+) entries/i);
    if (!m) throw new Error(`Unexpected pagination text: "${text}"`);
    return { start: Number(m[1]), end: Number(m[2]), total: Number(m[3]) };
  }

  async getRowTexts() {
    return this.tableRows.allInnerTexts();
  }

  async capturePageState() {
    await this.tableRows.first().waitFor({ state: 'visible' });
    await this.paginationInfo.waitFor({ state: 'visible' });
    this.pageBefore = {
      range: await this.getPaginationRange(),
      rows: await this.getRowTexts(),
      pageNumber: Number(await this.activePageNumber.innerText())
    };
  }

  // ---------- pagination: Given helpers ----------
  async captureStateOnMultiPageTable() {
    await this.capturePageState();
    const { end, total } = this.pageBefore.range;
    if (total <= end) {
      throw new Error('Precondition not met: Program table has only one page of records');
    }
  }

  async waitForPage(pageNumber) {
    await this.activePageNumber.filter({ hasText: new RegExp(`^\\s*${pageNumber}\\s*$`) })
      .waitFor({ state: 'visible' });
  }

  async goToSecondPage() {
    await this.captureStateOnMultiPageTable();
    this.firstPageRows = this.pageBefore.rows;
    const firstPageEnd = this.pageBefore.range.end;
    await this.clickNextPage();
    await this.waitForPage(2);
    await this.paginationInfo.filter({ hasText: `Showing ${firstPageEnd + 1} to` })
      .waitFor({ state: 'visible' });
    await this.capturePageState();
  }

  // ---------- pagination: actions ----------
  async clickNextPage()     { await this.dismissOverlay(); await this.nextPageButton.click(); }
  async clickPreviousPage() { await this.dismissOverlay(); await this.prevPageButton.click(); }
  async clickFirstPage()    { await this.dismissOverlay(); await this.firstPageButton.click(); }
  async clickLastPage()     { await this.dismissOverlay(); await this.lastPageButton.click(); }

  // ---------- chaining : helper methods ----------
async openAddProgramDialog() {
  await this.program.click();
  await this.addNewProgram.click();
  await this.dialog.waitFor({ state: 'visible' });
}

async enterProgramDetails(name, description, status = 'Active') {
  await this.programNameInput.fill(name);
  await this.descriptionInput.fill(description);
  await this.selectStatus(status);
}

getProgramRow(name) {
  return this.tableRows.filter({ hasText: name });
}

async deleteProgramByName(name) {
  await this.searchProgram(name);
  const row = this.getProgramRow(name).first();
  await row.waitFor({ state: 'visible' });
  await row.locator('#deleteProgram').click();
  await this.confirmDialog.waitFor({ state: 'visible' });
}

async clickConfirmButton(buttonName) {
  await this.confirmDialog
    .getByRole('button', { name: buttonName, exact: true })
    .click();
}
}