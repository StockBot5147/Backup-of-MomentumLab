/*****************************************************
 * BatchWriter.gs
 * Version : 0.2.0
 * Author  : Jay + ChatGPT
 * Purpose : Centralized writing to Historical Database
 * Last Updated : 2026-06-28
 *****************************************************/

/**
 * Write multiple rows to Historical Database.
 *
 * @param {Array[]} rows
 */
function batchWriteHistory(rows) {

  if (!rows || rows.length === 0) {
    return;
  }

  const sheet = getSheet(SHEETS.DATABASE);

  const startRow = sheet.getLastRow() + 1;

  sheet.getRange(
    startRow,
    1,
    rows.length,
    rows[0].length
  ).setValues(rows);

}
function testBatchWriter(){

  const rows = [

    [
      new Date(),
      "TEST",
      100,
      101,
      99,
      100,
      50000,
      "Unit Test",
      new Date()
    ]

  ];

  batchWriteHistory(rows);

  SpreadsheetApp
    .getUi()
    .alert("Batch Writer working.");

}
