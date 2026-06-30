/*****************************************************
 * DataEngine.gs
 * Version : 0.2.0
 * Author  : Jay + ChatGPT
 * Purpose : Main Data Engine
 *****************************************************/

/**
 * Run the Data Engine.
 */
function runDataEngine() {

  Logger.log("==================================");
  Logger.log("MomentumLab Data Engine Started");
  Logger.log("==================================");

  buildDownloadQueue();

  Logger.log("Download Queue Ready.");

  Logger.log("Data Engine Finished.");

}
function testDataEngine(){

  runDataEngine();

}