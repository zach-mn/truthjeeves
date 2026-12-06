/* Shared header + footer for every page. */
(function () {
  var top = document.getElementById("tj-top");
  var bottom = document.getElementById("tj-bottom");

  if (top) {
    top.outerHTML =
      '<nav class="topnav">' +
        '<a href="./">Home</a>' +
        '<a href="halloffame.html">Hall of Fame</a>' +
        '<a href="./#keyhole">Peek Through the Keyhole</a>' +
        '<a href="about.html">About</a>' +
        '<span class="spacer"></span>' +
        '<button type="button" class="sound-toggle" id="sound-toggle"></button>' +
      "</nav>";
    var btn = document.getElementById("sound-toggle");
    var label = function () {
      var m = window.tjSound && window.tjSound.muted();
      btn.textContent = m ? "🔇 Modem sound: OFF" : "🔊 Modem sound: ON";
      btn.setAttribute("aria-pressed", m ? "false" : "true");
    };
    btn.addEventListener("click", function () { window.tjSound && window.tjSound.toggle(); label(); });
    label();
  }

  if (bottom) {
    // A visitor counter that only goes up. Like the crowds.
    var visitors = 1776000 + Math.floor((Date.now() - Date.UTC(2026, 11, 1)) / 4000);
    var digits = String(visitors).padStart(9, "0").split("").map(function (d) { return "<span>" + d + "</span>"; }).join("");
    bottom.outerHTML =
      '<footer class="footer">' +
        '<div class="counter-wrap">You are visitor number <span class="counter" aria-label="' + visitors + '">' + digits + "</span><br>" +
        '<span class="tiny">The biggest crowd in the history of the internet. Not even close.</span></div>' +
        '<div class="badges">' +
          '<span class="badge badge-ns"><b>Netscape Now!</b>Best viewed in Navigator 4.0</span>' +
          '<span class="badge badge-gold"><b>800 x 600</b>Very beautiful resolution</span>' +
          '<span class="badge badge-ns"><b>Y2K READY</b>Totally ready. The most ready.</span>' +
        "</div>" +
        '<p class="disclaimer"><b>TruthJeeves is a parody.</b> Answers are generated automatically for comedy. They are not real quotes and are not affiliated with or endorsed by Donald Trump, Truth Social, Ask Jeeves or Ask.com. Do not take advice from a butler.</p>' +
        '<p class="disclaimer tiny">Questions you ask are saved anonymously so we can find the funniest ones for the Hall of Fame. Please don\'t type anything private.</p>' +
        '<p class="tiny">&copy; 1998&ndash;' + new Date().getFullYear() + ' TruthJeeves. All rights reserved. The best rights.</p>' +
      "</footer>";
  }
})();
