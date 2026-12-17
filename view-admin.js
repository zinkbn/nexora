/* NEXORA — admin tooling: subjects & grades management, quiz builder. */
(function () {
  const { Icon, esc, num, emptyState, sampleBadge } = UI;
  window.Views = window.Views || {};

  function L(o, a, e) { return getLang() === "ar" ? o[a] : (o[e] || o[a]); }
  function guard(ctx, roles) { return roles.indexOf(ctx.user.role) > -1; }
  function denied() { return { html: '<div class="page">' + emptyState("lock", getLang() === "ar" ? "هذه الصفحة غير متاحة لدورك" : "This page is not available for your role", "") + "</div>" }; }

  /* ---------------- subjects & grades ---------------- */
  window.Views.subjects = {
    title: () => t("nav.subjects"),
    render: (ctx) => {
      if (!guard(ctx, ["admin"])) return denied();
      const subjects = Store.subjects();
      const grades = Store.grades();
      const usage = (id) => Store.allLessons().filter((l) => l.subjectId === id).length + Store.allQuizzes().filter((q) => q.subjectId === id).length;

      const subjectRows = subjects.map((s) =>
        '<tr><td><span class="row tight"><span class="avatar sm" style="background:' + esc(s.color || "#18BDEB") + '">' + Icon(s.icon || "book") + "</span>" +
        "<b>" + esc(s.ar) + "</b></span></td>" +
        "<td>" + esc(s.en) + "</td><td>" + esc(s.id) + "</td>" +
        "<td>" + num(usage(s.id)) + "</td>" +
        '<td><button class="btn btn-ghost btn-sm" data-del-subject="' + esc(s.id) + '">' + Icon("trash") + "</button></td></tr>").join("");

      const gradeRows = grades.map((g) =>
        "<tr><td>" + esc(g.ar) + "</td><td>" + esc(g.en) + "</td><td>" + esc(g.stage) + "</td><td>" + num(g.grade) + "</td>" +
        '<td><button class="btn btn-ghost btn-sm" data-del-grade="' + esc(g.stage) + ":" + esc(g.grade) + '">' + Icon("trash") + "</button></td></tr>").join("");

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("admin.subjectsTitle")) + '</h1><p class="sub">' + esc(t("admin.subjectsSub")) + "</p></div></div>" +
        '<div class="grid g-2">' +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.subjects")) + "</h3>" +
            '<button class="btn btn-primary btn-sm" id="add-subject" style="margin-inline-start:auto">' + Icon("plus") + esc(t("admin.addSubject")) + "</button></div>" +
            '<div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("admin.subjectAr")) + "</th><th>" + esc(t("admin.subjectEn")) +
            "</th><th>ID</th><th>" + esc(t("admin.inUse")) + "</th><th></th></tr></thead><tbody>" + subjectRows + "</tbody></table></div></section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.grades")) + "</h3>" +
            '<button class="btn btn-primary btn-sm" id="add-grade" style="margin-inline-start:auto">' + Icon("plus") + esc(t("admin.addGrade")) + "</button></div>" +
            '<div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("admin.gradeAr")) + "</th><th>" + esc(t("admin.gradeEn")) +
            "</th><th>" + esc(t("common.stage")) + "</th><th>#</th><th></th></tr></thead><tbody>" + gradeRows + "</tbody></table></div></section>" +
        "</div></div>";
    },
    mount: (root, ctx) => {
      const addSubject = root.querySelector("#add-subject");
      if (addSubject) addSubject.addEventListener("click", () => {
        const icons = ["book", "sigma", "flask", "globe", "map", "atom", "leaf", "cpu", "brain", "code", "palette", "video"];
        const m = UI.modal('<h3>' + esc(t("admin.addSubject")) + "</h3>" +
          UI.field(t("admin.subjectAr"), '<input class="input" name="ar" placeholder="مثال: الجغرافيا">') +
          UI.field(t("admin.subjectEn"), '<input class="input" name="en" placeholder="Geography">') +
          '<div class="grid g-2">' +
            UI.field(t("admin.icon"), '<select class="select" name="icon">' + icons.map((i) => '<option value="' + i + '">' + i + "</option>").join("") + "</select>") +
            UI.field(t("admin.color"), '<input class="input" type="color" name="color" value="#18BDEB" style="height:42px;padding:4px">') +
          "</div>" +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="sub-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#sub-save").addEventListener("click", () => {
          const ar = m.root.querySelector('[name="ar"]').value.trim();
          const en = m.root.querySelector('[name="en"]').value.trim();
          if (!ar || !en) { toast(t("common.requiredField"), "err"); return; }
          const id = (en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "subject-" + Date.now().toString(36));
          if (Store.subjects().some((s) => s.id === id)) { toast(t("common.error"), "err"); return; }
          Store.db.subjects.push({ id, ar, en, icon: m.root.querySelector('[name="icon"]').value, color: m.root.querySelector('[name="color"]').value });
          Store.save(); m.close(); toast(t("admin.added"), "ok"); App.render();
        });
      });

      const addGrade = root.querySelector("#add-grade");
      if (addGrade) addGrade.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("admin.addGrade")) + "</h3>" +
          '<div class="grid g-2">' +
            UI.field(t("admin.gradeAr"), '<input class="input" name="ar" placeholder="الصف الرابع الابتدائي">') +
            UI.field(t("admin.gradeEn"), '<input class="input" name="en" placeholder="Grade 4">') +
          "</div>" +
          '<div class="grid g-2">' +
            UI.field(t("common.stage"), '<select class="select" name="stage">' +
              window.NEXORA_DATA.STAGES.map((s) => '<option value="' + s.id + '">' + esc(getLang() === "ar" ? s.nameAr : s.nameEn) + "</option>").join("") + "</select>") +
            UI.field(t("admin.gradeNumber"), '<input class="input" type="number" name="grade" min="1" max="12" value="7">') +
          "</div>" +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="grade-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#grade-save").addEventListener("click", () => {
          const ar = m.root.querySelector('[name="ar"]').value.trim();
          const en = m.root.querySelector('[name="en"]').value.trim();
          const g = Number(m.root.querySelector('[name="grade"]').value);
          if (!ar || !en || !g) { toast(t("common.requiredField"), "err"); return; }
          if (Store.grades().some((x) => Number(x.grade) === g)) { toast(t("common.error"), "err"); return; }
          Store.db.grades.push({ stage: m.root.querySelector('[name="stage"]').value, grade: g, ar, en });
          Store.save(); m.close(); toast(t("admin.added"), "ok"); App.render();
        });
      });

      root.querySelectorAll("[data-del-subject]").forEach((b) => b.addEventListener("click", async () => {
        const id = b.getAttribute("data-del-subject");
        const used = Store.allLessons().some((l) => l.subjectId === id) || Store.allQuizzes().some((q) => q.subjectId === id);
        if (used) { toast(t("admin.cannotDeleteInUse"), "err"); return; }
        const ok = await UI.confirmDialog(t("common.delete"), t("planner.deleteConfirm"), t("common.delete"));
        if (!ok) return;
        Store.db.subjects = Store.subjects().filter((s) => s.id !== id); Store.save(); App.render();
      }));
      root.querySelectorAll("[data-del-grade]").forEach((b) => b.addEventListener("click", async () => {
        const [stage, grade] = b.getAttribute("data-del-grade").split(":");
        const ok = await UI.confirmDialog(t("common.delete"), t("planner.deleteConfirm"), t("common.delete"));
        if (!ok) return;
        Store.db.grades = Store.grades().filter((g) => !(g.stage === stage && Number(g.grade) === Number(grade)));
        Store.save(); App.render();
      }));
    }
  };


  /* ---------------- platform reports ---------------- */
  window.Views.reports2 = {
    title: () => t("nav.reports"),
    render: (ctx) => {
      if (!guard(ctx, ["admin"])) return denied();
      const students = Store.usersByRole("student");
      const rows = students.map((s) => {
        const st = Store.stats(s.id);
        return {
          id: s.id, name: window.uname ? window.uname(s) : s.name, email: s.email, grade: Store.gradeName(s.grade),
          attempts: st.attempts, avg: st.avgPct, lessons: st.lessonsDone, focus: st.focusMinutes
        };
      }).sort((a, b) => b.avg - a.avg);
      const totalAttempts = Store.all("attempts").length;
      const platformAvg = rows.length ? Math.round(rows.reduce((a, r) => a + r.avg, 0) / rows.length) : 0;
      const focusTotal = Store.all("focus").reduce((a, f) => a + (f.minutes || 0), 0);
      const lessonsDone = Store.all("completedLessons").length;

      const table = rows.length ? '<div class="table-wrap"><table class="table"><thead><tr>' +
        "<th>" + esc(t("common.name")) + "</th><th>" + esc(t("common.grade")) + "</th><th>" + esc(t("analytics.attempts")) +
        "</th><th>" + esc(t("analytics.avgScore")) + "</th><th>" + esc(t("dash.lessonsDone")) + "</th><th>" + esc(t("dash.studyMinutes")) + "</th></tr></thead><tbody>" +
        rows.map((r) => "<tr><td>" + esc(r.name) + "</td><td>" + esc(r.grade) + "</td><td>" + num(r.attempts) + "</td>" +
          '<td><span class="badge ' + (r.avg >= 80 ? "ok" : r.avg >= 50 ? "warn" : "danger") + '">' + num(r.avg) + "%</span></td>" +
          "<td>" + num(r.lessons) + "</td><td>" + num(r.focus) + "</td></tr>").join("") +
        "</tbody></table></div>" : emptyState("users", t("admin.noStudents"), "");

      return { html: '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("admin.reportsTitle")) + '</h1><p class="sub">' + esc(t("admin.reportsSub")) + "</p></div>" +
          '<div class="head-actions"><button class="btn btn-primary btn-sm" id="export-csv">' + Icon("download") + esc(t("admin.exportCsv")) + "</button></div></div>" +
        '<div class="grid g-4 mb-4">' +
          UI.statCard("users", t("admin.users"), num(Store.all("users").length), "") +
          UI.statCard("checkCircle", t("admin.totalAttempts"), num(totalAttempts), "") +
          UI.statCard("chart", t("admin.platformAvg"), num(platformAvg) + "%", "") +
          UI.statCard("clock", t("admin.focusTotal"), num(focusTotal), "") +
        "</div>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.perStudent")) + "</h3>" +
          '<span class="card-link muted">' + num(lessonsDone) + " " + esc(t("admin.lessonsCompleted")) + "</span></div>" + table + "</section></div>",
        mount: (root) => {
          const b = root.querySelector("#export-csv");
          if (b) b.addEventListener("click", () => {
            const head = ["name", "email", "grade", "attempts", "average", "lessons", "focus_minutes"];
            const lines = [head.join(",")].concat(rows.map((r) => [r.name, r.email, r.grade, r.attempts, r.avg, r.lessons, r.focus]
              .map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")));
            const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "nexora-report-" + Store.todayKey() + ".csv";
            a.click(); URL.revokeObjectURL(a.href);
            toast(t("common.download"), "ok");
          });
        } };
    }
  };

  /* ---------------- quiz builder ---------------- */
  let draft = null;
  function blankQuestion() {
    return { id: Store.uid("qq"), ar: "", en: "", optsAr: ["", "", "", ""], optsEn: ["", "", "", ""], correct: 0, expAr: "", expEn: "" };
  }
  function newDraft() {
    return { id: Store.uid("qz"), ar: "", en: "", subjectId: Store.subjects()[0].id, grade: 10, mins: 8, sample: false, custom: true, questions: [blankQuestion()] };
  }
  function draftFromQuiz(q) {
    return {
      id: q.id, ar: q.ar, en: q.en, subjectId: q.subjectId, grade: q.grade, mins: q.mins || 0,
      sample: false, custom: true,
      questions: (q.questions || []).map((x) => ({
        id: x.id, ar: x.ar, en: x.en,
        optsAr: (x.optsAr || []).slice(), optsEn: (x.optsEn || []).slice(),
        correct: x.correct || 0, expAr: x.expAr || "", expEn: x.expEn || ""
      }))
    };
  }

  function collect(root, d) {
    const val = (n) => { const el = root.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
    d.ar = val("quiz-ar"); d.en = val("quiz-en"); d.subjectId = val("quiz-subject");
    d.grade = Number(val("quiz-grade")) || d.grade; d.mins = Number(val("quiz-mins")) || 0;
    d.questions = d.questions.map((q, i) => ({
      id: q.id,
      ar: val("q" + i + "-ar"), en: val("q" + i + "-en"),
      optsAr: [0, 1, 2, 3].map((o) => val("q" + i + "-o" + o + "-ar")),
      optsEn: [0, 1, 2, 3].map((o) => val("q" + i + "-o" + o + "-en")),
      correct: Number(val("q" + i + "-correct")) || 0,
      expAr: val("q" + i + "-exp-ar"), expEn: val("q" + i + "-exp-en")
    }));
    return d;
  }

  function editorHtml(d) {
    const subjectOpts = Store.subjects().map((s) => '<option value="' + s.id + '" ' + (d.subjectId === s.id ? "selected" : "") + ">" + esc(getLang() === "ar" ? s.ar : s.en) + "</option>").join("");
    const gradeOpts = Store.grades().map((g) => '<option value="' + g.grade + '" ' + (Number(d.grade) === Number(g.grade) ? "selected" : "") + ">" + esc(getLang() === "ar" ? g.ar : g.en) + "</option>").join("");

    const qBlocks = d.questions.map((q, i) =>
      '<section class="card mb-4" data-q="' + i + '"><div class="card-head"><h3 class="card-title">' + esc(t("quizEdit.question", { n: num(i + 1) })) + "</h3>" +
        (d.questions.length > 1 ? '<button class="btn btn-ghost btn-sm" data-remove-q="' + i + '" style="margin-inline-start:auto">' + Icon("trash") + esc(t("quizEdit.removeQuestion")) + "</button>" : "") + "</div>" +
        '<div class="grid g-2">' +
          UI.field(t("quizEdit.questionAr"), '<input class="input" name="q' + i + '-ar" value="' + esc(q.ar) + '">') +
          UI.field(t("quizEdit.questionEn"), '<input class="input" name="q' + i + '-en" value="' + esc(q.en) + '">') +
        "</div>" +
        [0, 1, 2, 3].map((o) =>
          '<div class="grid g-2" style="align-items:end">' +
            UI.field(t("quizEdit.optionAr", { n: num(o + 1) }), '<input class="input" name="q' + i + '-o' + o + '-ar" value="' + esc(q.optsAr[o] || "") + '">') +
            UI.field(t("quizEdit.optionEn", { n: num(o + 1) }), '<input class="input" name="q' + i + '-o' + o + '-en" value="' + esc(q.optsEn[o] || "") + '">') +
          "</div>").join("") +
        '<div class="grid g-2">' +
          UI.field(t("quizEdit.correct"), '<select class="select" name="q' + i + '-correct">' +
            [0, 1, 2, 3].map((o) => '<option value="' + o + '" ' + (Number(q.correct) === o ? "selected" : "") + ">" + "ABCD"[o] + "</option>").join("") + "</select>") +
          UI.field(t("quizEdit.explanation") + " (" + t("settings.arabic") + ")", '<input class="input" name="q' + i + '-exp-ar" value="' + esc(q.expAr) + '">') +
        "</div>" +
        UI.field(t("quizEdit.explanation") + " (" + t("settings.english") + ")", '<input class="input" name="q' + i + '-exp-en" value="' + esc(q.expEn) + '">') +
      "</section>").join("");

    return '<div class="page">' +
      '<div class="page-head"><div><a class="muted" href="#/app/quizedit" style="font-size:.82rem">← ' + esc(t("quizEdit.list")) + "</a>" +
        '<h1 style="margin-top:6px">' + esc(d.custom && Store.quiz(d.id) ? t("quizEdit.edit") : t("quizEdit.new")) + "</h1>" +
        '<p class="sub">' + esc(t("quizEdit.sub")) + "</p></div>" +
        '<div class="head-actions"><button class="btn btn-primary btn-sm" id="save-quiz">' + Icon("save") + esc(t("quizEdit.save")) + "</button></div></div>" +
      '<section class="card mb-4"><div class="card-head"><h3 class="card-title">' + esc(t("quizEdit.meta")) + "</h3></div>" +
        '<div class="grid g-2">' +
          UI.field(t("common.title") + " (" + t("settings.arabic") + ")", '<input class="input" name="quiz-ar" value="' + esc(d.ar) + '">') +
          UI.field(t("common.title") + " (" + t("settings.english") + ")", '<input class="input" name="quiz-en" value="' + esc(d.en) + '">') +
        "</div>" +
        '<div class="grid g-3">' +
          UI.field(t("common.subject"), '<select class="select" name="quiz-subject">' + subjectOpts + "</select>") +
          UI.field(t("common.grade"), '<select class="select" name="quiz-grade">' + gradeOpts + "</select>") +
          UI.field(t("quizEdit.minutes"), '<input class="input" type="number" name="quiz-mins" min="0" max="120" value="' + esc(d.mins) + '">') +
        "</div></section>" +
      qBlocks +
      '<div class="row between"><button class="btn btn-soft" id="add-q">' + Icon("plus") + esc(t("quizEdit.addQuestion")) + "</button>" +
        '<button class="btn btn-primary" id="save-quiz-2">' + Icon("save") + esc(t("quizEdit.save")) + "</button></div>" +
      '<p class="hint mt-4">' + esc(t("quizEdit.copyNote")) + "</p></div>";
  }

  function save(root) {
    collect(root, draft);
    if (!draft.ar.trim() && !draft.en.trim()) { toast(t("common.requiredField"), "err"); return; }
    const qs = draft.questions.filter((q) => (q.ar || q.en) && q.optsAr.filter((o) => o.trim()).length >= 2);
    if (!qs.length) { toast(t("quizEdit.needQuestions"), "err"); return; }
    const quiz = {
      id: draft.id, ar: draft.ar || draft.en, en: draft.en || draft.ar,
      subjectId: draft.subjectId, grade: Number(draft.grade) || 10, mins: Number(draft.mins) || 0,
      sample: false, custom: true, createdBy: App.user ? App.user.id : null, createdAt: new Date().toISOString(),
      questions: qs.map((q, i) => ({
        id: String(i + 1), ar: q.ar || q.en, en: q.en || q.ar,
        optsAr: q.optsAr.map((o, k) => o || q.optsEn[k] || ""), optsEn: q.optsEn.map((o, k) => o || q.optsAr[k] || ""),
        correct: q.correct, expAr: q.expAr, expEn: q.expEn
      }))
    };
    const idx = Store.db.customQuizzes.findIndex((x) => x.id === quiz.id);
    if (idx >= 0) Store.db.customQuizzes[idx] = quiz; else Store.db.customQuizzes.push(quiz);
    Store.save();
    Store.logActivity(App.user.id, "quizEdit", { quizId: quiz.id });
    toast(t("quizEdit.saved"), "ok");
    draft = null;
    location.hash = "#/app/quizedit";
  }

  window.Views.quizedit = {
    title: () => t("nav.quizEditor"),
    render: (ctx) => {
      if (!guard(ctx, ["admin", "teacher"])) return denied();
      const id = ctx.params[0];
      if (id) {
        if (!draft || draft.id !== id) {
          const quiz = Store.quiz(id);
          if (!quiz) return { html: '<div class="page">' + emptyState("alert", t("common.error"), "") + "</div>" };
          draft = draftFromQuiz(quiz);
        }
        return { html: editorHtml(draft), mount: mountEditor };
      }

      const list = Store.allQuizzes();
      const rows = list.map((q) => {
        const custom = (Store.db.customQuizzes || []).some((c) => c.id === q.id);
        return "<tr><td><b>" + esc(L(q, "ar", "en")) + "</b></td><td>" + esc(Store.subjectName(q.subjectId)) + "</td>" +
          "<td>" + esc(Store.gradeName(q.grade)) + "</td><td>" + num((q.questions || []).length) + "</td>" +
          "<td>" + (custom ? '<span class="badge ok">' + esc(t("quizEdit.custom")) + "</span>" : sampleBadge()) + "</td>" +
          '<td><div class="row tight"><a class="btn btn-ghost btn-sm" href="#/app/quizedit/' + q.id + '">' + Icon("edit") + esc(t("common.edit")) + "</a>" +
          (custom ? '<button class="btn btn-ghost btn-sm" data-del-quiz="' + q.id + '">' + Icon("trash") + "</button>" : "") + "</div></td></tr>";
      }).join("");

      return { html: '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("quizEdit.title")) + '</h1><p class="sub">' + esc(t("quizEdit.sub")) + "</p></div>" +
          '<div class="head-actions"><button class="btn btn-primary btn-sm" id="new-quiz">' + Icon("plus") + esc(t("quizEdit.new")) + "</button></div></div>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("quizEdit.list")) + "</h3></div>" +
          '<div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("common.title")) + "</th><th>" + esc(t("common.subject")) + "</th><th>" +
          esc(t("common.grade")) + "</th><th>" + esc(t("common.questions")) + "</th><th>" + esc(t("common.type")) + "</th><th></th></tr></thead><tbody>" +
          rows + "</tbody></table></div></section></div>", mount: mountList };
    }
  };

  function mountList(root) {
    const b = root.querySelector("#new-quiz");
    if (b) b.addEventListener("click", () => {
      draft = newDraft();
      const created = draft.id;
      draft = null;
      location.hash = "#/app/quizedit/" + created;
      /* create the draft on the fly when the editor opens */
      window.__nxNewQuizDraft = created;
    });
    root.querySelectorAll("[data-del-quiz]").forEach((btn) => btn.addEventListener("click", async () => {
      const ok = await UI.confirmDialog(t("quizEdit.delete"), t("planner.deleteConfirm"), t("common.delete"));
      if (!ok) return;
      Store.db.customQuizzes = Store.db.customQuizzes.filter((q) => q.id !== btn.getAttribute("data-del-quiz"));
      Store.save(); App.render();
    }));
  }

  function mountEditor(root) {
    const goSave = () => save(root);
    const s1 = root.querySelector("#save-quiz"); if (s1) s1.addEventListener("click", goSave);
    const s2 = root.querySelector("#save-quiz-2"); if (s2) s2.addEventListener("click", goSave);
    const add = root.querySelector("#add-q");
    if (add) add.addEventListener("click", () => {
      collect(root, draft);
      draft.questions.push(blankQuestion());
      App.render();
    });
    root.querySelectorAll("[data-remove-q]").forEach((btn) => btn.addEventListener("click", () => {
      collect(root, draft);
      draft.questions.splice(Number(btn.getAttribute("data-remove-q")), 1);
      if (!draft.questions.length) draft.questions.push(blankQuestion());
      App.render();
    }));
  }

  /* patch the editor render so a brand-new quiz id opens an empty draft */
  const origRender = window.Views.quizedit.render;
  window.Views.quizedit.render = function (ctx) {
    const id = ctx.params[0];
    if (id && window.__nxNewQuizDraft === id) {
      draft = newDraft();
      draft.id = id;
      window.__nxNewQuizDraft = null;
    }
    return origRender(ctx);
  };
})();
