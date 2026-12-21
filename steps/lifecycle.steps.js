import { Given, When, Then } from '../fixtures.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';
import { getRow } from '../utils/excel-util.js';
import { chain, requireChain, uniqueLetters } from '../utils/chain.js';

const SHEET = 'Lifecycle';
const SCENARIO = 'program_batch_chain';

// ---------- Scenario 1: create program ----------
Given('Admin opens the Add New Program dialog', async ({ programPage1 }) => {
  await programPage1.openAddProgramDialog();
});

When('Admin creates a program using the Excel lifecycle data', async ({ programPage1 }) => {
  const row = getRow(SHEET, SCENARIO);

  chain.programName = uniqueLetters(row.ProgramName);
  chain.programDescription = row.ProgramDescription;
  chain.batchDigits = String(row.BatchDigits);
  chain.batchDescription = row.BatchDescription;
  chain.numberOfClasses = row.NumberOfClasses;

  logger.info(`Creating program: ${chain.programName}`);
  await programPage1.enterProgramDetails(chain.programName, chain.programDescription);
  await programPage1.clickSaveButton();
  await expect(programPage1.dialog).toBeHidden();
});

Then('Admin should see the created program in the program list', async ({ programPage1 }) => {
  requireChain('programName');
  await programPage1.searchProgram(chain.programName);
  await expect(programPage1.getProgramRow(chain.programName).first()).toBeVisible();
});

// ---------- Scenario 2: create batch ----------
When('Admin creates a batch using the saved program name and Excel digits', async ({ batchPage }) => {
  requireChain('programName', 'batchDigits');
  chain.batchName = `${chain.programName}_${chain.batchDigits}`;

  logger.info(`Creating batch: ${chain.batchName}`);
  await batchPage.createBatch({
    ProgramName: chain.programName,
    BatchName: chain.batchName,
    Description: chain.batchDescription,
    NumberOfClasses: chain.numberOfClasses,
  });
});

Then('Admin should see the created batch in the batch list', async ({ batchSubuPage }) => {
  requireChain('batchName');
  await batchSubuPage.searchBatch(chain.batchName);
  await expect(batchSubuPage.getBatchRow(chain.batchName).first()).toBeVisible();
});

// ---------- Scenario 3: delete batch ----------
Given('Admin is on the Batch page for the saved batch', async ({ batchSubuPage }) => {
  requireChain('batchName');
  await batchSubuPage.openBatchPage();
});

When('Admin deletes the saved batch and confirms', async ({ batchSubuPage }) => {
  await batchSubuPage.deleteBatchByName(chain.batchName);
  await batchSubuPage.clickDeleteConfirmationButton('Yes');
});

Then('Admin should not see the saved batch in the batch list', async ({ batchSubuPage }) => {
  await batchSubuPage.searchBatch(chain.batchName);
  await expect(batchSubuPage.getBatchRow(chain.batchName)).toHaveCount(0);
  logger.info(`Batch deleted: ${chain.batchName}`);
});

// ---------- Scenario 4: delete program ----------
Given('Admin is on the Program page for the saved program', async ({ programPage1 }) => {
  requireChain('programName');
  await programPage1.navigateToProgramPage();
});

When('Admin deletes the saved program and confirms', async ({ programPage1 }) => {
  await programPage1.deleteProgramByName(chain.programName);
  await programPage1.clickConfirmButton('Yes');
});

Then('Admin should not see the saved program in the program list', async ({ programPage1 }) => {
  await programPage1.searchProgram(chain.programName);
  await expect(programPage1.getProgramRow(chain.programName)).toHaveCount(0);
  logger.info(`Program deleted: ${chain.programName}`);
});