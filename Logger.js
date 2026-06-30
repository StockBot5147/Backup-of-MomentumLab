/*****************************************************
 * Logger.gs
 *****************************************************/

function logMessage(module, symbol, status, message) {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheet = ss.getSheetByName(SHEETS.LOGS);

  sheet.appendRow([

    new Date(),

    module,

    symbol,

    status,

    message

  ]);

}