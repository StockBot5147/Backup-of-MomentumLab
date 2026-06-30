/*****************************************************
 * Utils.gs
 * Common utility functions
 *****************************************************/

/**
 * Returns the active spreadsheet.
 */
function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Returns a sheet by its configured name.
 */
function getSheet(sheetName) {
  const sheet = getSpreadsheet().getSheetByName(sheetName);

  if (!sheet) {
    throw new Error("Sheet not found: " + sheetName);
  }

  return sheet;
}

/**
 * Reads a value from the Settings sheet.
 */
/**
 * Returns a setting by its name.
 * Example:
 * getSetting("Exchange Suffix")
 */
function getSetting(settingName) {

  const sheet = getSheet(SHEETS.SETTINGS);

  const values = sheet.getRange(1, 1, sheet.getLastRow(), 2).getValues();

  for (let i = 0; i < values.length; i++) {

    if (values[i][0] == settingName) {

      return values[i][1];

    }

  }

  throw new Error("Setting not found: " + settingName);

}

/**
 * Pause execution.
 */
function sleep(ms) {
  Utilities.sleep(ms);
}

/**
 * Convert NSE symbol to Yahoo Finance symbol.
 *
 * Example:
 * RELIANCE → RELIANCE.NS
 */
/**
 * Convert NSE symbol to Yahoo Finance symbol.
 */
function toYahooSymbol(symbol) {

  if (!symbol) {
    throw new Error("Symbol cannot be empty.");
  }

  const suffix = getSetting("Exchange Suffix");

  return symbol
    .toString()
    .trim()
    .toUpperCase() + suffix;

}