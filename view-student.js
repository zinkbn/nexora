/* NEXORA — student views: dashboard, library, lesson, analytics, future skills. */
(function () {
  /* Library lesson video: accept a YouTube link/id (embed + watch link) or a direct file URL. */
  function libVideo(url) {
    const raw = String(url || "").trim();
    if (!raw) return null;
    const yt = raw.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return { kind: "youtube", id: yt[1], embed: "https://www.youtube.com/embed/" + yt[1], watch: "https://www.youtube.com/watch?v=" + yt[1] };
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return { kind: "youtube", id: raw, embed: "https://www.youtube.com/embed/" + raw, watch: "https://www.youtube.com/watch?v=" + raw };
    return { kind: "file", src: raw };
  }

  const { Icon, esc, uname, num, fmtDate, fmtDateTime, fmtDuration, barChart, ring, statCard, badge, emptyState } = UI;
  const D = window.NEXORA_DATA;
  window.Views = window.Views || {};

  function dayName(i) {
    return getLang() === "ar" ? D.DAYS_AR[i] : D.DAYS_EN[i];
  }
  function shortDay(iso) {
    const d = new Date(iso + "T00:00:00");
    const loc = getLang() === "ar" ? "ar-EG" : "en-GB";
    return d.toLocaleDateString(loc, { weekday: "short" });
  }
  function L(obj, arKey, enKey) { return getLang() === "ar" ? obj[arKey] : (obj[enKey] || obj[arKey]); }

  /* =============== student dashboard =============== */
  function studentDashboard(ctx) {
    const u = ctx.user;
    const s = Store.stats(u.id);
    const lvl = Store.level(u.xp);
    const today = Store.todayKey();
    const tasks = Store.where("tasks", (x) => x.userId === u.id && x.date === today);
    const exams = s.exams.slice(0, 3);
    const doneLessons = Store.where("completedLessons", (c) => c.userId === u.id).slice().sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 4);
    const recs = recommendations(u, s);
    const badgesAll = Store.badgeList;

    const taskHtml = tasks.length ? tasks.map((x) =>
      '<div class="task ' + (x.done ? "done" : "") + '" data-task="' + x.id + '">' +
        '<button class="task-check" data-toggle-task="' + x.id + '" aria-label="' + esc(t("common.confirm")) + '">' + Icon("check") + "</button>" +
        '<div style="flex:1"><div class="task-title">' + esc(getLang() === "ar" ? x.title : (x.titleEn || x.title)) + "</div>" +
        '<div class="task-meta"><span>' + esc(Store.subjectName(x.subjectId)) + "</span><span>" + esc(t("planner.type" + (x.type || "study").charAt(0).toUpperCase() + (x.type || "study").slice(1))) + "</span></div></div>" +
      "</div>").join("") : emptyState("checkCircle", t("dash.noTasks"), "", '<a class="btn btn-sm btn-soft" href="#/app/planner">' + esc(t("dash.openPlanner")) + "</a>");

    const examHtml = exams.length ? exams.map((e) => {
      const left = Store.daysBetween(today, e.date);
      return '<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--line)">' +
        '<div><b style="font-size:.9rem">' + esc(getLang() === "ar" ? e.title : (e.titleEn || e.title)) + "</b>" +
        '<div class="muted" style="font-size:.76rem">' + esc(Store.subjectName(e.subjectId)) + " · " + esc(fmtDate(e.date, { weekday: "long", day: "numeric", month: "short" })) + "</div></div>" +
        '<span class="badge ' + (left <= 2 ? "danger" : left <= 5 ? "warn" : "") + '">' + (left === 0 ? esc(t("planner.examToday")) : esc(t("planner.daysLeft", { n: num(left) }))) + "</span></div>";
    }).join("") : emptyState("calendar", t("dash.noExams"), "", '<a class="btn btn-sm btn-soft" href="#/app/planner">' + esc(t("dash.openPlanner")) + "</a>");

    const weekItems = s.week.map((w) => ({ label: shortDay(w.key), value: w.minutes }));

    const lessonHtml = doneLessons.length ? doneLessons.map((c) => {
      const l = Store.lesson(c.lessonId); if (!l) return "";
      return '<a class="row between" href="#/app/lesson/' + l.id + '" style="padding:9px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none">' +
        '<div class="row tight"><span class="avatar sm">' + Icon(l.subjectId === "math" ? "sigma" : "book") + "</span>" +
        "<div><b style=\"font-size:.88rem\">" + esc(L(l, "ar", "en")) + '</b><div class="muted" style="font-size:.74rem">' + esc(Store.subjectName(l.subjectId)) + " · " + esc(fmtDate(Store.todayKey(c.at))) + "</div></div></div>" +
        '<span class="badge ok">' + Icon("check") + esc(t("library.done")) + "</span></a>";
    }).join("") : emptyState("book", t("dash.noLessons"), "", '<a class="btn btn-sm btn-soft" href="#/app/library">' + esc(t("nav.library")) + "</a>");

    const badgeHtml = badgesAll.map((b) => {
      const has = Store.hasBadge(u.id, b.id);
      return '<div class="stat" style="opacity:' + (has ? 1 : .45) + '"><div class="stat-top">' + Icon(has ? "award" : "lock") + esc(t("badge." + b.id)) + "</div>" +
        '<div class="stat-hint">' + esc(t("badge." + b.id + "Desc")) + "</div></div>";
    }).join("");

    const recHtml = recs.map((r) => '<div class="row tight" style="padding:8px 0;border-bottom:1px solid var(--line)">' + Icon("sparkles") +
      '<span style="font-size:.88rem">' + esc(r.text) + "</span>" +
      (r.href ? '<a class="btn btn-sm btn-ghost" style="margin-inline-start:auto" href="' + r.href + '">' + esc(t("common.viewAll")) + "</a>" : "") + "</div>").join("");

    const course = Store.courses()[0];
    const courseLessons = course ? Store.courseLessons(course) : [];
    const cp = course ? Store.courseProgress(u.id, course.id) : { doneLessonIds: [] };
    const coursePct = courseLessons.length ? Math.round((cp.doneLessonIds.length / courseLessons.length) * 100) : 0;
    const earned = Store.badgeList.filter((b) => Store.hasBadge(u.id, b.id)).length;

    const ringCard = (icon, label, value, pct, sub) =>
      '<div class="nx-ring-card"><div class="nx-ring">' + ring(pct, "") +
        '<span class="nx-ring-ic">' + Icon(icon) + "</span></div>" +
        '<b class="nx-ring-val">' + esc(String(value)) + "</b>" +
        '<i class="nx-ring-lbl">' + esc(label) + "</i>" +
        (sub ? '<span class="nx-ring-sub">' + esc(sub) + "</span>" : "") + "</div>";

    return '<div class="page nx-dash">' +

      /* ---- welcome hero + profile ---- */
      '<div class="nx-dash-top">' +
        '<section class="nx-welcome">' +
          '<div class="nx-welcome-copy">' +
            '<span class="nx-chip">' + Icon("sparkles") + esc(t("dash.greeting")) + "</span>" +
            "<h1>" + esc(uname(u)) + ' <span class="gold">' + esc(getLang() === "ar" ? "جاهز لجلسة تعلّم؟" : "ready to learn?") + "</span></h1>" +
            '<p>' + esc(t("dash.greetingSub")) + "</p>" +
            '<div class="row" style="gap:10px;flex-wrap:wrap">' +
              '<a class="nx-gold-btn sm" href="#/app/quizzes">' + Icon("checkCircle") + esc(t("quiz.quickChallenge")) + "</a>" +
              '<a class="nx-outline-btn sm" href="#/app/planner">' + Icon("calendar") + esc(t("dash.openPlanner")) + "</a>" +
            "</div>" +
          "</div>" +
          '<div class="nx-welcome-art"><img src="img-dash-hero.jpg" alt=""></div>' +
        "</section>" +

        '<section class="nx-profile">' +
          '<div class="nx-profile-head">' +
            '<span class="nx-avatar">' + esc(initials(uname(u))) + "</span>" +
            "<div><b>" + esc(uname(u)) + "</b><i>" + esc(Store.gradeName(u.grade)) + "</i></div>" +
          "</div>" +
          '<div class="nx-level-row">' +
            ring(lvl.pct) +
            '<div><div class="nx-level-n">' + esc(t("common.level")) + " " + num(lvl.level) + "</div>" +
            '<div class="nx-level-name">' + esc(t("level.name" + Math.min(5, lvl.level))) + "</div>" +
            '<div class="hint">' + num(u.xp) + " " + esc(t("common.xp")) + " · " + num(lvl.need) + " " + esc(t("dash.xpToNext")) + "</div></div>" +
          "</div>" +
          '<div class="nx-xp-bar"><i style="width:' + lvl.pct + '%"></i></div>' +
          '<div class="nx-profile-foot">' +
            '<a class="nx-mini-link" href="#/app/settings">' + Icon("user") + esc(t("nav.settings")) + "</a>" +
            '<a class="nx-mini-link" href="#/app/analytics">' + Icon("chart") + esc(t("nav.analytics")) + "</a>" +
          "</div>" +
        "</section>" +
      "</div>" +

      (u.demo ? '<div class="banner info">' + Icon("info") + "<div>" + esc(t("dash.demoBanner")) + "</div></div>" : "") +

      /* ---- stat rings ---- */
      '<div class="nx-rings">' +
        ringCard("clock", t("dash.studyMinutes"), fmtDuration(s.weekMinutes), Math.min(100, Math.round((s.weekMinutes / 300) * 100)), t("dash.weekHours")) +
        ringCard("book", t("dash.lessonsDone"), num(s.lessonsDone), Math.min(100, s.lessonsDone * 10), t("dash.completedOf", { done: num(s.lessonsDone), total: num(Store.allLessons().filter((l) => l.grade === u.grade).length) })) +
        ringCard("chart", t("dash.quizAvg"), num(s.avgPct) + "%", s.avgPct, num(s.attempts) + " " + t("analytics.attempts")) +
        ringCard("flame", t("dash.streak"), num(s.streak), Math.min(100, s.streak * 12), num(s.streak) + " " + t("common.days")) +
      "</div>" +

      '<div class="nx-dash-grid">' +

        /* ---- current course ---- */
        '<section class="card nx-course">' +
          '<div class="card-head"><h3 class="card-title">' + esc(getLang() === "ar" ? "أكمل من حيث توقفت" : "Pick up where you left off") + "</h3>" +
            '<a class="card-link" href="#/app/academy">' + esc(t("common.viewAll")) + "</a></div>" +
          (course ?
            '<a class="nx-course-row" href="#/app/course/' + course.id + '">' +
              '<img class="nx-course-banner" src="img-course.jpg" alt="">' +
              '<div class="nx-course-body"><b>' + esc(L(course, "ar", "en")) + "</b>" +
                '<span class="nx-course-meta">' + esc(Store.subjectName(course.subjectId)) + " · " + esc(Store.gradeName(course.grade)) + " · " + esc(t("academy.lessonsCount", { n: num(courseLessons.length) })) + "</span>" +
                '<span class="nx-progress"><i style="width:' + coursePct + '%"></i></span>' +
                '<span class="nx-course-pct">' + num(coursePct) + "% " + esc(getLang() === "ar" ? "مكتمل" : "complete") + "</span>" +
              "</div>" +
            "</a>" : emptyState("layers", t("common.empty"), t("common.emptyHint"))) +
        "</section>" +

        /* ---- exams ---- */
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("dash.upcomingExams")) + "</h3>" +
          '<a class="card-link" href="#/app/planner">' + esc(t("common.viewAll")) + "</a></div>" + examHtml + "</section>" +

        /* ---- achievements ---- */
        '<section class="card nx-ach">' +
          '<div class="card-head"><h3 class="card-title">' + esc(t("dash.achievements")) + "</h3>" +
            '<span class="card-link muted">' + num(earned) + "/" + num(Store.badgeList.length) + "</span></div>" +
          '<div class="nx-ach-art"><img src="img-badges-row.jpg" alt=""></div>' +
          '<div class="grid g-2" style="gap:8px">' + badgeHtml + "</div></section>" +

        /* ---- daily challenge ---- */
        '<section class="card nx-challenge">' +
          '<div class="card-head"><h3 class="card-title">' + esc(getLang() === "ar" ? "تحدي اليوم" : "Today\'s challenge") + "</h3></div>" +
          '<div class="nx-challenge-row">' +
            '<img src="img-gift.jpg" alt="">' +
            '<div><b>' + esc(getLang() === "ar" ? "اختبار سريع — 5 أسئلة" : "Quick quiz — 5 questions") + "</b>" +
              '<p>' + esc(getLang() === "ar" ? "أجب صح للحصول على نقاط XP وشارة جديدة." : "Answer correctly to earn XP and a new badge.") + "</p>" +
              '<a class="nx-gold-btn sm" href="#/app/quizzes">' + Icon("flame") + esc(t("quiz.quickChallenge")) + "</a></div>" +
          "</div></section>" +

        /* ---- calendar ---- */
        '<section class="card nx-cal">' +
          '<div class="card-head"><h3 class="card-title">' + esc(fmtDate(today, { month: "long", year: "numeric" })) + "</h3></div>" +
          monthCalendar(s.exams) + "</section>" +

        /* ---- weekly chart ---- */
        '<section class="card span-2"><div class="card-head"><h3 class="card-title">' + esc(t("dash.weeklyProgress")) + "</h3>" +
          '<span class="card-link muted">' + esc(t("dash.weekHours")) + ": " + esc(fmtDuration(s.weekMinutes)) + "</span></div>" +
          barChart(weekItems, { label: t("dash.weeklyProgress"), height: 190 }) +
          '<div class="legend mt-2"><span><i></i>' + esc(t("dash.studyMinutes")) + "</span></div></section>" +

        /* ---- tasks ---- */
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("dash.todayTasks")) + "</h3>" +
          '<a class="card-link" href="#/app/planner">' + esc(t("common.viewAll")) + "</a></div>" + taskHtml + "</section>" +

        /* ---- recommendations ---- */
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("dash.recommendations")) + "</h3></div>" +
          recHtml + '<p class="hint mt-3">' + esc(t("dash.recommendationsNote")) + "</p></section>" +

        /* ---- recent lessons ---- */
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("dash.recentLessons")) + "</h3></div>" + lessonHtml + "</section>" +

        /* ---- quick access ---- */
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("dash.quickAccess")) + "</h3></div>" +
          '<div class="grid g-2" style="gap:8px">' +
            quickLink("layers", "nav.academy", "#/app/academy") +
            quickLink("book", "nav.library", "#/app/library") +
            quickLink("checkCircle", "nav.quizzes", "#/app/quizzes") +
            quickLink("calendar", "nav.planner", "#/app/planner") +
            quickLink("chart", "nav.analytics", "#/app/analytics") +
            quickLink("sparkles", "nav.skills", "#/app/skills") +
            quickLink("bot", "nav.assistant", "#/app/assistant") +
          "</div></section>" +
      "</div></div>";
  }

  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).slice(0, 2);
    return parts.map((p) => p.charAt(0)).join("");
  }

  function monthCalendar(exams) {
    const now = new Date();
    const y = now.getFullYear(), m = now.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    const startDow = new Date(y, m, 1).getDay();
    const todayKey = Store.todayKey();
    const mark = {};
    exams.forEach((e) => { if (e.date && e.date.slice(0, 7) === todayKey.slice(0, 7)) mark[+e.date.slice(8, 10)] = true; });
    const dows = getLang() === "ar" ? ["أحد", "اثن", "ثلا", "أرب", "خمي", "جمع", "سبت"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    let cells = "";
    for (let i = 0; i < startDow; i++) cells += '<i class="cd empty"></i>';
    for (let d = 1; d <= days; d++) {
      const key = todayKey.slice(0, 8) + String(d).padStart(2, "0");
      cells += '<i class="cd' + (key === todayKey ? " today" : "") + (mark[d] ? " has" : "") + '">' + num(d) + "</i>";
    }
    return '<div class="cd-head">' + dows.map((x) => "<b>" + esc(x) + "</b>").join("") + '</div><div class="cd-grid">' + cells + "</div>";
  }

  function quickLink(icon, label, href) {
    return '<a class="btn btn-ghost" href="' + href + '" style="justify-content:flex-start">' + Icon(icon) + esc(t(label)) + "</a>";
  }

  function recommendations(u, s) {
    const out = [];
    const today = Store.todayKey();
    const weak = s.subjectScores.filter((x) => x.avg < 70).sort((a, b) => a.avg - b.avg)[0];
    const strong = s.subjectScores.filter((x) => x.avg >= 85).sort((a, b) => b.avg - a.avg)[0];
    const nextExam = s.exams[0];
    if (nextExam) {
      const left = Store.daysBetween(today, nextExam.date);
      if (left >= 0 && left <= 7) out.push({ text: t("dash.recExam", { subject: Store.subjectName(nextExam.subjectId), days: num(left) }), href: "#/app/planner" });
    }
    if (weak) out.push({ text: t("dash.recWeak", { subject: Store.subjectName(weak.subjectId), score: num(weak.avg) }), href: "#/app/quizzes" });
    if (!s.attempts) out.push({ text: t("dash.recTakeQuiz", { subject: Store.subjectName("math") }), href: "#/app/quizzes" });
    if (s.week[s.week.length - 1].minutes === 0) out.push({ text: t("dash.recFocus"), href: "#/app/planner" });
    if (strong) out.push({ text: t("dash.recStrong", { subject: Store.subjectName(strong.subjectId) }), href: "#/app/quizzes" });
    if (!out.length) out.push({ text: t("dash.recNoData"), href: "#/app/library" });
    return out.slice(0, 4);
  }

  window.Views.dashboard = {
    title: (ctx) => t("nav.dashboard"),
    render: (ctx) => {
      if (ctx.user.role === "teacher") return Views.teacherDash.render(ctx);
      if (ctx.user.role === "parent") return Views.parentDash.render(ctx);
      if (ctx.user.role === "admin") return Views.adminDash.render(ctx);
      return { html: studentDashboard(ctx), mount: mountStudentDash };
    }
  };

  function mountStudentDash(root) {
    root.querySelectorAll("[data-toggle-task]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-toggle-task");
      const task = Store.all("tasks").find((x) => x.id === id);
      if (!task) return;
      task.done = !task.done; Store.save();
      if (task.done) Store.logActivity(Store.session(), "task", { taskId: id });
      App.render();
    }));
  }

  /* =============== library =============== */
  let libState = { q: "", subject: "all", tab: "all", grade: "all" };

  window.Views.library = {
    title: () => t("nav.library"),
    render: (ctx) => {
      const u = ctx.user;
      const lessons = Store.allLessons();
      const savedIds = Store.where("saved", (s) => s.userId === u.id).map((s) => s.lessonId);
      const doneIds = Store.where("completedLessons", (c) => c.userId === u.id).map((c) => c.lessonId);
      const noteLessonIds = Store.where("notes", (n) => n.userId === u.id).map((n) => n.lessonId);
      const subjects = Array.from(new Set(lessons.map((l) => l.subjectId)));

      let list = lessons.slice();
      if (libState.grade !== "all") list = list.filter((l) => String(l.grade) === libState.grade);
      if (libState.subject !== "all") list = list.filter((l) => l.subjectId === libState.subject);
      if (libState.q) {
        const q = libState.q.toLowerCase();
        list = list.filter((l) => (l.ar + " " + l.en + " " + (l.bodyAr || []).join(" ") + " " + (l.bodyEn || []).join(" ")).toLowerCase().includes(q));
      }
      if (libState.tab === "saved") list = list.filter((l) => savedIds.includes(l.id));
      if (libState.tab === "notes") list = list.filter((l) => noteLessonIds.includes(l.id));
      if (libState.tab === "mine") list = list.filter((l) => l.grade === u.grade);

      const cards = list.map((l) => {
        const done = doneIds.includes(l.id);
        return '<article class="lesson-card"><div class="lesson-thumb">' + Icon(Store.subject(l.subjectId).icon || "book") + "</div>" +
          '<div class="row tight"><span class="badge ghost">' + esc(Store.subjectName(l.subjectId)) + "</span>" +
          (l.sample ? UI.sampleBadge() : "") + (done ? '<span class="badge ok">' + Icon("check") + "</span>" : "") + "</div>" +
          "<h4>" + esc(L(l, "ar", "en")) + "</h4>" +
          '<div class="meta"><span>' + esc(Store.gradeName(l.grade)) + "</span><span>·</span><span>" + esc(t("library.duration", { n: (l.mins ? num(l.mins) : "—") })) + "</span></div>" +
          '<a class="btn btn-sm btn-soft mt-2" href="#/app/lesson/' + l.id + '">' + esc(t(l.videoUrl ? "library.watchLesson" : "library.readLesson")) + "</a></article>";
      }).join("");

      const tabs = [["all", "library.allLessons"], ["mine", "common.grade"], ["saved", "library.saved"], ["notes", "library.myNotes"]]
        .map((tb) => '<button class="tab ' + (libState.tab === tb[0] ? "active" : "") + '" data-lib-tab="' + tb[0] + '">' + esc(t(tb[1])) + "</button>").join("");

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("library.title")) + '</h1><p class="sub">' + esc(t("library.sub")) + "</p></div>" +
        '<div class="head-actions">' + (list.some((l) => l.sample) ? '<span class="badge sample">' + esc(t("common.sample")) + "</span>" : "") + "</div></div>" +
        '<div class="card mb-4"><div class="tabs">' + tabs + "</div>" +
          '<div class="chip-row" role="group" aria-label="' + esc(t("common.grade")) + '">' +
            '<button class="chip ' + (libState.grade === "all" ? "active" : "") + '" data-lib-grade="all">' + esc(t("common.all")) + "</button>" +
            Store.grades().map((g) => '<button class="chip ' + (libState.grade === String(g.grade) ? "active" : "") + '" data-lib-grade="' + g.grade + '">' + esc(g.ar) + "</button>").join("") +
          "</div>" +
          '<div class="row" style="gap:10px">' +
            '<div style="position:relative;flex:1;min-width:200px">' + Icon("search", "") +
              '<input class="input" id="lib-search" placeholder="' + esc(t("library.search")) + '" value="' + esc(libState.q) + '" style="padding-inline-start:38px">' +
            "</div>" +
            '<select class="select" id="lib-subject" style="max-width:200px"><option value="all">' + esc(t("common.allSubjects")) + "</option>" +
              subjects.map((sid) => '<option value="' + sid + '" ' + (libState.subject === sid ? "selected" : "") + ">" + esc(Store.subjectName(sid)) + "</option>").join("") +
            "</select></div></div>" +
        (list.length ? '<div class="grid g-auto">' + cards + "</div>" :
          emptyState("book", t("common.empty"), t("common.emptyHint"))) +
        "</div>";
    },
    mount: (root) => {
      const search = root.querySelector("#lib-search");
      if (search) search.addEventListener("input", () => { libState.q = search.value; App.render(); setTimeout(() => { const s2 = document.querySelector("#lib-search"); if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); } }, 0); });
      const sel = root.querySelector("#lib-subject");
      if (sel) sel.addEventListener("change", () => { libState.subject = sel.value; App.render(); });
      root.querySelectorAll("[data-lib-tab]").forEach((b) => b.addEventListener("click", () => { libState.tab = b.getAttribute("data-lib-tab"); App.render(); }));
      root.querySelectorAll("[data-lib-grade]").forEach((b) => b.addEventListener("click", () => { libState.grade = b.getAttribute("data-lib-grade"); App.render(); }));
      const activeChip = root.querySelector(".chip-row .chip.active");
      if (activeChip && activeChip.scrollIntoView) activeChip.scrollIntoView({ block: "nearest", inline: "center" });
    }
  };

  /* =============== lesson detail =============== */
  window.Views.lesson = {
    title: () => t("common.lesson"),
    render: (ctx) => {
      const u = ctx.user;
      const id = ctx.params[0];
      const l = Store.lesson(id);
      if (!l) return { html: '<div class="page">' + emptyState("book", t("common.empty"), "") + "</div>" };
      const saved = Store.where("saved", (s) => s.userId === u.id && s.lessonId === id).length > 0;
      const done = Store.where("completedLessons", (c) => c.userId === u.id && c.lessonId === id).length > 0;
      const notes = Store.where("notes", (n) => n.userId === u.id && n.lessonId === id);
      const res = Store.where("resources", (r) => r.targetType === "lesson" && r.targetId === id);
      const canManage = u.role === "teacher" || u.role === "admin";
      const body = (getLang() === "ar" ? l.bodyAr : l.bodyEn) || [];
      const bullets = (getLang() === "ar" ? l.bulletsAr : l.bulletsEn) || [];
      const vid = l.videoUrl ? libVideo(l.videoUrl) : null;
      const slotPanel = l.videoSlot && !vid
        ? '<div class="card" style="border-style:dashed;background:transparent;margin-bottom:14px"><div class="empty">' + Icon("video") +
          "<strong>" + esc(t("academy.awaitingLink")) + '</strong><span class="muted" style="max-width:52ch">' + esc(t("academy.videoPending")) + "</span></div></div>"
        : "";
      const player = vid
        ? (vid.kind === "youtube"
          ? '<div class="skill-player" style="margin-bottom:14px"><iframe src="' + esc(vid.embed) + '?rel=0" title="' + esc(L(l, "ar", "en")) +
            '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'
          : '<div style="margin-bottom:14px;border-radius:var(--r-md);overflow:hidden;border:1px solid var(--line)"><video controls playsinline style="width:100%;display:block" src="' + esc(vid.src) + '"></video></div>')
        : slotPanel;

      return '<div class="page"><div class="page-head"><div>' +
        '<a class="muted" href="#/app/library" style="font-size:.82rem">← ' + esc(t("library.allLessons")) + "</a>" +
        "<h1 style=\"margin-top:6px\">" + esc(L(l, "ar", "en")) + "</h1>" +
        '<div class="row tight mt-2"><span class="badge ghost">' + esc(Store.subjectName(l.subjectId)) + "</span>" +
        '<span class="badge ghost">' + esc(Store.gradeName(l.grade)) + "</span>" +
        '<span class="badge ghost">' + esc(t("common.term") + " " + (l.term || 1)) + "</span>" +
        '<span class="badge ghost">' + esc(t("common.unit") + " " + (l.unit || 1)) + "</span>" +
        (l.sample ? UI.sampleBadge() : "") + "</div></div>" +
        '<div class="head-actions">' +
          (vid && vid.kind === "youtube" ? '<a class="btn btn-ghost btn-sm" href="' + esc(vid.watch) + '" target="_blank" rel="noopener">' + Icon("video") + esc(t("skills.openYouTube")) + "</a>" : "") +
          '<button class="btn btn-ghost btn-sm" id="btn-save">' + Icon("heart") + esc(t(saved ? "library.unsave" : "library.save")) + "</button>" +
          '<button class="btn ' + (done ? "btn-soft" : "btn-primary") + ' btn-sm" id="btn-done">' + Icon("check") + esc(t(done ? "library.done" : "library.markDone")) + "</button>" +
        "</div></div>" +

        '<div class="grid g-3">' +
          '<section class="card span-2"><div class="lesson-body">' + player +
            body.map((p) => "<p>" + esc(p) + "</p>").join("") +
            (bullets.length ? "<h4>" + esc(getLang() === "ar" ? "نقاط أساسية" : "Key points") + "</h4><ul>" + bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" : "") +
            (l.sample ? '<div class="note-box mt-4">' + esc(t("common.sampleHint")) + "</div>" : "") +
          "</div></section>" +
          '<aside class="stack">' +
            '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("resource.title")) + "</h3>" +
              (canManage ? '<button class="btn btn-ghost btn-sm" id="add-resource" style="margin-inline-start:auto">' + Icon("plus") + esc(t("resource.add")) + "</button>" : "") +
              "</div>" + UI.resourceList(res, { canManage }) +
              (canManage ? '<p class="hint mt-2">' + esc(t("resource.studentsSee")) + "</p>" : "") + "</section>" +
            '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("library.myNotes")) + "</h3></div>" +
              (notes.length ? notes.map((n) => '<div class="kv"><span style="color:var(--text-2)">' + esc(n.text) + '</span><span class="muted" style="font-weight:400;font-size:.74rem">' + esc(fmtDate(Store.todayKey(n.at))) + "</span></div>").join("") : '<p class="hint">' + esc(t("library.noNotes")) + "</p>") +
              '<form id="note-form" class="mt-3"><textarea class="textarea" id="note-text" placeholder="' + esc(t("library.notePlaceholder")) + '"></textarea>' +
              '<button class="btn btn-soft btn-sm mt-2" type="submit">' + Icon("plus") + esc(t("library.addNote")) + "</button></form></section>" +
            '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("common.details")) + "</h3></div>" +
              '<div class="kv"><span>' + esc(t("common.subject")) + "</span><span>" + esc(Store.subjectName(l.subjectId)) + "</span></div>" +
              '<div class="kv"><span>' + esc(t("common.grade")) + "</span><span>" + esc(Store.gradeName(l.grade)) + "</span></div>" +
              '<div class="kv"><span>' + esc(t("common.time")) + "</span><span>" + esc(t("library.duration", { n: (l.mins ? num(l.mins) : "—") })) + "</span></div>" +
              '<a class="btn btn-soft btn-block mt-3" href="#/app/quizzes">' + Icon("checkCircle") + esc(t("nav.quizzes")) + "</a></section>" +
          "</aside></div></div>";
    },
    mount: (root, ctx) => {
      const u = ctx.user, id = ctx.params[0];
      const saveBtn = root.querySelector("#btn-save");
      if (saveBtn) saveBtn.addEventListener("click", () => {
        const existing = Store.where("saved", (s) => s.userId === u.id && s.lessonId === id);
        if (existing.length) { existing.forEach((s) => Store.remove("saved", s.id)); toast(t("common.saved"), "ok"); }
        else { Store.add("saved", { userId: u.id, lessonId: id, at: new Date().toISOString() }); toast(t("common.saved"), "ok"); }
        App.render();
      });
      const doneBtn = root.querySelector("#btn-done");
      if (doneBtn) doneBtn.addEventListener("click", () => {
        const existing = Store.where("completedLessons", (c) => c.userId === u.id && c.lessonId === id);
        if (!existing.length) {
          Store.add("completedLessons", { userId: u.id, lessonId: id, at: new Date().toISOString() });
          Store.logActivity(u.id, "lesson", { lessonId: id });
          const fresh = Store.awardXp(u.id, 20);
          if (fresh.length) toast(t("quiz.badgeEarned", { badge: t("badge." + fresh[0]) }), "ok");
          else toast("+20 " + t("common.xp"), "ok");
        } else toast(t("library.done"), "ok");
        App.render();
      });
      const addRes = root.querySelector("#add-resource");
      if (addRes) addRes.addEventListener("click", () => UI.resourceModal("lesson", id, () => App.render()));
      root.querySelectorAll("[data-del-resource]").forEach((b) => b.addEventListener("click", () => {
        Store.remove("resources", b.getAttribute("data-del-resource")); App.render();
      }));
      const noteForm = root.querySelector("#note-form");
      if (noteForm) noteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = String(root.querySelector("#note-text").value || "").trim();
        if (!text) return;
        Store.add("notes", { userId: u.id, lessonId: id, text, at: new Date().toISOString() });
        toast(t("common.saved"), "ok"); App.render();
      });
    }
  };

  /* =============== analytics =============== */
  window.Views.analytics = {
    title: () => t("nav.analytics"),
    render: (ctx) => {
      const u = ctx.user;
      const target = ctx.params[0] && (u.role === "teacher" || u.role === "parent" || u.role === "admin") ? ctx.params[0] : u.id;
      const s = Store.stats(target);
      const totalMinutes = s.focusMinutes;
      const subjects = s.subjectScores.sort((a, b) => b.avg - a.avg);
      const strong = subjects.filter((x) => x.avg >= 80);
      const weak = subjects.filter((x) => x.avg < 70);
      const weekItems = s.week.map((w) => ({ label: shortDay(w.key), value: w.minutes }));

      const attemptsTable = s.lastAttempts.length ? '<div class="table-wrap"><table class="table"><thead><tr>' +
        "<th>" + esc(t("common.quiz")) + "</th><th>" + esc(t("common.score")) + "</th><th>" + esc(t("common.date")) + "</th></tr></thead><tbody>" +
        s.lastAttempts.map((a) => {
          const q = Store.quiz(a.quizId);
          return "<tr><td>" + esc(q ? L(q, "ar", "en") : a.quizId) + '</td><td><span class="badge ' + (a.pct >= 80 ? "ok" : a.pct >= 50 ? "warn" : "danger") + '">' + num(a.pct) + "%</span></td><td>" + esc(fmtDateTime(a.finishedAt)) + "</td></tr>";
        }).join("") + "</tbody></table></div>" : emptyState("chart", t("analytics.noQuizData"), t("analytics.emptyState"));

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("analytics.title")) + '</h1><p class="sub">' + esc(t("analytics.sub")) + "</p></div></div>" +
        '<div class="grid g-4 mb-4">' +
          statCard("clock", t("analytics.learningHours"), num(Math.round((totalMinutes / 60) * 10) / 10), t("common.hours")) +
          statCard("checkCircle", t("analytics.attempts"), num(s.attempts), t("common.quizzes")) +
          statCard("chart", t("analytics.avgScore"), num(s.avgPct) + "%", t("analytics.accuracy")) +
          statCard("trophy", t("analytics.bestScore"), num(s.bestPct) + "%", "") +
        "</div>" +
        '<div class="grid g-2 mb-4">' +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("analytics.weekly")) + "</h3></div>" +
            barChart(weekItems, { label: t("analytics.weekly"), height: 190 }) + "</section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("analytics.quizPerformance")) + "</h3></div>" +
            (subjects.length ? subjects.map((x) =>
              '<div style="margin-bottom:12px"><div class="row between" style="font-size:.84rem;font-weight:700"><span>' + esc(Store.subjectName(x.subjectId)) + "</span><span>" + num(x.avg) + "%</span></div>" +
              '<div class="progress thin mt-2"><i style="width:' + x.avg + '%"></i></div></div>').join("")
              : '<p class="hint">' + esc(t("analytics.noQuizData")) + "</p>") + "</section>" +
        "</div>" +
        '<div class="grid g-2 mb-4">' +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("analytics.strongSubjects")) + "</h3></div>" +
            (strong.length ? '<div class="row tight">' + strong.map((x) => '<span class="badge ok">' + esc(Store.subjectName(x.subjectId)) + " · " + num(x.avg) + "%</span>").join("") + "</div>"
              : '<p class="hint">' + esc(t("analytics.emptyState")) + "</p>") + "</section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("analytics.weakSubjects")) + "</h3></div>" +
            (weak.length ? '<div class="row tight">' + weak.map((x) => '<span class="badge warn">' + esc(Store.subjectName(x.subjectId)) + " · " + num(x.avg) + "%</span>").join("") + "</div>"
              : '<p class="hint">' + esc(t("analytics.emptyState")) + "</p>") + "</section>" +
        "</div>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("analytics.lastAttempts")) + "</h3></div>" + attemptsTable + "</section>" +
        "</div>";
    }
  };

  /* =============== future skills =============== */
  function skillPct(u, p) {
    const mine = Store.where("skillProgress", (x) => x.userId === u.id && x.pathId === p.id)[0];
    const done = mine ? mine.doneModules.length : 0;
    return { pct: Math.round((Math.min(done, p.modules) / p.modules) * 100), done: done >= p.modules };
  }

  window.Views.skills = {
    title: () => t("nav.skills"),
    render: (ctx) => {
      const u = ctx.user;
      const cards = D.SKILL_PATHS.map((p) => {
        const st = skillPct(u, p);
        return '<article class="lesson-card"><div class="lesson-thumb">' + Icon(p.icon || "sparkles") + "</div>" +
          '<div class="row tight"><span class="badge ghost">' + esc(t("skills.level" + p.level.charAt(0).toUpperCase() + p.level.slice(1))) + "</span>" +
          '<span class="badge ghost">' + esc(t("skills.unitOne")) + "</span>" +
          (st.done ? '<span class="badge ok">' + Icon("check") + esc(t("academy.done")) + "</span>" : "") + "</div>" +
          "<h4>" + esc(getLang() === "ar" ? p.ar : p.en) + "</h4>" +
          '<p class="hint" style="margin:0">' + esc(getLang() === "ar" ? p.descAr : p.descEn) + "</p>" +
          '<div class="progress thin"><i style="width:' + st.pct + '%"></i></div>' +
          '<div class="row between"><span class="hint">' + num(st.pct) + "%</span>" +
          '<a class="btn btn-sm btn-primary" href="#/app/skill/' + p.id + '">' + Icon("play") + esc(t("skills.watch")) + "</a></div></article>";
      }).join("");
      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("skills.title")) + '</h1><p class="sub">' + esc(t("skills.sub")) + "</p></div></div>" +
        '<div class="grid g-auto">' + cards + "</div>" +
        '<p class="hint mt-4">' + esc(t("skills.progressNote")) + "</p></div>";
    }
  };

  window.Views.skill = {
    title: (ctx) => {
      const p = D.SKILL_PATHS.find((x) => x.id === (ctx.params[0] || ""));
      return p ? (getLang() === "ar" ? p.ar : p.en) : t("nav.skills");
    },
    render: (ctx) => {
      const u = ctx.user;
      const idx = D.SKILL_PATHS.findIndex((x) => x.id === (ctx.params[0] || ""));
      const p = D.SKILL_PATHS[idx];
      if (!p) return { html: '<div class="page">' + emptyState("sparkles", t("common.empty"), "", '<a class="btn btn-sm btn-soft" href="#/app/skills">' + esc(t("skills.title")) + "</a>") + "</div>" };
      const st = skillPct(u, p);
      const v = p.video || {};
      const body = (getLang() === "ar" ? v.bodyAr : v.bodyEn) || [];
      const next = D.SKILL_PATHS[idx + 1] || null;

      const player = v.embed
        ? '<div class="skill-player"><iframe src="' + esc(v.embed) + '?rel=0" title="' + esc(getLang() === "ar" ? v.titleAr : v.titleEn) +
          '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'
        : '<div class="card" style="border-style:dashed;background:transparent"><div class="empty">' + Icon("video") +
          "<strong>" + esc(t("academy.video")) + '</strong><span class="muted">' + esc(t("academy.videoPending")) + "</span></div></div>";

      return '<div class="page">' +
        '<div class="page-head"><div><a class="muted" href="#/app/skills" style="font-size:.82rem">← ' + esc(t("skills.back")) + "</a>" +
          '<h1 style="margin-top:6px">' + esc(getLang() === "ar" ? p.ar : p.en) + "</h1>" +
          '<div class="row tight mt-2"><span class="badge ghost">' + esc(t("academy.module", { n: num(1) })) + "</span>" +
          '<span class="badge ghost">' + Icon("video") + esc(t("skills.videoLesson")) + "</span>" +
          '<span class="badge ghost">' + esc(t("skills.level" + p.level.charAt(0).toUpperCase() + p.level.slice(1))) + "</span>" +
          (st.done ? '<span class="badge ok">' + Icon("check") + esc(t("academy.done")) + "</span>" : "") + "</div></div>" +
          '<div class="head-actions"><a class="btn btn-ghost btn-sm" href="' + esc(v.watch || "#") + '" target="_blank" rel="noopener">' + Icon("video") + esc(t("skills.openYouTube")) + "</a>" +
          '<button class="btn ' + (st.done ? "btn-soft" : "btn-primary") + ' btn-sm" id="skill-done">' + Icon("check") + esc(st.done ? t("skills.unitDone") : t("skills.markUnitDone")) + "</button></div></div>" +
        '<div class="grid g-3"><div class="span-2 stack">' + player +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("skills.about")) + "</h3></div>" +
            body.map((par) => '<p style="line-height:1.9;color:var(--text-2)">' + esc(par) + "</p>").join("") +
          "</section></div>" +
          '<div class="stack"><section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("academy.progress")) + "</h3></div>" +
            '<div class="row between" style="font-size:.86rem;font-weight:800"><span>' + esc(t("skills.unitOne")) + "</span><span>" + num(st.pct) + "%</span></div>" +
            '<div class="progress mt-2"><i style="width:' + st.pct + '%"></i></div>' +
            '<p class="hint mt-3">' + esc(t("skills.progressNote")) + "</p>" +
            (next ? '<a class="btn btn-soft btn-sm mt-2" href="#/app/skill/' + next.id + '">' + esc(t("skills.next")) + " · " + esc(getLang() === "ar" ? next.ar : next.en) + "</a>" : "") +
          "</section></div>" +
        "</div></div>";
    },
    mount: (root, ctx) => {
      const btn = root.querySelector("#skill-done");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const p = D.SKILL_PATHS.find((x) => x.id === (ctx.params[0] || ""));
        if (!p) return;
        const u = ctx.user;
        let mine = Store.where("skillProgress", (x) => x.userId === u.id && x.pathId === p.id)[0];
        if (!mine) mine = Store.add("skillProgress", { userId: u.id, pathId: p.id, doneModules: [], startedAt: new Date().toISOString() });
        if (!mine.doneModules.length) {
          mine.doneModules.push(1);
          Store.save();
          Store.awardXp(u.id, 15);
          Store.logActivity(u.id, "skill", { pathId: p.id });
          toast("+" + 15 + " " + t("common.xp"), "ok");
        } else toast(t("common.saved"), "ok");
        App.render();
      });
    }
  };
})();
