/* NEXORA — quiz engine: list, timed runner with real grading, results and review. */
(function () {
  const { Icon, esc, uname, num, fmtDateTime, barChart, statCard, badge, emptyState } = UI;
  const D = window.NEXORA_DATA;
  window.Views = window.Views || {};

  function L(o, a, e) { return getLang() === "ar" ? o[a] : (o[e] || o[a]); }

  let run = null;        // active attempt state
  let timer = null;      // interval id
  let lastResult = null; // finished result to display

  function clearTimer() { if (timer) { clearInterval(timer); timer = null; } }

  function quizQuestions(q) {
    return q.questions.map((x) => ({
      id: x.id,
      text: L(x, "ar", "en"),
      options: L(x, "optsAr", "optsEn"),
      correct: x.correct,
      explain: L(x, "expAr", "expEn")
    }));
  }

  /* =============== list =============== */
  window.Views.quizzes = {
    title: () => t("nav.quizzes"),
    render: (ctx) => {
      clearTimer();
      const u = ctx.user;
      const quizzes = Store.allQuizzes();
      const myAttempts = Store.where("attempts", (a) => a.userId === u.id);

      const cards = quizzes.map((q) => {
        const attempts = myAttempts.filter((a) => a.quizId === q.id);
        const best = attempts.length ? Math.max.apply(null, attempts.map((a) => a.pct)) : null;
        return '<article class="lesson-card"><div class="lesson-thumb">' + Icon(Store.subject(q.subjectId).icon || "checkCircle") + "</div>" +
          '<div class="row tight"><span class="badge ghost">' + esc(Store.subjectName(q.subjectId)) + "</span>" +
          '<span class="badge ghost">' + esc(Store.gradeName(q.grade)) + "</span>" + (q.sample ? UI.sampleBadge() : "") + "</div>" +
          "<h4>" + esc(L(q, "ar", "en")) + "</h4>" +
          '<div class="meta"><span>' + esc(t("quiz.questionsCount", { n: num(q.questions.length) })) + "</span><span>·</span><span>" +
          esc(q.mins ? t("quiz.timeLimit", { n: num(q.mins) }) : t("quiz.noLimit")) + "</span>" +
          (best !== null ? "<span>·</span><span>" + esc(t("analytics.bestScore")) + ": " + num(best) + "%</span>" : "") + "</div>" +
          '<a class="btn btn-sm ' + (attempts.length ? "btn-ghost" : "btn-primary") + ' mt-2" href="#/app/quiz/' + q.id + '">' +
          esc(attempts.length ? t("quiz.retake") : t("quiz.start")) + "</a></article>";
      }).join("");

      const attemptsTable = myAttempts.length ? '<div class="table-wrap"><table class="table"><thead><tr>' +
        "<th>" + esc(t("common.quiz")) + "</th><th>" + esc(t("common.score")) + "</th><th>" + esc(t("quiz.timeTaken")) + "</th><th>" + esc(t("common.date")) + "</th></tr></thead><tbody>" +
        myAttempts.slice().sort((a, b) => (a.finishedAt < b.finishedAt ? 1 : -1)).slice(0, 8).map((a) => {
          const q = Store.quiz(a.quizId);
          return "<tr><td>" + esc(q ? L(q, "ar", "en") : a.quizId) + '</td><td><span class="badge ' + (a.pct >= 80 ? "ok" : a.pct >= 50 ? "warn" : "danger") + '">' +
            num(a.score) + "/" + num(a.total) + "</span></td><td>" + esc(UI.fmtDuration(Math.round((a.durationSec || 0) / 60))) + "</td><td>" + esc(fmtDateTime(a.finishedAt)) + "</td></tr>";
        }).join("") + "</tbody></table></div>" : emptyState("checkCircle", t("quiz.noAttempts"), "");

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("quiz.title")) + '</h1><p class="sub">' + esc(t("quiz.sub")) + "</p></div>" +
          '<div class="head-actions">' + (Store.allQuizzes().some((x) => x.sample) ? '<span class="badge sample">' + esc(t("common.sample")) + "</span>" : "") + "</div></div>" +
        '<div class="card mb-4"><div class="row between">' +
          '<div><b>' + esc(t("quiz.quickChallenge")) + '</b><div class="hint">' + esc(t("quiz.quickChallengeSub")) + "</div></div>" +
          '<button class="btn btn-primary" id="quick-challenge">' + Icon("sparkles") + esc(t("quiz.quickChallenge")) + "</button></div></div>" +
        '<div class="grid g-auto mb-4">' + cards + "</div>" +
        '<section class="card mb-4"><div class="card-head"><h3 class="card-title">' + esc(t("quiz.attemptsTitle")) + "</h3></div>" + attemptsTable + "</section>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("quiz.leaderboard")) + "</h3>" +
          '<span class="card-link muted" style="font-weight:400">' + esc(t("quiz.leaderboardNote")) + "</span></div>" +
          leaderboardHtml(u) + "</section>" +
        "</div>";
    },
    mount: (root, ctx) => {
      const btn = root.querySelector("#quick-challenge");
      if (btn) btn.addEventListener("click", () => {
        const pool = [];
        Store.allQuizzes().forEach((q) => q.questions.forEach((qq) => pool.push({ quiz: q, q: qq })));
        for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t2 = pool[i]; pool[i] = pool[j]; pool[j] = t2; }
        const picked = pool.slice(0, 10);
        const synthetic = {
          id: "quick_" + Date.now(),
          ar: "تحدٍّ سريع", en: "Quick challenge", subjectId: picked[0].quiz.subjectId, grade: ctx.user.grade,
          mins: 8, quick: true, sample: true,
          questions: picked.map((p, i) => Object.assign({}, p.q, { id: String(i + 1) }))
        };
        Store.db.customQuizzes.push(synthetic);
        Store.save();
        location.hash = "#/app/quiz/" + synthetic.id;
      });
    }
  };

  function leaderboardHtml(u) {
    const all = Store.all("attempts");
    const byUser = {};
    all.forEach((a) => { byUser[a.userId] = (byUser[a.userId] || 0) + a.score; });
    const rows = Object.keys(byUser).map((id) => {
      const usr = Store.user(id);
      return { id, name: usr ? uname(usr) : "?", xp: byUser[id], show: !usr || (usr.settings || {}).showInLeaderboard !== false };
    }).sort((a, b) => b.xp - a.xp).slice(0, 8);
    if (!rows.length) return emptyState("trophy", t("quiz.noAttempts"), "");
    return '<div class="stack">' + rows.map((r, i) =>
      '<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)">' +
        '<div class="row tight"><span class="badge ghost">' + num(i + 1) + "</span>" +
        '<span class="avatar sm">' + esc((r.show ? r.name : "•").slice(0, 1)) + "</span>" +
        "<b style=\"font-size:.88rem\">" + esc(r.show ? (r.id === u.id ? t("quiz.hiddenYou") + " · " + r.name : r.name) : (r.id === u.id ? t("quiz.hiddenYou") : "—")) + "</b></div>" +
        '<span class="badge">' + num(r.xp) + " " + esc(t("common.correct")) + "</span></div>").join("") + "</div>";
  }

  /* =============== runner =============== */
  window.Views.quiz = {
    title: () => t("common.quiz"),
    render: (ctx) => {
      clearTimer();
      const u = ctx.user;
      const quizId = ctx.params[0];

      if (lastResult && lastResult.quizId === quizId && lastResult.userId === u.id && !run) {
        return { html: resultHtml(lastResult, u), mount: mountResult };
      }

      const quiz = Store.quiz(quizId);
      if (!quiz) return { html: '<div class="page">' + emptyState("alert", t("common.error"), "") + "</div>" };

      const qs = quizQuestions(quiz);
      run = { quizId: quiz.id, userId: u.id, answers: new Array(qs.length).fill(null), idx: 0, startedAt: Date.now(), remaining: quiz.mins ? quiz.mins * 60 : 0, questions: qs, mins: quiz.mins || 0 };
      return { html: runnerHtml(quiz, qs, run), mount: (root) => mountRunner(root, quiz, run) };
    }
  };

  function runnerHtml(quiz, qs, state) {
    const answered = state.answers.filter((a) => a !== null).length;
    return '<div class="page">' +
      '<div class="quiz-top">' +
        '<a class="btn btn-ghost btn-sm" href="#/app/quizzes" id="exit-quiz">' + Icon("arrowLeft") + esc(t("quiz.exit")) + "</a>" +
        '<div style="flex:1"></div>' +
        (quiz.mins ? '<div class="timer" id="quiz-timer">' + Icon("clock") + '<span id="timer-text">' + fmtClock(state.remaining) + "</span></div>" : '<span class="pill">' + esc(t("quiz.noLimit")) + "</span>") +
        '<span class="pill" id="answered-pill">' + esc(t("quiz.answered", { a: num(answered), n: num(qs.length) })) + "</span>" +
      "</div>" +
      '<div class="row tight mb-4"><span class="badge ghost">' + esc(Store.subjectName(quiz.subjectId)) + "</span>" +
        '<span class="badge ghost">' + esc(Store.gradeName(quiz.grade)) + "</span>" + (quiz.sample ? UI.sampleBadge() : "") + "</div>" +
      '<h2 style="margin-bottom:16px">' + esc(L(quiz, "ar", "en")) + "</h2>" +
      '<div id="q-host"></div>' +
      '<div class="q-nav" id="q-dots"></div>' +
      '<div class="row between mt-6">' +
        '<button class="btn btn-ghost" id="prev-q">' + Icon("arrowLeft") + esc(t("common.previous")) + "</button>" +
        '<button class="btn btn-primary" id="next-q">' + esc(t("common.next")) + Icon("arrowRight") + "</button>" +
      "</div>" +
      '<div class="row center mt-6"><button class="btn btn-soft" id="submit-quiz">' + Icon("check") + esc(t("common.submit")) + "</button></div>" +
    "</div>";
  }

  function fmtClock(sec) {
    const m = Math.floor(Math.max(0, sec) / 60), s = Math.max(0, sec) % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderQuestion(root, state) {
    const host = root.querySelector("#q-host");
    const q = state.questions[state.idx];
    const chosen = state.answers[state.idx];
    host.innerHTML = '<div class="q-card"><div class="row between mb-2"><span class="muted" style="font-size:.78rem;font-weight:800">' +
      esc(t("common.question")) + " " + num(state.idx + 1) + " / " + num(state.questions.length) + "</span></div>" +
      '<div class="q-text">' + esc(q.text) + "</div>" +
      '<div class="options">' + q.options.map((opt, i) =>
        '<button class="option ' + (chosen === i ? "selected" : "") + '" data-opt="' + i + '">' +
          '<span class="key">' + "ABCD"[i] + "</span><span>" + esc(opt) + "</span></button>").join("") +
      "</div></div>";
    host.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
      state.answers[state.idx] = Number(b.getAttribute("data-opt"));
      renderQuestion(root, state);
      updateDots(root, state);
      const answered = state.answers.filter((a) => a !== null).length;
      const pill = root.querySelector("#answered-pill");
      if (pill) pill.textContent = t("quiz.answered", { a: num(answered), n: num(state.questions.length) });
    }));
  }

  function updateDots(root, state) {
    const dots = root.querySelector("#q-dots");
    if (!dots) return;
    dots.innerHTML = state.questions.map((_, i) =>
      '<button class="q-dot ' + (state.answers[i] !== null ? "answered " : "") + (i === state.idx ? "current" : "") + '" data-goto="' + i + '">' + num(i + 1) + "</button>").join("");
    dots.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => {
      state.idx = Number(b.getAttribute("data-goto"));
      renderQuestion(root, state); updateDots(root, state);
    }));
  }

  function mountRunner(root, quiz, state) {
    renderQuestion(root, state);
    updateDots(root, state);

    root.querySelector("#prev-q").addEventListener("click", () => {
      if (state.idx > 0) { state.idx--; renderQuestion(root, state); updateDots(root, state); }
    });
    root.querySelector("#next-q").addEventListener("click", () => {
      if (state.idx < state.questions.length - 1) { state.idx++; renderQuestion(root, state); updateDots(root, state); }
      else toast(t("common.question") + " " + num(state.questions.length), "");
    });
    root.querySelector("#exit-quiz").addEventListener("click", async (e) => {
      e.preventDefault();
      const ok = await UI.confirmDialog(t("quiz.exit"), t("quiz.exitWarn"), t("quiz.exit"));
      if (ok) { clearTimer(); run = null; location.hash = "#/app/quizzes"; }
    });
    root.querySelector("#submit-quiz").addEventListener("click", async () => {
      const unanswered = state.answers.filter((a) => a === null).length;
      if (unanswered) {
        const ok = await UI.confirmDialog(t("quiz.submitTitle"), t("quiz.submitBody", { n: num(unanswered) }), t("quiz.submitAll"));
        if (!ok) return;
      }
      finish(state);
    });

    if (state.mins) {
      const tick = () => {
        state.remaining--;
        const txt = document.getElementById("timer-text");
        if (txt) txt.textContent = fmtClock(state.remaining);
        const box = document.getElementById("quiz-timer");
        if (box) box.classList.toggle("low", state.remaining <= 60);
        if (state.remaining <= 0) { clearTimer(); toast(t("quiz.timeUp"), "err"); finish(state); }
      };
      timer = setInterval(tick, 1000);
    }
  }

  function finish(state) {
    clearTimer();
    const u = Store.user(state.userId);
    let score = 0;
    const answers = state.answers.map((a, i) => {
      const ok = a === state.questions[i].correct;
      if (ok) score++;
      return a;
    });
    const total = state.questions.length;
    const pct = Math.round((score / total) * 100);
    const attempt = {
      id: Store.uid("a"), quizId: state.quizId, userId: state.userId,
      score, total, pct, answers,
      startedAt: new Date(state.startedAt).toISOString(),
      finishedAt: new Date().toISOString(),
      durationSec: Math.round((Date.now() - state.startedAt) / 1000)
    };
    Store.add("attempts", attempt);
    Store.logActivity(state.userId, "quiz", { quizId: state.quizId, pct });
    const xp = 10 + score * 4 + (pct === 100 ? 20 : 0);
    const fresh = Store.awardXp(state.userId, xp);
    Store.notify(state.userId, "نتيجة اختبار: " + pct + "%", "Quiz result: " + pct + "%", "", "");
    if (fresh.length) toast(t("quiz.badgeEarned", { badge: t("badge." + fresh[0]) }), "ok");

    lastResult = { quizId: state.quizId, userId: state.userId, attempt, xp, badges: fresh, questions: state.questions };
    run = null;
    App.render();
  }

  function resultHtml(res, u) {
    const quiz = Store.quiz(res.quizId);
    const a = res.attempt;
    const review = res.questions.map((q, i) => {
      const chosen = a.answers[i];
      return '<div class="q-card mb-4"><div class="q-text" style="font-size:.98rem">' + num(i + 1) + ". " + esc(q.text) + "</div>" +
        '<div class="options">' + q.options.map((opt, oi) => {
          let cls = "option";
          if (oi === q.correct) cls += " correct";
          else if (oi === chosen) cls += " wrong";
          return '<div class="' + cls + '"><span class="key">' + "ABCD"[oi] + "</span><span>" + esc(opt) + "</span></div>";
        }).join("") + "</div>" +
        '<div class="explain"><b>' + esc(t("common.explanation")) + ":</b> " + esc(q.explain) + "</div></div>";
    }).join("");

    return '<div class="page">' +
      '<div class="page-head"><div><a class="muted" href="#/app/quizzes" style="font-size:.82rem">← ' + esc(t("quiz.backToList")) + "</a>" +
        "<h1 style=\"margin-top:6px\">" + esc(t("quiz.results")) + "</h1><p class=\"sub\">" + esc(quiz ? L(quiz, "ar", "en") : "") + "</p></div></div>" +
      '<div class="card mb-4"><div class="score-hero">' +
        '<div class="score-num">' + num(a.pct) + "%</div>" +
        "<div style=\"flex:1;min-width:220px\">" +
          '<div class="row tight mb-2"><span class="badge ' + (a.pct >= 80 ? "ok" : a.pct >= 50 ? "warn" : "danger") + '">' + esc(t("quiz.correctOf", { c: num(a.score), n: num(a.total) })) + "</span>" +
          '<span class="badge ok">' + esc(t("quiz.xpEarned", { xp: num(res.xp) })) + "</span>" +
          '<span class="badge ghost">' + esc(t("quiz.timeTaken")) + ": " + esc(UI.fmtDuration(Math.max(1, Math.round(a.durationSec / 60)))) + "</span></div>" +
          '<div class="progress"><i style="width:' + a.pct + '%"></i></div>' +
          '<div class="row tight mt-4"><a class="btn btn-primary btn-sm" href="#/app/quiz/' + res.quizId + '">' + Icon("retry") + esc(t("quiz.retake")) + "</a>" +
          '<a class="btn btn-ghost btn-sm" href="#/app/quizzes">' + esc(t("quiz.backToList")) + "</a></div>" +
        "</div></div></div>" +
      '<h2 style="font-size:1.1rem">' + esc(t("quiz.review")) + "</h2>" + review +
      "</div>";
  }

  function mountResult(root) {
    const btn = root.querySelector("[data-close-result]");
    if (btn) btn.addEventListener("click", () => { lastResult = null; App.render(); });
  }

  window.__nexoraQuizReset = function () { lastResult = null; };
})();
