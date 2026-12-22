import { Given, When, Then } from '../fixtures.js';
import { expect } from '@playwright/test';
import { logger } from '../utils/logger.js';
import { getRow } from '../utils/excel-util.js';
import { chain, requireChain, uniqueLetters } from '../utils/chain.js';

const SHEET = 'Lifecycle';
const SCENARIO = 'program_batch_chain';

// ---------- Scenario 1: create program ----------
Given('Admin opens the Add New Program dialog', async ({ programPage }) => {
  await programPage.openAddProgramDialog();
});

When('Admin creates a program using the Excel lifecycle data', async ({ programPage }) => {
  const row = getRow(SHEET, SCENARIO);

  chain.programName = uniqueLetters(row.ProgramName);
  // chain.programName = row.ProgramName;
  chain.programDescription = row.ProgramDescription;
  chain.batchDigits = String(row.BatchDigits);
  chain.batchDescription = row.BatchDescription;
  chain.numberOfClasses = row.NumberOfClasses;

  logger.info(`Creating program: ${chain.programName}`);
  await programPage.enterProgramDetails(chain.programName, chain.programDescription);
  await programPage.clickSaveButton();
  await expect(programPage.dialog).toBeHidden();
});

Then('Admin should see the created program in the program list', async ({ programPage }) => {
  requireChain('programName');
  await programPage.searchProgram(chain.programName);
  await expect(programPage.getProgramRow(chain.programName).first()).toBeVisible();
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

Then('Admin should see the created batch in the batch list', async ({ batchPage }) => {
  requireChain('batchName');
  await batchPage.searchBatch(chain.batchName);
  await expect(batchPage.getBatchRow(chain.batchName).first()).toBeVisible();
});

// ---------- Scenario 3: delete batch ----------
Given('Admin is on the Batch page for the saved batch', async ({ batchPage }) => {
  requireChain('batchName');
  await batchPage.openBatchPage();
});

When('Admin deletes the saved batch and confirms', async ({ batchPage }) => {
  await batchPage.deleteBatchByName(chain.batchName);
  await batchPage.clickDeleteConfirmationButton('Yes');
});

Then('Admin should not see the saved batch in the batch list', async ({ batchPage }) => {
  await batchPage.searchBatch(chain.batchName);
  await expect(batchPage.getBatchRow(chain.batchName)).toHaveCount(0);
  logger.info(`Batch deleted: ${chain.batchName}`);
});

// ---------- Scenario 4: delete program ----------
Given('Admin is on the Program page for the saved program', async ({ programPage }) => {
  requireChain('programName');
  await programPage.navigateToProgramPage();
});

When('Admin deletes the saved program and confirms', async ({ programPage }) => {
  await programPage.deleteProgramByName(chain.programName);
  await programPage.clickConfirmButton('Yes');
});

Then('Admin should not see the saved program in the program list', async ({ programPage }) => {
  await programPage.searchProgram(chain.programName);
  await expect(programPage.getProgramRow(chain.programName)).toHaveCount(0);
  logger.info(`Program deleted: ${chain.programName}`);
});