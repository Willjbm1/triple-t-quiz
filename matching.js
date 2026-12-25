/* Decides whether a typed answer is close enough. */
(function () {
  "use strict";

  var NUMBER_WORDS = ("zero one two three four five six seven eight nine ten eleven twelve " +
    "thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty " +
    "sixty seventy eighty ninety hundred thousand million").split(" ");

  // Lower case, no accents or punctuation, single spaces, no leading the/a/an.
  function normalize(text) {
    return String(text).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/['\u2018\u2019]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
      .replace(/^(the|an|a) (?=.)/, "");
  }

  function squash(text) { return normalize(text).replace(/ /g, ""); }

  // Edits needed to turn a into b. Swapping two neighbouring letters is one edit.
  function editDistance(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }

  function closeEnough(guess, target) {
    if (/\d/.test(guess) || /\d/.test(target)) { return false; }   // numbers must be exact
    var n = target.length;
    if (n <= 3) { return false; }
    if (n === 4) {                                                 // only two swapped letters
      return guess.length === 4 && editDistance(guess, target) === 1 &&
        guess.split("").sort().join("") === target.split("").sort().join("");
    }
    return editDistance(guess, target) <= (n >= 9 ? 2 : 1);
  }

  // otherAnswers: answers to other questions. They are real answers, never typos.
  function isCorrect(guess, question, otherAnswers) {
    var g = squash(guess);
    if (!g) { return false; }
    var targets = [question.answer].concat(question.accept || []);
    var flat = targets.map(squash);
    if (flat.indexOf(g) !== -1) { return true; }

    var blocked = (question.notTypos || []).concat(otherAnswers || []).map(squash);
    if (blocked.indexOf(g) !== -1) { return false; }

    // A correctly spelled number that isn't in the answer is a wrong number, not a typo.
    var allowed = targets.map(normalize).join(" ").split(" ");
    var wrongNumber = normalize(guess).split(" ").some(function (word) {
      return NUMBER_WORDS.indexOf(word) !== -1 && allowed.indexOf(word) === -1;
    });
    if (wrongNumber) { return false; }

    return flat.some(function (target) { return closeEnough(g, target); });
  }

  window.Matching = { normalize: normalize, isCorrect: isCorrect };
})();
