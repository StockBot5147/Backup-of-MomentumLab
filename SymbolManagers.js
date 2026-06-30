/*****************************************************
 * SymbolManager.gs
 * Version : 0.2.0
 * Purpose : Manage stock symbol conversions
 *****************************************************/

/**
 * Manual Yahoo symbol overrides.
 * Key = NSE Symbol
 * Value = Yahoo Symbol
 */
const SYMBOL_MAP = {

  // Example:
  // "ABC": "ABC.NS"

};

/**
 * Normalize NSE symbol.
 */
function normalizeSymbol(symbol) {

  if (!symbol)
    throw new Error("Empty symbol.");

  return symbol
    .toString()
    .trim()
    .toUpperCase();

}

/**
 * Convert NSE symbol to Yahoo symbol.
 */
function getYahooSymbol(symbol) {

  symbol = normalizeSymbol(symbol);

  if (SYMBOL_MAP[symbol]) {

    return SYMBOL_MAP[symbol];

  }

  return symbol + getSetting("Exchange Suffix");

}

/**
 * Validate symbol format.
 */
function validateSymbol(symbol) {

  symbol = normalizeSymbol(symbol);

  if (symbol.length < 2)
    return false;

  return true;

}