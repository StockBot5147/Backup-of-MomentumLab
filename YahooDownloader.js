/*****************************************************
 * YahooDownloader.gs
 * Module 2.1 - Read Symbols
 *****************************************************/

/**
 * Reads all symbols from the Nifty50 sheet.
 */
function getNifty50Symbols() {

  const sheet = getSheet(SHEETS.NIFTY50);

  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    throw new Error("No symbols found in Nifty50 sheet.");
  }

  const values = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

  const symbols = [];

  values.forEach(row => {

    const symbol = row[0];

    if (symbol) {
      symbols.push(symbol.toString().trim().toUpperCase());
    }

  });

  return symbols;

}

/**
 * Test reading symbols.
 */
function testReadSymbols() {

  const symbols = getNifty50Symbols().slice(0, 50);

  SpreadsheetApp.getUi().alert(
    "Stocks Found: " +
    symbols.length +
    "\n\nFirst Stock: " +
    symbols[0] +
    "\nLast Stock: " +
    symbols[symbols.length - 1]
  );

  logMessage(
    "YahooDownloader",
    "",
    STATUS.SUCCESS,
    symbols.length + " symbols loaded."
  );

}
/**
 * Download historical data for one stock
 */
function downloadStockHistory(symbol) {

  const yahooSymbol = getYahooSymbol(symbol);

  const url =
    "https://query1.finance.yahoo.com/v8/finance/chart/" +
    yahooSymbol +
    "?range=2y&interval=1d";

  const response = UrlFetchApp.fetch(url);

  const json = JSON.parse(response.getContentText());

  const result = json.chart.result[0];

  const timestamps = result.timestamp;

  const quote = result.indicators.quote[0];

  const opens = quote.open;
  const highs = quote.high;
  const lows = quote.low;
  const closes = quote.close;
  const volumes = quote.volume;

  const sheet = getSheet(SHEETS.DATABASE);

  const rows = [];

  for (let i = 0; i < timestamps.length; i++) {

    if (closes[i] == null) continue;

    rows.push([
      new Date(timestamps[i] * 1000),
      symbol,
      opens[i],
      highs[i],
      lows[i],
      closes[i],
      volumes[i],
      "Yahoo",
      new Date()
    ]);

  }
if (validateHistoryRows(rows)) {

  batchWriteHistory(rows);

} else {

  throw new Error("Downloaded data failed validation.");

}
  sheet.getRange(
    sheet.getLastRow() + 1,
    1,
    rows.length,
    rows[0].length
  ).setValues(rows);

  logMessage(
    "Downloader",
    symbol,
    STATUS.SUCCESS,
    rows.length + " rows downloaded."
  );

}
function testDownloadReliance() {

  downloadStockHistory("RELIANCE");

  Logger.log("RELIANCE downloaded successfully.");

}
/**
 * Check if a symbol already exists in Historical Database.
 */
function symbolExists(symbol) {

  const sheet = getSheet(SHEETS.DATABASE);

  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) return false;

  const symbols = sheet.getRange(2, 2, lastRow - 1, 1).getValues();

  return symbols.some(row => row[0] === symbol);

}

/**
 * Clears all historical data but keeps the header row.
 */
function clearHistoricalDatabase() {

  const sheet = getSheet(SHEETS.DATABASE);

  const lastRow = sheet.getLastRow();

  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
  }

}
/**
 * Download historical data for all Nifty50 stocks.
 */
function downloadAllHistory() {

  const symbols = getNifty50Symbols();

  let success = 0;
  let failed = 0;

  for (let i = 0; i < symbols.length; i++) {

    const symbol = symbols[i];

    try {

      if (symbolExists(symbol)) {

        logMessage(
          "Downloader",
          symbol,
          STATUS.INFO,
          "Already exists. Skipped."
        );

        continue;

      }

      downloadStockHistory(symbol);

      success++;

      logMessage(
        "Downloader",
        symbol,
        STATUS.SUCCESS,
        "[" + (i + 1) + "/" + symbols.length + "] Downloaded"
      );

      Utilities.sleep(500);

    } catch (e) {

      failed++;

      logMessage(
        "Downloader",
        symbol,
        STATUS.ERROR,
        e.toString()
      );

    }

  }

  SpreadsheetApp.getUi().alert(
    "Completed!\n\n" +
    "Downloaded : " + success +
    "\nFailed : " + failed
  );

}