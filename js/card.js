/* Share card: draws a 1200x630 image of the question and answer. */
(function () {
  var W = 1200, H = 630;
  var SERIF = '"Times New Roman", Times, Georgia, serif';
  var mascot = new Image();
  mascot.src = "img/butler.svg";

  function wrap(ctx, text, maxW) {
    var words = text.split(/\s+/), lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  // Fit as many whole sentences as possible into the box, shrinking the font
  // down to a minimum before cutting sentences off.
  function fitAnswer(ctx, text, maxW, maxH) {
    var sentences = text.replace(/\n+/g, " ").match(/[^.!?]+[.!?]+['’"”]?\s*|.+$/g) || [text];
    for (var size = 30; size >= 21; size -= 1) {
      ctx.font = size + "px " + SERIF;
      var lh = size * 1.3, maxLines = Math.floor(maxH / lh);
      for (var n = sentences.length; n >= 1; n--) {
        var t = sentences.slice(0, n).join("").trim() + (n < sentences.length ? " …" : "");
        var lines = wrap(ctx, t, maxW);
        if (lines.length <= maxLines && (n === sentences.length || size === 21 || n >= 4)) {
          return { size: size, lh: lh, lines: lines };
        }
      }
    }
    ctx.font = "21px " + SERIF;
    return { size: 21, lh: 27, lines: wrap(ctx, sentences[0], maxW).slice(0, Math.floor(maxH / 27)) };
  }

  function draw(canvas, a) {
    var ctx = canvas.getContext("2d");
    canvas.width = W; canvas.height = H;

    ctx.fillStyle = "#fffaea"; ctx.fillRect(0, 0, W, H);

    // header band
    ctx.fillStyle = "#7a1414"; ctx.fillRect(0, 0, W, 96);
    ctx.fillStyle = "#c9a13b"; ctx.fillRect(0, 96, W, 6);
    ctx.font = "bold italic 58px " + SERIF;
    ctx.fillStyle = "#fff"; ctx.fillText("Truth", 40, 68);
    var tw = ctx.measureText("Truth").width;
    ctx.fillStyle = "#c9a13b"; ctx.fillText("Jeeves", 40 + tw, 68);
    ctx.fillStyle = "#fff"; ctx.fillText("!", 40 + tw + ctx.measureText("Jeeves").width, 68);
    ctx.font = "bold 26px " + SERIF; ctx.fillStyle = "#f3e3b0"; ctx.textAlign = "right";
    ctx.fillText("★★★★★  The best answer. Maybe ever.", W - 40, 62);
    ctx.textAlign = "left";

    // mascot
    var textW = W - 80;
    if (mascot.complete && mascot.naturalWidth) {
      ctx.drawImage(mascot, W - 235, H - 48 - 215, 200, 215);
      textW = W - 80 - 215;
    }

    // question
    ctx.font = "bold italic 34px " + SERIF;
    ctx.fillStyle = "#7a1414";
    var qLines = wrap(ctx, "Q: " + a.question, W - 80).slice(0, 2);
    var y = 148;
    qLines.forEach(function (l) { ctx.fillText(l, 40, y); y += 42; });

    // answer
    y += 6;
    var box = fitAnswer(ctx, a.text, textW, H - 70 - y);
    ctx.font = box.size + "px " + SERIF; ctx.fillStyle = "#111";
    box.lines.forEach(function (l) { y += box.lh; ctx.fillText(l, 40, y - box.lh * 0.25); });

    // footer
    ctx.fillStyle = "#c9a13b"; ctx.fillRect(0, H - 48, W, 48);
    ctx.font = "bold 24px " + SERIF; ctx.fillStyle = "#3a2800";
    ctx.fillText("Ask your own at truthjeeves.com", 40, H - 16);
    ctx.textAlign = "right"; ctx.font = "18px " + SERIF;
    ctx.fillText("PARODY — not real quotes", W - 40, H - 17);
    ctx.textAlign = "left";
  }

  function toBlob(canvas) {
    return new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
  }

  window.tjCard = { draw: draw, toBlob: toBlob, ready: new Promise(function (r) { mascot.onload = r; mascot.onerror = r; if (mascot.complete) r(); }) };
})();
