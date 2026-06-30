/*****************************************************
 * QueueManager.gs
 * Version : 0.2.0
 * Purpose : Manage download queue
 *****************************************************/

/**
 * Build a fresh download queue from Nifty50 sheet.
 */
function buildDownloadQueue() {

  const universe = getSheet(SHEETS.NIFTY50);
  const queue = getSheet(SHEETS.QUEUE);

  // Clear old queue (keep header)
  if (queue.getLastRow() > 1) {
    queue.getRange(2, 1,
      queue.getLastRow() - 1,
      queue.getLastColumn()).clearContent();
  }

  const symbols = universe.getRange(
    2,
    1,
    universe.getLastRow() - 1,
    1
  ).getValues();

  const rows = [];

  symbols.forEach(function(row){

    const symbol = normalizeSymbol(row[0]);

    if (!symbol) return;

    rows.push([
      symbol,
      getYahooSymbol(symbol),
      "Pending",
      0,
      "",
      ""
    ]);

  });

  if(rows.length){

    queue.getRange(
      2,
      1,
      rows.length,
      rows[0].length
    ).setValues(rows);

  }

  logMessage(
    "QueueManager",
    "",
    STATUS.SUCCESS,
    rows.length + " stocks added to queue."
  );

}
function testBuildQueue(){

  buildDownloadQueue();

  SpreadsheetApp
    .getUi()
    .alert("Download Queue created.");

}
/**
 * Returns the next pending symbol from the queue.
 */
function getNextPendingSymbol() {

  const sheet = getSheet(SHEETS.QUEUE);

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) return null;

  const values = sheet.getRange(2, 1, lastRow - 1, 3).getValues();

  for (let i = 0; i < values.length; i++) {

    if (values[i][2] === "Pending") {

      return values[i][0];

    }

  }

  return null;

}
function testGetNextPendingSymbol() {

  Logger.log(getNextPendingSymbol());

}