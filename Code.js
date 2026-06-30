function testProject() {

  const symbol = "RELIANCE";

  const yahoo = toYahooSymbol(symbol);

  logMessage(
    "TEST",
    symbol,
    STATUS.SUCCESS,
    "Yahoo symbol created"
  );

  SpreadsheetApp.getUi().alert(
    "Yahoo Symbol = " + yahoo
  );

}