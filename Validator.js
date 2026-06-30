/*****************************************************
 * Validator.gs
 * Version : 0.2.0
 * Author  : Jay + ChatGPT
 * Purpose : Validate downloaded historical data
 * Last Updated : 2026-06-28
 *****************************************************/

/**
 * Validate downloaded rows.
 *
 * @param {Array[]} rows
 * @returns {Boolean}
 */
function validateHistoryRows(rows) {

  if (!rows || rows.length === 0) {
    return false;
  }

  for (let i = 0; i < rows.length; i++) {

    if (rows[i].length < 7) {
      return false;
    }

    if (!rows[i][0]) {
      return false;
    }

    if (!rows[i][1]) {
      return false;
    }

  }

  return true;

}
function testValidator(){

  const rows = getHistory("RELIANCE");

  const result = validateHistoryRows(rows);

  SpreadsheetApp
    .getUi()
    .alert(result);

}