/**
 * TruthJeeves question logger: receives events from the site and appends
 * them to the "Log" sheet of the spreadsheet this script is attached to.
 * Setup steps: see apps-script/README.md.
 */
var COLUMNS = ["ts", "event", "q", "source", "type", "topic", "keyword", "match", "vid", "page", "ref", "lang", "mobile"];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = getSheet_();
    var row = COLUMNS.map(function (c) { return clean_(data[c]); });
    sheet.appendRow(row);
  } catch (err) {
    // Ignore bad requests; the site never waits on this.
  }
  return ContentService.createTextOutput("ok");
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Log");
  if (!sheet) {
    sheet = ss.insertSheet("Log");
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Keep cells short and stop anything that looks like a spreadsheet formula
// (=, +, -, @) from running inside the sheet.
function clean_(v) {
  if (v === undefined || v === null) return "";
  if (typeof v === "boolean") return v;
  var s = String(v).slice(0, 500);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}
