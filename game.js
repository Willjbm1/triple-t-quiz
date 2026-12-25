/* The quiz itself: picking questions, the clock, scoring and endings. */
(function () {
  "use strict";

  var ROUND = 15, SECONDS = 10, MAX_WRONG = 5;
  // Finishing means at most 4 wrong, so a finished score is always 11 to 15.
  var RANKS = { 11: "Certified NPC", 12: "Ohio Resident", 13: "Fanum Tax Collector", 14: "Rizz Lord", 15: "Sigma" };
  var NOTES = {
    11: "He was close enough to touch you.", 12: "Only in Ohio does that count as safe.",
    13: "You took more than you lost.", 14: "One slip. He noticed.", 15: "He never got near you."
  };

  function $(id) { return document.getElementById(id); }
  var el = {};
  ["progress", "strikes", "mute", "start", "problem", "files", "question", "seconds", "options", "typed",
    "answer", "feedback", "restart", "scare"].forEach(function (id) { el[id] = $(id); });
  var timerBar = $("timer-bar"), quiz = $("screen-quiz");

  var bank = [], round = [], index = 0, right = 0, wrong = 0;
  var open = false, deadline = 0, ticker = null, later = null;

  /* ---- checking questions.js ---- */

  function whyBad(q) {
    if (!q || typeof q.q !== "string" || !q.q.trim()) { return "has no question text (q)"; }
    if (typeof q.answer !== "string" || !q.answer.trim()) { return "needs an answer in quotes"; }
    if (q.type === "choice") {
      if (!Array.isArray(q.options) || q.options.length !== 4) { return "needs exactly 4 options"; }
      if (new Set(q.options).size !== 4) { return "has the same option twice"; }
      if (q.options.indexOf(q.answer) === -1) { return "has an answer that isn't one of its options"; }
    } else if (q.type === "typed") {
      if ((q.accept && !Array.isArray(q.accept)) || (q.notTypos && !Array.isArray(q.notTypos))) {
        return "needs [ ] around accept and notTypos";
      }
    } else { return "needs type \"choice\" or \"typed\""; }
    return "";
  }

  function loadBank() {
    var problems = [];
    if (!Array.isArray(window.QUESTIONS)) {
      problems.push("The game can't read questions.js. Look for a missing comma, quote mark or bracket near your last edit.");
    } else {
      window.QUESTIONS.forEach(function (q, i) {
        var why = whyBad(q);
        if (!why) { bank.push(q); return; }
        problems.push("Skipped question " + (i + 1) + (q && q.q ? " (\"" + q.q + "\")" : "") + ": it " + why + ".");
      });
      if (bank.length < ROUND) { problems.push("questions.js needs at least " + ROUND + " working questions. It has " + bank.length + "."); }
    }
    el.problem.textContent = problems.join(" ");
    el.problem.hidden = !problems.length;
    el.start.disabled = bank.length < ROUND;
  }

  /* ---- building a round ---- */

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Questions already asked, oldest first. Saved so it survives closing the browser.
  var SEEN_KEY = "triple-t-seen", seen = [];
  try { seen = JSON.parse(localStorage.getItem(SEEN_KEY)) || []; } catch (e) { /* start fresh */ }
  if (!Array.isArray(seen)) { seen = []; }

  function markSeen(q) {
    seen = seen.filter(function (text) { return text !== q.q; }).concat(q.q);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* private window */ }
  }

  // Would one of these two questions give away the other's answer?
  function clash(a, b) {
    function has(text, answer) {
      return (" " + Matching.normalize(text) + " ").indexOf(" " + Matching.normalize(answer) + " ") !== -1;
    }
    function gives(from, to) {
      return has(from.q, to.answer) || (to.type === "typed" && has((from.options || []).concat(from.answer).join(" "), to.answer));
    }
    return gives(a, b) || gives(b, a);
  }

  function pickRound() {
    function isNew(q) { return seen.indexOf(q.q) === -1; }
    function count(list, type) { return list.filter(function (q) { return q.type === type; }).length; }
    var fresh = bank.filter(isNew);
    // Nearly everything has been asked: bring back the older half, but not the recent ones.
    if (fresh.length < ROUND * 1.5 || count(fresh, "typed") < 6 || count(fresh, "choice") < 9) {
      seen = seen.slice(-Math.floor(bank.length / 2));
      fresh = bank.filter(isNew);
    }
    // Keep typed and multiple choice mixed, in proportion to what is left.
    var left = { typed: Math.round(ROUND * count(fresh, "typed") / (fresh.length || 1)) };
    left.typed = Math.max(4, Math.min(ROUND - 4, left.typed));
    left.choice = ROUND - left.typed;

    var picked = [];
    function take(list, allowed) {
      list.forEach(function (q) {
        if (picked.length < ROUND && picked.indexOf(q) === -1 && allowed(q)) { picked.push(q); left[q.type]--; }
      });
    }
    function noClash(q) { return !picked.some(function (p) { return clash(p, q); }); }
    fresh = shuffle(fresh);
    take(fresh, function (q) { return left[q.type] > 0 && noClash(q); });
    take(fresh, noClash);
    take(shuffle(bank), noClash);              // only needed for a small questions.js
    take(shuffle(bank), function () { return true; });
    return shuffle(picked);
  }

  /* ---- playing ---- */

  function show(name) {
    ["start", "quiz", "end"].forEach(function (s) { $("screen-" + s).hidden = s !== name; });
    document.body.classList.toggle("playing", name === "quiz");
  }

  function clearTimers() { window.clearInterval(ticker); window.clearTimeout(later); open = false; }

  function startRound() {
    clearTimers();
    Sound.unlock(); Sound.stopAll();
    round = pickRound(); index = right = wrong = 0;
    el.scare.hidden = true; el.scare.textContent = "";
    Hallway.setWrong(0);
    Sound.startAmbience();
    show("quiz");
    ask();
  }

  function drawHud() {
    el.progress.textContent = "Question " + (index + 1) + " of " + ROUND;
    el.strikes.textContent = "";
    el.strikes.setAttribute("aria-label", wrong + " of " + MAX_WRONG + " wrong");
    for (var i = 0; i < MAX_WRONG; i++) {
      var mark = document.createElement("i");
      if (i < wrong) { mark.className = "on"; }
      el.strikes.appendChild(mark);
    }
  }

  function ask() {
    var q = round[index];
    markSeen(q);
    drawHud();
    el.question.textContent = q.q;
    el.feedback.textContent = ""; el.feedback.className = "";
    el.options.textContent = "";
    el.options.hidden = q.type !== "choice";
    el.typed.hidden = q.type !== "typed";
    if (q.type === "choice") {
      shuffle(q.options).forEach(function (text, i) {
        var b = document.createElement("button"), key = document.createElement("b");
        b.type = "button"; b.dataset.option = text;
        key.textContent = i + 1;
        b.appendChild(key); b.appendChild(document.createTextNode(text));
        b.addEventListener("click", function () { finishQuestion(text === q.answer, text); });
        el.options.appendChild(b);
      });
    } else {
      el.answer.value = ""; el.answer.readOnly = false; el.answer.focus();
    }
    open = true;
    deadline = performance.now() + SECONDS * 1000;
    tick();
    ticker = window.setInterval(tick, 50);
  }

  function tick() {
    var left = Math.max(0, deadline - performance.now());
    timerBar.style.transform = "scaleX(" + left / (SECONDS * 1000) + ")";
    el.seconds.textContent = Math.ceil(left / 1000);
    quiz.classList.toggle("urgent", left <= 3000);
    if (left <= 0 && open) { finishQuestion(false, null); }
  }

  // picked is null when the clock ran out
  function finishQuestion(correct, picked) {
    if (!open) { return; }
    open = false;
    window.clearInterval(ticker);
    var q = round[index];
    el.answer.readOnly = true;
    Array.prototype.forEach.call(el.options.children, function (b) {
      b.disabled = true;
      if (b.dataset.option === q.answer) { b.classList.add("right"); }
      else if (b.dataset.option === picked) { b.classList.add("wrong"); }
    });
    if (correct) { right++; Sound.right(); } else { wrong++; }
    drawHud();
    if (wrong >= MAX_WRONG) { jumpscare(); return; }
    if (!correct) {
      Hallway.setWrong(wrong);
      Sound.setTension(wrong / (MAX_WRONG - 1));
      Sound.step(true);
    }
    el.feedback.className = correct ? "good" : "bad";
    el.feedback.textContent = correct ? "Correct." :
      (picked === null ? "Out of time. " : "Wrong. ") + "It was " + q.answer + ". He moved closer.";
    later = window.setTimeout(function () {
      index++;
      if (index >= ROUND) { finishRound(); } else { ask(); }
    }, correct ? 1200 : 2600);
  }

  /* ---- endings ---- */

  // Lights out, his sound starts and his face comes out of the dark, then he lunges.
  function jumpscare() {
    var face, q = round[index];
    if (Hallway.chaser.state === "found") {
      face = document.createElement("img"); face.src = Hallway.chaser.image.src; face.alt = "";
    } else {
      face = document.createElement("div"); face.className = "placeholder"; face.textContent = "chaser.png goes here";
    }
    el.scare.textContent = ""; el.scare.className = "creep"; el.scare.appendChild(face); el.scare.hidden = false;
    Sound.jumpscare();
    later = window.setTimeout(function () {
      el.scare.className = "lunge";
      Sound.slam();
      later = window.setTimeout(function () {
        el.scare.hidden = true;
        Sound.stopAll();
        Hallway.setWrong(0);
        end(true, "Game over", "Triple T got you", "You got " + right + " right before your 5th wrong answer.",
          "The last answer was " + q.answer + ".");
      }, 2600);
    }, 2400);
  }

  function finishRound() {
    Sound.stopAll();
    end(false, "You made it out. Your rank:", RANKS[right], "Score: " + right + " out of " + ROUND, NOTES[right]);
  }

  function end(caught, kicker, title, score, note) {
    $("screen-end").classList.toggle("caught", caught);
    $("end-kicker").textContent = kicker; $("end-title").textContent = title;
    $("end-score").textContent = score; $("end-note").textContent = note;
    show("end");
    el.restart.focus();
  }

  /* ---- buttons, keys and file check ---- */

  function setMuted(muted) {
    Sound.setMuted(muted);
    el.mute.textContent = muted ? "Unmute" : "Mute";
    el.mute.setAttribute("aria-pressed", String(muted));
    try { localStorage.setItem("triple-t-muted", muted ? "1" : "0"); } catch (e) { /* private window */ }
  }

  function showFiles() {
    el.files.textContent = "";
    [["chaser.png", Hallway.chaser], ["step.mp3", Sound.files.step], ["jumpscare.mp3", Sound.files.jumpscare]].forEach(function (f) {
      var li = document.createElement("li"), state = f[1].state;
      li.className = state;
      li.textContent = f[0] + ": " + (state === "found" ? "found" : state === "missing" ?
        "not found in the assets folder, using a placeholder" : "checking");
      f[1].onchange = showFiles;
      el.files.appendChild(li);
    });
  }

  el.start.addEventListener("click", startRound);
  el.restart.addEventListener("click", startRound);
  $("restart-hud").addEventListener("click", startRound);
  el.mute.addEventListener("click", function () {
    setMuted(el.mute.getAttribute("aria-pressed") !== "true");
    if (open && !el.typed.hidden) { el.answer.focus(); }
  });
  el.typed.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = el.answer.value, q = round[index];
    if (!open || !text.trim()) { return; }
    var others = bank.filter(function (o) { return o !== q; }).map(function (o) { return o.answer; });
    finishQuestion(Matching.isCorrect(text, q, others), text);
  });
  document.addEventListener("keydown", function (e) {
    if (!open || e.repeat || e.ctrlKey || e.altKey || e.metaKey || round[index].type !== "choice") { return; }
    var b = /^[1-4]$/.test(e.key) && el.options.children[e.key - 1];
    if (b) { b.click(); }
  });

  loadBank();
  showFiles();
  var saved = null;
  try { saved = localStorage.getItem("triple-t-muted"); } catch (e) { /* private window */ }
  setMuted(saved === "1");
})();
