/*
 * A synthesized dial-up modem handshake (no audio files needed).
 * tjSound.dialup() returns how long the sound lasts, in ms.
 */
(function () {
  var ctx = null;
  var KEY = "tj_muted";

  function muted() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function setMuted(m) { try { localStorage.setItem(KEY, m ? "1" : "0"); } catch (e) {} }

  function tone(freqs, start, dur, gain, type) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.01);
    g.gain.setValueAtTime(gain, start + dur - 0.02);
    g.gain.linearRampToValueAtTime(0, start + dur);
    g.connect(ctx.destination);
    freqs.forEach(function (f) {
      var o = ctx.createOscillator();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f, start);
      o.connect(g);
      o.start(start);
      o.stop(start + dur);
    });
    return g;
  }

  function noise(start, dur, gain, freq) {
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = freq; bp.Q.value = 0.8;
    var g = ctx.createGain();
    g.gain.setValueAtTime(gain, start);
    g.gain.linearRampToValueAtTime(0, start + dur);
    src.connect(bp); bp.connect(g); g.connect(ctx.destination);
    src.start(start); src.stop(start + dur);
  }

  // DTMF digits for 1-800-TREMENDOUS-ish
  var DTMF = { 1: [697, 1209], 8: [852, 1336], 0: [941, 1336], 7: [852, 1209], 3: [697, 1477], 6: [770, 1477] };

  function dialup() {
    if (muted()) return 0;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
    } catch (e) { return 0; }
    var t = ctx.currentTime + 0.05, v = 0.06;
    "18008736".split("").forEach(function (d, i) { tone(DTMF[d], t + i * 0.11, 0.08, v); });
    t += 0.95;
    tone([2100], t, 0.35, v);                           // answer tone
    tone([1300, 2100], t + 0.38, 0.25, v * 0.8, "square"); // handshake chirp
    for (var i = 0; i < 6; i++) {                       // the famous screech
      tone([980 + Math.random() * 1400], t + 0.65 + i * 0.07, 0.07, v * 0.6, "sawtooth");
    }
    noise(t + 0.65, 0.75, v * 2.5, 1800);
    return 2300;
  }

  window.tjSound = {
    dialup: dialup,
    muted: muted,
    toggle: function () { setMuted(!muted()); return muted(); },
  };
})();
