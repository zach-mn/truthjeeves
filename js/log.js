/*
 * Anonymous event logging -> Google Sheet (via Apps Script).
 * Logs: the question, what the engine made of it, and an anonymous random
 * visitor id. No names, emails or IP addresses (Apps Script can't see IPs).
 */
(function () {
  var cfg = window.TJ_CONFIG || {};

  function visitorId() {
    try {
      var id = localStorage.getItem("tj_vid");
      if (!id) {
        id = Math.random().toString(36).slice(2, 10);
        localStorage.setItem("tj_vid", id);
      }
      return id;
    } catch (e) { return "nostorage"; }
  }

  window.tjLog = function (event, data) {
    if (!cfg.LOG_ENDPOINT) return;
    var payload = Object.assign({
      event: event,
      ts: new Date().toISOString(),
      vid: visitorId(),
      page: location.pathname,
      ref: document.referrer ? new URL(document.referrer).hostname : "",
      lang: navigator.language || "",
      mobile: /Mobi|Android/i.test(navigator.userAgent),
    }, data || {});
    try {
      // text/plain + no-cors = a "simple" request, so no CORS preflight to Apps Script.
      fetch(cfg.LOG_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      }).catch(function () {});
    } catch (e) { /* never break the page over logging */ }
  };

  // One row per page load, so the sheet counts real visits.
  window.tjLog("pageview");
})();
