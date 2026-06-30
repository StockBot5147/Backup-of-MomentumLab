/*****************************************************
 * RetryManager.gs
 * Version : 0.2.0
 * Author  : Jay + ChatGPT
 * Purpose : Manage retry attempts for downloads
 * Last Updated : 2026-06-29
 *****************************************************/

/**
 * Returns the maximum retry attempts.
 */
function getMaxRetries() {

  const value = Number(getSetting("Max Retry Attempts"));

  return isNaN(value) ? 3 : value;

}

/**
 * Returns true if another retry is allowed.
 *
 * @param {number} attempts
 */
function canRetry(attempts) {

  return attempts < getMaxRetries();

}

/**
 * Returns the next retry count.
 *
 * @param {number} attempts
 */
function nextRetry(attempts) {

  return Number(attempts) + 1;

}
function testRetryManager() {

  const retries = 2;

  Logger.log("Can Retry: " + canRetry(retries));
  Logger.log("Next Attempt: " + nextRetry(retries));
  Logger.log("Maximum: " + getMaxRetries());

}