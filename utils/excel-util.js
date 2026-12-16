import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';

const FILE = path.resolve('test-data/Team02_Automation_Avengers_test_data.xlsx');
let workbook;

function getWorkbook() {
  if (!workbook) {
    if (!fs.existsSync(FILE)) {
      throw new Error(`Excel file not found: ${FILE}`);
    }
    workbook = XLSX.read(fs.readFileSync(FILE), { type: 'buffer' });
  }
  return workbook;
}

export function readSheet(sheetName) {
  const sheet = getWorkbook().Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${FILE}`);
  }
  return XLSX.utils.sheet_to_json(sheet, { defval: '' });
}

export function getRow(sheetName, scenario) {
  const row = readSheet(sheetName).find(
    (r) => String(r.scenario).trim() === scenario
  );
  if (!row) {
    throw new Error(`Scenario "${scenario}" not found in sheet "${sheetName}"`);
  }
  return Object.fromEntries(
    Object.entries(row).map(([key, value]) => [
      key.trim(),
      typeof value === 'string' ? value.trim() : value,
    ])
  );
}