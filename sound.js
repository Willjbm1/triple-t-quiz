/* Plays your step.mp3 and jumpscare.mp3, or a plain stand-in if one is
   missing. Also makes the low hum and heartbeat in the background. */
(function () {
  "use strict";

  var ctx = null, master = null, hum = null, boost = null, blast = null, blasting = null;
  var muted = false, tension = 0, loops = null;
  var files = { step: load("assets/step.mp3?v=7"), jumpscare: load("assets/jumpscare.mp3?v=7") };
  files.jumpscare.audio.loop = true;

  function load(path) {
    var file = { audio: new Audio(), state: "loading", onchange: null };
    function set(state) {
      if (file.state === state || file.state === "missing") { return; }
      file.state = state;
      if (file.onchange) { file.onchange(); }
    }
    file.audio.preload = "auto";
    file.audio.addEventListener("canplay", function () { set("found"); });
    file.audio.addEventListener("error", function () { set("missing"); });
    file.audio.src = path;
    return file;
  }

  // Browsers only allow sound after a click, so the Start button calls this.
  function unlock() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { return; }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(ctx.destination);
      // Online, make jumpscare.mp3 louder. Browsers don't allow this for a double-clicked file.
      if (/^http/.test(location.protocol)) {
        var limit = ctx.createDynamicsCompressor();
        boost = ctx.createGain();
        ctx.createMediaElementSource(files.jumpscare.audio).connect(boost);
        boost.connect(limit); limit.connect(ctx.destination);
      }
      // Starting and stopping it during a click lets phones play it later without one.
      files.jumpscare.audio.muted = true;
      var p = files.jumpscare.audio.play();
      if (p) { p.catch(function () {}); }
      files.jumpscare.audio.pause();
      if (window.BLAST) {
        var bytes = Uint8Array.from(atob(window.BLAST), function (c) { return c.charCodeAt(0); });
        ctx.decodeAudioData(bytes.buffer, function (sound) { blast = sound; }, function () {});
      }
    }
    if (ctx.state === "suspended") { ctx.resume(); }
  }

  function tone(freq, endFreq, length, volume, type) {
    if (!ctx) { return; }
    var t = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(endFreq, t + length);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain); gain.connect(master);
    osc.start(t); osc.stop(t + length + 0.05);
  }

  function setVolume(name, volume) {
    if (name === "jumpscare" && boost) { boost.gain.value = volume * 1.8; }
    else { files[name].audio.volume = volume; }
  }

  function play(name, volume, standIn) {
    var file = files[name];
    if (file.state === "missing") { standIn(); return; }
    setVolume(name, volume);
    file.audio.muted = muted;
    file.audio.currentTime = 0;
    var p = file.audio.play();
    if (p) {
      p.catch(function (err) {
        if (err.name !== "AbortError") { standIn(); }   // AbortError: we stopped it ourselves
      });
    }
  }

  function step(loud) {
    var volume = Math.min(1, 0.25 + tension * 0.6 + (loud ? 0.15 : 0));
    // Don't cut off a long step.mp3 that is still playing, unless he just moved.
    if (!loud && !files.step.audio.paused && !files.step.audio.ended) { return; }
    play("step", volume, function () { tone(95, 38, 0.22, volume * 0.8, "sine"); });
  }

  function jumpscare() {
    stopAmbience();
    files.step.audio.pause();
    files.jumpscare.audio.pause();            // sudden silence, then slam() when he lunges
  }

  // The hit when he lunges: the bass-boosted blast, or a plain boom if it is missing.
  function slam() {
    if (!ctx || !blast) { boom(); return; }
    blasting = ctx.createBufferSource();
    blasting.buffer = blast; blasting.connect(master); blasting.start();
  }

  function boom() {
    if (!ctx) { return; }
    var t = ctx.currentTime, length = 1.5, buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
    var data = buffer.getChannelData(0), i;
    for (i = 0; i < data.length; i++) { data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3); }
    var noise = ctx.createBufferSource(), gain = ctx.createGain();
    noise.buffer = buffer; gain.gain.value = 0.3;
    noise.connect(gain); gain.connect(master); noise.start(t);
    tone(120, 28, 1.4, 0.6, "sine");
  }

  function heartbeat() {
    tone(62, 40, 0.16, 0.12 + tension * 0.45, "sine");
    window.setTimeout(function () { if (loops) { tone(54, 36, 0.18, 0.08 + tension * 0.35, "sine"); } }, 190);
  }

  function startAmbience() {
    stopAmbience();
    loops = {};
    if (ctx) {
      hum = { gain: ctx.createGain(), oscs: [] };
      hum.gain.gain.value = 0.0001;
      hum.gain.connect(master);
      [50, 53.3, 100.7].forEach(function (f) {
        var o = ctx.createOscillator();
        o.type = f > 90 ? "triangle" : "sine"; o.frequency.value = f;
        o.connect(hum.gain); o.start(); hum.oscs.push(o);
      });
    }
    play("jumpscare", 0.22, function () {});    // loops quietly behind the whole round
    setTension(0);
    (function beat() {
      heartbeat();
      loops.beat = window.setTimeout(beat, 1500 - tension * 950);
    })();
    (function walk() {
      loops.walk = window.setTimeout(function () { step(false); walk(); }, 5200 - tension * 3600);
    })();
  }

  function stopAmbience() {
    if (loops) { window.clearTimeout(loops.beat); window.clearTimeout(loops.walk); loops = null; }
    if (hum) { hum.oscs.forEach(function (o) { o.stop(); }); hum.gain.disconnect(); hum = null; }
  }

  function stopAll() {
    if (blasting) { blasting.stop(); blasting = null; }
    stopAmbience();
    files.step.audio.pause();
    files.jumpscare.audio.pause();
  }

  // 0 = far away, 1 = right in front of you
  function setTension(value) {
    tension = value;
    setVolume("jumpscare", 0.22 + value * 0.38);
    if (hum) { hum.gain.gain.setTargetAtTime(0.05 + value * 0.16, ctx.currentTime, 0.6); }
  }

  function setMuted(value) {
    muted = value;
    if (master) { master.gain.value = muted ? 0 : 1; }
    files.step.audio.muted = muted;
    files.jumpscare.audio.muted = muted;
  }

  window.Sound = {
    files: files, unlock: unlock, step: step, jumpscare: jumpscare, slam: slam, startAmbience: startAmbience,
    stopAmbience: stopAmbience, stopAll: stopAll, setTension: setTension, setMuted: setMuted,
    right: function () { tone(520, 780, 0.18, 0.12, "triangle"); }
  };
})();
