import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';
import { logger } from './logger.js';

const FILE = path.resolve('test-data/Team02_Automation_Avengers_test_data.xlsx');
let workbook;

function getWorkbook() {
  if (!workbook) {
    if (!fs.existsSync(FILE)) {
      logger.error(`Excel file not found: ${FILE}`);
      throw new Error(`Excel file not found: ${FILE}`);
    }
    logger.info(`Loading Excel workbook: ${FILE}`);
    workbook = XLSX.read(fs.readFileSync(FILE), { type: 'buffer' });
    logger.debug(`Workbook sheets: ${workbook.SheetNames.join(', ')}`);
  }
  return workbook;
}

export function readSheet(sheetName) {
  const sheet = getWorkbook().Sheets[sheetName];
  if (!sheet) {
    logger.error(`Sheet "${sheetName}" not found. Available: ${getWorkbook().SheetNames.join(', ')}`);
    throw new Error(`Sheet "${sheetName}" not found in ${FILE}`);
  }
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  logger.debug(`Read ${rows.length} rows from sheet "${sheetName}"`);
  return rows;
}

export function getRow(sheetName, scenario) {
  logger.info(`Reading test data: sheet="${sheetName}", scenario="${scenario}"`);
  const rows = readSheet(sheetName);
  const row = rows.find((r) => String(r.scenario).trim() === scenario);
  if (!row) {
    const known = rows.map((r) => String(r.scenario).trim()).join(', ');
    logger.error(`Scenario "${scenario}" not found in sheet "${sheetName}". Known scenarios: ${known}`);
    throw new Error(`Scenario "${scenario}" not found in sheet "${sheetName}"`);
  }
  const cleaned = Object.fromEntries(
    Object.entries(row).map(([key, value]) => [
      key.trim(),
      typeof value === 'string' ? value.trim() : value,
    ])
  );
  logger.debug(`Row found for "${scenario}": columns = ${Object.keys(cleaned).join(', ')}`);
  return cleaned;
}