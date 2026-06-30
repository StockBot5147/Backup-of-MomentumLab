/*****************************************************
 * HistoryManager.gs
 * Version : 0.2.0
 * Author  : Jay + ChatGPT
 * Purpose : Historical Database helper functions
 * Last Updated : 2026-06-28
 *****************************************************/

/**
 * Returns all rows for a stock.
 *
 * @param {string} symbol
 * @returns {Array[]}
 */
function getHistory(symbol) {

  symbol = normalizeSymbol(symbol);

  const sheet = getSheet(SHEETS.DATABASE);

  const values = sheet.getDataRange().getValues();

  const rows = [];

  for (let i = 1; i < values.length; i++) {

    if (normalizeSymbol(values[i][1]) === symbol) {

      rows.push(values[i]);

    }

  }

  return rows;

}

/**
 * Returns true if history exists.
 */
function historyExists(symbol){

  return getHistory(symbol).length > 0;

}
function testHistoryManager(){

  const exists = historyExists("RELIANCE");

  SpreadsheetApp
    .getUi()
    .alert("History Exists: " + exists);

}