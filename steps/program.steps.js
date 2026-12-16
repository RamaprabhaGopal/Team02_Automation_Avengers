import { Given, When, Then } from '../fixtures.js';
import { getRow } from '../utils/excel-util.js';

Given('Admin is on Program details dialog box', async ({ programPage }) => {
  await programPage.openAddProgram();
});

When('Admin enter valid details for mandatory fields and Click on save button',
  async ({ programPage }) => {
    const d = getRow('Program', 'valid');
    await programPage.fillAndSave(d.ProgramName, d.Description, 'Active');
  }
);

Then('Admin gets message {string}', async ({ programPage }, message) => {
  await programPage.expectMessage(message);
});