/*****************************************************
 * Menu.gs
 *****************************************************/

function onOpen() {

  SpreadsheetApp.getUi()

    .createMenu("📈 Nifty Momentum Screener")

    .addItem("🚀 Initial Setup", "initialSetup")

    .addSeparator()

    .addItem("⬇️ Download Full History", "downloadAllHistory")

    .addItem("🔄 Update Today's Data", "updateToday")

    .addSeparator()

    .addItem("📊 Calculate Indicators", "calculateIndicators")

    .addItem("🎯 Run Momentum Scanner", "runScanner")

    .addItem("📈 Refresh Dashboard", "refreshDashboard")

    .addSeparator()

    .addItem("📝 View Logs", "openLogs")

    .addItem("⚙️ Settings", "openSettings")

    .addToUi();

}