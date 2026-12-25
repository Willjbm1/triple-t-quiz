/* Draws the hallway and puts your chaser.png in it. */
(function () {
  "use strict";

  var canvas = document.getElementById("hall"), g = canvas.getContext("2d");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var HORIZON = 0.36;                       // height of the vanishing point on screen
  // Doorways as [near edge, far edge]. He peeks out of a closer one after each wrong answer.
  var DOORS = [[6.6, 8], [4.1, 5], [2.5, 3.05], [1.5, 1.85], [1.06, 1.27]];
  var LAMPS = [1.35, 2.1, 3.2, 4.8, 7.2, 10.5];
  var last = 0, W = 0, H = 0, wrong = 0, stage = 0, peek = 0;
  var chaser = { image: new Image(), state: "loading", onchange: null };
  var sprite = document.createElement("canvas"), sg = sprite.getContext("2d");

  chaser.image.onload = function () { chaser.state = "found"; changed(); };
  chaser.image.onerror = function () { chaser.state = "missing"; changed(); };
  chaser.image.src = "assets/chaser.png";
  function changed() { if (chaser.onchange) { chaser.onchange(); } }

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(performance.now());
  }

  // Corners of the hallway at depth z (z = 1 is the edge of the screen).
  function slice(z) {
    var cx = W / 2, cy = H * HORIZON, half = Math.max(W * 0.5, H * 0.55) / z;
    return { l: cx - half, r: cx + half, t: cy - H * HORIZON / z, b: cy + H * (1 - HORIZON) / z };
  }

  function quad(color, x1, y1, x2, y2, x3, y3, x4, y4) {
    g.fillStyle = color;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.lineTo(x4, y4); g.closePath(); g.fill();
    g.strokeStyle = color; g.lineWidth = 1; g.stroke();   // hides hairline gaps between pieces
  }

  // Slow uneven wobble plus a soft dip every few seconds. No hard on/off flashes.
  function lampLevel(i, t) {
    var fear = wrong / 4, level = 0.95 - fear * 0.28;
    if (calm.matches) { return level; }
    var s = t / 1000;
    level += 0.05 * Math.sin(s * 2.1 + i * 1.7) + 0.04 * Math.sin(s * 3.7 + i * 4.1);
    var period = 5.5 - fear * 2 + i * 0.7, phase = (s + i * 2.3) % period;
    if (phase < 0.9) { level -= (0.3 + fear * 0.25) * Math.sin(phase / 0.9 * Math.PI); }
    return Math.max(0.12, level);
  }

  function shade(r, gr, b, light) {
    return "rgb(" + Math.round(r * light) + "," + Math.round(gr * light) + "," + Math.round(b * light) + ")";
  }

  function draw(t) {
    var levels = LAMPS.map(function (_, i) { return lampLevel(i, t); });
    function lightAt(z) {
      var sum = 0;
      LAMPS.forEach(function (lz, i) { var d = (z - lz) / (0.24 * lz); sum += levels[i] * Math.exp(-d * d); });
      return Math.min(1, 0.07 + sum * 0.5) * Math.min(1, 2.4 / z + 0.1);
    }
    g.fillStyle = "#020201"; g.fillRect(0, 0, W, H);

    var steps = 44, far = 14, i, zs = [];
    for (i = 0; i <= steps; i++) { zs.push(far * Math.pow(0.95 / far, i / steps)); }
    for (i = 0; i < steps; i++) {
      var a = slice(zs[i]), b = slice(zs[i + 1]), l = lightAt((zs[i] + zs[i + 1]) / 2);
      var tile = i % 2 ? 1 : 0.93;
      quad(shade(74, 74, 50, l * tile), a.l, a.b, a.r, a.b, b.r, b.b + 1, b.l, b.b + 1);
      quad(shade(66, 66, 50, l), a.l, a.t, a.r, a.t, b.r, b.t - 1, b.l, b.t - 1);
      quad(shade(112, 110, 66, l), a.l, a.t, a.l, a.b, b.l - 1, b.b, b.l - 1, b.t);
      quad(shade(112, 110, 66, l), a.r, a.t, a.r, a.b, b.r + 1, b.b, b.r + 1, b.t);
      // darker lower half of the walls
      var am = a.t + (a.b - a.t) * 0.62, bm = b.t + (b.b - b.t) * 0.62;
      quad(shade(52, 58, 40, l), a.l, am, a.l, a.b, b.l - 1, b.b, b.l - 1, bm);
      quad(shade(52, 58, 40, l), a.r, am, a.r, a.b, b.r + 1, b.b, b.r + 1, bm);
    }
    DOORS.forEach(function (d) {
      var n = slice(d[0]), f = slice(d[1]), l = lightAt((d[0] + d[1]) / 2), k = 0.24;
      var nt = n.t + (n.b - n.t) * k, ft = f.t + (f.b - f.t) * k;
      quad(shade(20, 15, 11, l), n.l, nt, n.l, n.b, f.l, f.b, f.l, ft);
      quad(shade(20, 15, 11, l), n.r, nt, n.r, n.b, f.r, f.b, f.r, ft);
    });
    LAMPS.forEach(function (z, i) {                                          // ceiling lights
      var n = slice(z), f = slice(z * 1.14), c = W / 2, w = (n.r - n.l) * 0.13, fw = (f.r - f.l) * 0.13;
      quad(shade(240, 236, 180, levels[i] * Math.min(1, 4 / z)), c - w, n.t, c + w, n.t, c + fw, f.t, c - fw, f.t);
    });


    var fear = wrong / 4;
    var v = g.createRadialGradient(W / 2, H * 0.42, H * (0.42 - fear * 0.16), W / 2, H * 0.42, Math.max(W, H) * (0.72 - fear * 0.14));
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(" + Math.round(fear * 46) + ",0,0," + (0.78 + fear * 0.17) + ")");
    g.fillStyle = v; g.fillRect(0, 0, W, H);
    drawChaser(lightAt, t);     // after the dark edges, so he stands out when he is close
  }

  // He leans out of a doorway. Everything on the wall side of the door frame is cut off, so mostly his head shows.
  function drawChaser(lightAt, t) {
    if (chaser.state === "loading" || peek <= 0.01) { return; }
    var door = DOORS[stage], z = door[0] + (door[1] - door[0]) * 0.5, s = slice(z);
    var real = chaser.state === "found", dir = stage % 2 ? -1 : 1;      // 1 = left wall, -1 = right wall
    var ratio = real ? (chaser.image.naturalWidth / chaser.image.naturalHeight || 1) : 0.45;
    var h = (s.b - s.t) * 0.8, w = h * ratio;
    if (w > W * 0.8) { h *= W * 0.8 / w; w = W * 0.8; }
    // On a narrow screen the nearest doors are out of view, so he leans in from the edge instead.
    var wall = Math.max(s.l, 0);
    if (dir < 0) { wall = W - wall; }
    var sway = calm.matches ? 0 : Math.sin(t / 1100) * 0.02;
    var tilt = (0.5 * peek - 0.06 + sway) * dir, foot = wall - dir * h * (0.24 + (1 - peek) * 0.4);

    // Darken him to match the hallway without changing the see-through parts.
    var pw = Math.max(1, Math.round(w * 1.25)), ph = Math.max(1, Math.round(h * 1.25));
    if (sprite.width !== pw || sprite.height !== ph) { sprite.width = pw; sprite.height = ph; }
    sg.globalCompositeOperation = "source-over";
    sg.clearRect(0, 0, pw, ph);
    if (real) { sg.drawImage(chaser.image, 0, 0, pw, ph); }
    else { sg.fillStyle = "#999"; sg.fillRect(0, 0, pw, ph); }
    sg.globalCompositeOperation = "source-atop";
    sg.fillStyle = "rgba(4,4,2," + (1 - Math.min(1, 0.5 + lightAt(z) * 0.5) * Math.min(1, peek * 1.4)) + ")";
    sg.fillRect(0, 0, pw, ph);
    if (!real) {
      sg.fillStyle = "#111"; sg.textAlign = "center";
      sg.font = Math.max(5, pw * 0.13) + "px sans-serif";
      sg.fillText("chaser.png", pw / 2, ph * 0.2);
    }
    g.save();
    g.beginPath();
    if (dir > 0) { g.rect(wall, 0, W - wall, H); } else { g.rect(0, 0, wall, H); }
    g.clip();
    g.translate(foot, s.b);
    g.rotate(tilt);
    g.drawImage(sprite, -w / 2, -h, w, h);
    g.restore();
  }

  function frame(t) {
    var dt = Math.min(0.1, (t - last) / 1000); last = t;
    if (calm.matches) { stage = wrong; peek = 1; }
    else if (stage !== wrong) {                    // duck back in, then appear at the next door
      peek -= dt * 4;
      if (peek <= -0.8) { stage = wrong; peek = 0; }
    } else {
      // Every few seconds he slips partly out of sight, then leans back out.
      var phase = (t / 1000) % 8, goal = phase > 6.6 ? 0.45 : 1;
      peek = Math.max(0, peek) + (goal - Math.max(0, peek)) * (1 - Math.exp(-3.5 * dt));
    }
    draw(t);
    window.requestAnimationFrame(frame);
  }

  function setWrong(n) { wrong = Math.min(n, 4); }

  window.Hallway = { chaser: chaser, setWrong: setWrong };
  window.addEventListener("resize", resize);
  resize();
  window.requestAnimationFrame(frame);
})();
