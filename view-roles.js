/* NEXORA — teacher, parent and admin views. Role-guarded. */
(function () {
  const { Icon, esc, uname, num, fmtDate, fmtDateTime, fmtDuration, barChart, statCard, badge, emptyState, sampleBadge } = UI;
  const D = window.NEXORA_DATA;
  window.Views = window.Views || {};

  function L(o, a, e) { return getLang() === "ar" ? o[a] : (o[e] || o[a]); }
  function denied() {
    return { html: '<div class="page">' + emptyState("lock", getLang() === "ar" ? "هذه الصفحة غير متاحة لدورك" : "This page is not available for your role", "") + "</div>" };
  }
  function myClasses(u) { return Store.where("classes", (c) => c.teacherId === u.id); }
  function classStudents(cls) { return (cls.studentIds || []).map((id) => Store.user(id)).filter(Boolean); }

  /* ================= TEACHER ================= */
  function teacherDash(ctx) {
    const u = ctx.user;
    const classes = myClasses(u);
    const students = [];
    classes.forEach((c) => classStudents(c).forEach((s) => { if (!students.find((x) => x.id === s.id)) students.push(s); }));
    const assignments = Store.where("assignments", (a) => a.teacherId === u.id);
    const pending = [];
    assignments.forEach((a) => (a.submissions || []).forEach((s) => { if (s.grade === null || s.grade === undefined) pending.push({ a, s }); }));
    const avg = students.length ? Math.round(students.reduce((acc, s) => acc + Store.stats(s.id).avgPct, 0) / students.length) : 0;

    const classCards = classes.length ? classes.map((c) => {
      const st = classStudents(c);
      return '<article class="lesson-card"><div class="row between"><b>' + esc(c.name) + '</b><span class="badge ghost">' + esc(Store.subjectName(c.subjectId)) + "</span></div>" +
        '<div class="meta"><span>' + esc(t("teacher.studentsCount", { n: num(st.length) })) + "</span><span>·</span><span>" + esc(t("common.code")) + ": " + esc(c.code) + "</span></div>" +
        '<div class="row tight">' + st.slice(0, 5).map((s) => '<span class="avatar sm" title="' + esc(uname(s)) + '">' + esc(uname(s).slice(0, 1)) + "</span>").join("") + "</div>" +
        '<a class="btn btn-sm btn-soft mt-2" href="#/app/students">' + esc(t("nav.students")) + "</a></article>";
    }).join("") : emptyState("users", t("common.empty"), t("common.emptyHint"), '<button class="btn btn-sm btn-primary" id="new-class">' + esc(t("teacher.newClass")) + "</button>");

    const pendingRows = pending.length ? pending.slice(0, 5).map((p) =>
      '<div class="row between" style="padding:9px 0;border-bottom:1px solid var(--line)">' +
        '<div><b style="font-size:.88rem">' + esc(p.s.studentId ? (Store.user(p.s.studentId) || {}).name : "") + "</b>" +
        '<div class="muted" style="font-size:.76rem">' + esc(L(p.a, "titleAr", "titleEn")) + "</div></div>" +
        '<a class="btn btn-sm btn-soft" href="#/app/assignments">' + esc(t("teacher.grade")) + "</a></div>").join("")
      : emptyState("checkCircle", t("teacher.noSubmissions"), "");

    return '<div class="page">' +
      '<div class="page-head"><div><h1>' + esc(t("teacher.title")) + '</h1><p class="sub">' + esc(t("teacher.sub")) + "</p></div>" +
        '<div class="head-actions"><button class="btn btn-primary btn-sm" id="new-class">' + Icon("plus") + esc(t("teacher.newClass")) + "</button></div></div>" +
      '<div class="grid g-4 mb-4">' +
        statCard("users", t("nav.classes"), num(classes.length), "") +
        statCard("graduation", t("common.students"), num(students.length), "") +
        statCard("book", t("nav.assignments"), num(assignments.length), "") +
        statCard("chart", t("teacher.avgClass"), num(avg) + "%", "") +
      "</div>" +
      '<div class="grid g-3">' +
        '<section class="card span-2"><div class="card-head"><h3 class="card-title">' + esc(t("teacher.myClasses")) + "</h3>" +
          '<a class="card-link" href="#/app/classes">' + esc(t("common.viewAll")) + "</a></div>" +
          '<div class="grid g-auto">' + classCards + "</div></section>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("teacher.submissions")) + "</h3></div>" + pendingRows + "</section>" +
      "</div>" +
      '<div class="banner info mt-4">' + Icon("info") + "<div>" + esc(t("teacher.progressNote")) + "</div></div>" +
      "</div>";
  }

  function newClassModal(u) {
    const m = UI.modal('<h3>' + esc(t("teacher.newClass")) + "</h3>" +
      UI.field(t("teacher.className"), '<input class="input" name="name" placeholder="' + esc(t("teacher.className")) + '">') +
      UI.field(t("common.subject"), '<select class="select" name="subject">' + D.SUBJECTS.map((s) => '<option value="' + s.id + '">' + esc(getLang() === "ar" ? s.ar : s.en) + "</option>").join("") + "</select>") +
      UI.field(t("common.grade"), '<select class="select" name="grade">' + D.GRADES.map((g) => '<option value="' + g.grade + '">' + esc(getLang() === "ar" ? g.ar : g.en) + "</option>").join("") + "</select>") +
      '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
      '<button class="btn btn-primary" id="class-save">' + esc(t("common.create")) + "</button></div>");
    m.root.querySelector("#class-save").addEventListener("click", () => {
      const name = m.root.querySelector('[name="name"]').value.trim();
      if (!name) { toast(t("common.requiredField"), "err"); return; }
      const code = "NX-" + name.replace(/\s+/g, "").slice(0, 6).toUpperCase() + "-" + Math.floor(100 + Math.random() * 900);
      Store.add("classes", { name, teacherId: u.id, subjectId: m.root.querySelector('[name="subject"]').value, grade: Number(m.root.querySelector('[name="grade"]').value), code, studentIds: [], createdAt: new Date().toISOString() });
      m.close(); toast(t("common.saved"), "ok"); App.render();
    });
  }

  window.Views.teacherDash = { render: (ctx) => ({ html: teacherDash(ctx), mount: (root, ctx) => {
    const b = root.querySelector("#new-class");
    if (b) b.addEventListener("click", () => newClassModal(ctx.user));
  } }) };

  window.Views.classes = {
    title: () => t("nav.classes"),
    render: (ctx) => {
      if (ctx.user.role !== "teacher") return denied();
      const u = ctx.user;
      const classes = myClasses(u);
      const cards = classes.map((c) => {
        const st = classStudents(c);
        return '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(c.name) + "</h3>" +
          '<span class="badge ghost">' + esc(t("common.code")) + ": " + esc(c.code) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("common.subject")) + "</span><span>" + esc(Store.subjectName(c.subjectId)) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("common.grade")) + "</span><span>" + esc(Store.gradeName(c.grade)) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("common.students")) + "</span><span>" + num(st.length) + "</span></div>" +
          '<div class="table-wrap mt-3"><table class="table"><thead><tr><th>' + esc(t("common.name")) + "</th><th>" + esc(t("analytics.avgScore")) + "</th><th>" + esc(t("common.progress")) + "</th></tr></thead><tbody>" +
          (st.length ? st.map((s) => {
            const ss = Store.stats(s.id);
            return "<tr><td>" + esc(uname(s)) + '</td><td><span class="badge ' + (ss.avgPct >= 80 ? "ok" : ss.avgPct >= 50 ? "warn" : "danger") + '">' + num(ss.avgPct) + "%</span></td><td>" + num(ss.lessonsDone) + " " + esc(t("common.lessons")) + "</td></tr>";
          }).join("") : '<tr><td colspan="3" class="muted">' + esc(t("common.empty")) + "</td></tr>") +
          "</tbody></table></div></section>";
      }).join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("nav.classes")) + "</h1></div>" +
        '<div class="head-actions"><button class="btn btn-primary btn-sm" id="new-class">' + Icon("plus") + esc(t("teacher.newClass")) + "</button></div></div>" +
        (classes.length ? '<div class="grid g-2">' + cards + "</div>" : '<div class="card">' + emptyState("users", t("common.empty"), t("common.emptyHint")) + "</div>") + "</div>";
    },
    mount: (root, ctx) => { const b = root.querySelector("#new-class"); if (b) b.addEventListener("click", () => newClassModal(ctx.user)); }
  };

  window.Views.assignments = {
    title: () => t("nav.assignments"),
    render: (ctx) => {
      if (ctx.user.role !== "teacher") return denied();
      const u = ctx.user;
      const list = Store.where("assignments", (a) => a.teacherId === u.id);
      const cards = list.map((a) => {
        const cls = Store.all("classes").find((c) => c.id === a.classId);
        const subs = a.submissions || [];
        return '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(L(a, "titleAr", "titleEn")) + "</h3>" +
          '<span class="badge ghost">' + esc(cls ? cls.name : "") + "</span></div>" +
          '<p class="muted" style="font-size:.86rem">' + esc(L(a, "descAr", "descEn")) + "</p>" +
          '<div class="row tight mb-2"><span class="badge">' + esc(t("common.dueDate")) + ": " + esc(fmtDate(a.due)) + "</span>" +
          '<span class="badge ghost">' + esc(t("teacher.submissions")) + ": " + num(subs.length) + "</span></div>" +
          '<div class="row between mt-4" style="border-top:1px solid var(--line);padding-top:10px"><b style="font-size:.86rem">' + esc(t("resource.title")) + "</b>" +
            '<button class="btn btn-ghost btn-sm" data-add-res="' + a.id + '">' + Icon("plus") + esc(t("resource.add")) + "</button></div>" +
          UI.resourceList(Store.where("resources", (r) => r.targetType === "assignment" && r.targetId === a.id), { canManage: true }) +
          (subs.length ? subs.map((s) => {
            const st = Store.user(s.studentId);
            return '<div class="task"><div style="flex:1"><div class="task-title">' + esc(st ? uname(st) : "—") + "</div>" +
              '<div class="task-meta"><span>' + esc(fmtDateTime(s.at)) + "</span><span>" + esc(s.text || "") + "</span></div></div>" +
              '<input class="input" type="number" min="0" max="100" placeholder="0-100" value="' + (s.grade === null || s.grade === undefined ? "" : s.grade) + '" style="width:90px" data-grade="' + a.id + ':' + s.studentId + '">' +
              '<input class="input" placeholder="' + esc(t("teacher.feedback")) + '" value="' + esc(s.feedback || "") + '" style="width:170px" data-feedback="' + a.id + ':' + s.studentId + '">' +
              '<button class="btn btn-sm btn-soft" data-save-grade="' + a.id + ':' + s.studentId + '">' + esc(t("teacher.submitGrade")) + "</button></div>";
          }).join("") : '<p class="hint">' + esc(t("teacher.noSubmissions")) + "</p>") +
          "</section>";
      }).join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("nav.assignments")) + "</h1></div>" +
        '<div class="head-actions"><button class="btn btn-primary btn-sm" id="new-assignment">' + Icon("plus") + esc(t("teacher.addAssignment")) + "</button></div></div>" +
        (list.length ? '<div class="stack" style="gap:16px">' + cards + "</div>" : '<div class="card">' + emptyState("book", t("common.empty"), t("common.emptyHint")) + "</div>") + "</div>";
    },
    mount: (root, ctx) => {
      const u = ctx.user;
      const b = root.querySelector("#new-assignment");
      if (b) b.addEventListener("click", () => {
        const classes = myClasses(u);
        if (!classes.length) { toast(t("common.empty"), "err"); return; }
        const m = UI.modal('<h3>' + esc(t("teacher.addAssignment")) + "</h3>" +
          UI.field(t("common.class"), '<select class="select" name="class">' + classes.map((c) => '<option value="' + c.id + '">' + esc(c.name) + "</option>").join("") + "</select>") +
          UI.field(t("common.title"), '<input class="input" name="title">') +
          UI.field(t("common.description"), '<textarea class="textarea" name="desc"></textarea>') +
          UI.field(t("common.dueDate"), '<input class="input" type="date" name="due" value="' + Store.addDays(Store.todayKey(), 7) + '">') +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="as-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#as-save").addEventListener("click", () => {
          const g = (n) => m.root.querySelector('[name="' + n + '"]').value;
          if (!g("title").trim()) { toast(t("common.requiredField"), "err"); return; }
          const cls = classes.find((c) => c.id === g("class"));
          Store.add("assignments", { classId: g("class"), teacherId: u.id, titleAr: g("title"), titleEn: g("title"), descAr: g("desc"), descEn: g("desc"), subjectId: cls.subjectId, due: g("due"), createdAt: new Date().toISOString(), submissions: [] });
          m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });
      root.querySelectorAll("[data-add-res]").forEach((b) => b.addEventListener("click", () => {
        UI.resourceModal("assignment", b.getAttribute("data-add-res"), () => App.render());
      }));
      root.querySelectorAll("[data-del-resource]").forEach((b) => b.addEventListener("click", () => {
        Store.remove("resources", b.getAttribute("data-del-resource")); App.render();
      }));
      root.querySelectorAll("[data-save-grade]").forEach((btn) => btn.addEventListener("click", () => {
        const [aid, sid] = btn.getAttribute("data-save-grade").split(":");
        const a = Store.all("assignments").find((x) => x.id === aid);
        if (!a) return;
        const sub = (a.submissions || []).find((s) => s.studentId === sid);
        if (!sub) return;
        const gradeEl = root.querySelector('[data-grade="' + aid + ":" + sid + '"]');
        const fbEl = root.querySelector('[data-feedback="' + aid + ":" + sid + '"]');
        sub.grade = gradeEl && gradeEl.value !== "" ? Number(gradeEl.value) : null;
        sub.feedback = fbEl ? fbEl.value : "";
        Store.save();
        Store.notify(sid, "تم تصحيح واجب: " + a.titleAr, "Assignment graded: " + a.titleEn, sub.grade !== null ? String(sub.grade) : "", "");
        toast(t("common.saved"), "ok");
      }));
    }
  };

  window.Views.students = {
    title: () => t("nav.students"),
    render: (ctx) => {
      if (ctx.user.role !== "teacher" && ctx.user.role !== "admin") return denied();
      const u = ctx.user;
      const ids = [];
      if (u.role === "teacher") myClasses(u).forEach((c) => (c.studentIds || []).forEach((id) => { if (!ids.includes(id)) ids.push(id); }));
      else Store.usersByRole("student").forEach((s) => ids.push(s.id));
      const rows = ids.map((id) => Store.user(id)).filter(Boolean).map((s) => {
        const st = Store.stats(s.id);
        return "<tr><td><div class=\"row tight\"><span class=\"avatar sm\">" + esc(uname(s).slice(0, 1)) + "</span>" + esc(uname(s)) + "</div></td>" +
          "<td>" + esc(Store.gradeName(s.grade)) + "</td>" +
          '<td><span class="badge ' + (st.avgPct >= 80 ? "ok" : st.avgPct >= 50 ? "warn" : "danger") + '">' + num(st.avgPct) + "%</span></td>" +
          "<td>" + num(st.attempts) + "</td><td>" + esc(fmtDuration(st.focusMinutes)) + "</td>" +
          '<td><a class="btn btn-sm btn-ghost" href="#/app/analytics/' + s.id + '">' + esc(t("parent.viewProgress")) + "</a></td></tr>";
      }).join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("nav.students")) + "</h1><p class=\"sub\">" + esc(t("teacher.progressNote")) + "</p></div></div>" +
        '<div class="card tight"><div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("common.name")) + "</th><th>" + esc(t("common.grade")) + "</th><th>" + esc(t("analytics.avgScore")) + "</th><th>" + esc(t("analytics.attempts")) + "</th><th>" + esc(t("dash.studyMinutes")) + "</th><th></th></tr></thead><tbody>" +
        (rows || '<tr><td colspan="6" class="muted">' + esc(t("common.empty")) + "</td></tr>") + "</tbody></table></div></div></div>";
    }
  };

  /* ================= PARENT ================= */
  function parentDash(ctx) {
    const u = ctx.user;
    const kids = (u.childIds || []).map((id) => Store.user(id)).filter(Boolean);
    const cards = kids.length ? kids.map((k) => {
      const st = Store.stats(k.id);
      return '<section class="card"><div class="card-head"><span class="avatar">' + esc(uname(k).slice(0, 1)) + "</span>" +
        '<div><h3 class="card-title">' + esc(uname(k)) + '</h3><div class="card-sub">' + esc(Store.gradeName(k.grade)) + "</div></div>" +
        '<a class="card-link" href="#/app/analytics/' + k.id + '">' + esc(t("parent.viewProgress")) + "</a></div>" +
        '<div class="grid g-3" style="gap:8px">' +
          statCard("chart", t("analytics.avgScore"), num(st.avgPct) + "%", "") +
          statCard("book", t("dash.lessonsDone"), num(st.lessonsDone), "") +
          statCard("clock", t("dash.studyMinutes"), num(st.weekMinutes), t("common.week")) +
        "</div>" +
        (st.exams.length ? '<div class="mt-3"><b style="font-size:.84rem">' + esc(t("parent.exams")) + "</b>" +
          st.exams.slice(0, 3).map((e) => '<div class="kv"><span>' + esc(L(e, "title", "titleEn")) + "</span><span>" + esc(fmtDate(e.date)) + "</span></div>").join("") + "</div>" : "") +
        "</section>";
    }).join("") : emptyState("users", t("parent.noChildren"), "", '<a class="btn btn-sm btn-primary" href="#/app/children">' + esc(t("parent.linkChild")) + "</a>");

    const notifs = Store.where("notifications", (n) => n.userId === u.id).slice(-5).reverse();
    return '<div class="page">' +
      '<div class="page-head"><div><h1>' + esc(t("parent.title")) + '</h1><p class="sub">' + esc(t("parent.sub")) + "</p></div>" +
        '<div class="head-actions"><a class="btn btn-primary btn-sm" href="#/app/children">' + Icon("link") + esc(t("parent.linkChild")) + "</a></div></div>" +
      '<div class="grid g-2 mb-4">' + cards + "</div>" +
      '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("parent.notificationsTitle")) + "</h3></div>" +
        (notifs.length ? notifs.map((n) => '<div class="tl-item"><div class="t">' + esc(getLang() === "ar" ? n.titleAr : n.titleEn) + '</div><div class="d">' + esc(fmtDateTime(n.at)) + "</div></div>").join("") : '<p class="hint">' + esc(t("common.empty")) + "</p>") +
      "</section>" +
      '<div class="banner info mt-4">' + Icon("shield") + "<div>" + esc(t("parent.privacyNote")) + "</div></div></div>";
  }

  window.Views.parentDash = { render: (ctx) => ({ html: parentDash(ctx), mount: () => {} }) };

  window.Views.children = {
    title: () => t("nav.children"),
    render: (ctx) => {
      if (ctx.user.role !== "parent") return denied();
      const u = ctx.user;
      const kids = (u.childIds || []).map((id) => Store.user(id)).filter(Boolean);
      const cards = kids.length ? kids.map((k) => {
        const st = Store.stats(k.id);
        return '<section class="card"><div class="card-head"><span class="avatar lg">' + esc(uname(k).slice(0, 1)) + "</span>" +
          '<div><h3 class="card-title">' + esc(uname(k)) + '</h3><div class="card-sub">' + esc(Store.gradeName(k.grade)) + " · " + esc(k.email) + "</div></div></div>" +
          '<div class="kv"><span>' + esc(t("analytics.avgScore")) + "</span><span>" + num(st.avgPct) + "%</span></div>" +
          '<div class="kv"><span>' + esc(t("dash.lessonsDone")) + "</span><span>" + num(st.lessonsDone) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("dash.studyMinutes")) + "</span><span>" + esc(fmtDuration(st.weekMinutes)) + "</span></div>" +
          '<a class="btn btn-soft btn-block mt-3" href="#/app/analytics/' + k.id + '">' + esc(t("parent.viewProgress")) + "</a></section>";
      }).join("") : emptyState("users", t("parent.noChildren"), "");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("parent.linked")) + "</h1></div></div>" +
        '<div class="card mb-4"><div class="card-head"><h3 class="card-title">' + esc(t("parent.linkChild")) + "</h3></div>" +
          '<form id="link-form" class="row" style="gap:8px;align-items:flex-end">' +
            '<div class="field" style="flex:1;margin:0"><label class="label">' + esc(t("parent.linkCode")) + '</label>' +
            '<input class="input" id="link-code" placeholder="YSM-2041"></div>' +
            '<button class="btn btn-primary" type="submit">' + Icon("link") + esc(t("parent.linkChild")) + "</button>" +
          "</form>" +
          '<p class="hint mt-2">' + esc(t("parent.privacyNote")) + "</p></div>" +
        (kids.length ? '<div class="grid g-2">' + cards + "</div>" : '<div class="card">' + cards + "</div>") +
        "</div>";
    },
    mount: (root, ctx) => {
      const form = root.querySelector("#link-form");
      if (form) form.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = String(root.querySelector("#link-code").value || "").trim().toUpperCase();
        const student = Store.all("users").find((x) => x.role === "student" && String(x.linkCode || "").toUpperCase() === code);
        if (!student) { toast(t("parent.linkFail"), "err"); return; }
        const u = Store.user(ctx.user.id);
        u.childIds = u.childIds || [];
        if (!u.childIds.includes(student.id)) u.childIds.push(student.id);
        student.parentIds = student.parentIds || [];
        if (!student.parentIds.includes(u.id)) student.parentIds.push(u.id);
        Store.save();
        Store.notify(student.id, "تم ربط حساب ولي أمر", "A parent account was linked", "", "");
        toast(t("parent.linkSuccess"), "ok"); App.render();
      });
    }
  };

  window.Views.reports = {
    title: () => t("nav.reports"),
    render: (ctx) => {
      if (ctx.user.role !== "parent" && ctx.user.role !== "teacher") return denied();
      const u = ctx.user;
      const ids = u.role === "parent" ? (u.childIds || []) : myClasses(u).reduce((acc, c) => acc.concat(c.studentIds || []), []);
      const kids = ids.map((id) => Store.user(id)).filter(Boolean);
      const cards = kids.map((k) => {
        const st = Store.stats(k.id);
        const items = st.week.map((w) => ({ label: new Date(w.key + "T00:00:00").toLocaleDateString(getLang() === "ar" ? "ar-EG" : "en-GB", { weekday: "short" }), value: w.minutes }));
        return '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(uname(k)) + "</h3>" +
          '<span class="badge">' + num(st.avgPct) + "%</span></div>" + barChart(items, { height: 140 }) + "</section>";
      }).join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("nav.reports")) + '</h1><p class="sub">' + esc(t("analytics.sub")) + "</p></div></div>" +
        (kids.length ? '<div class="grid g-2">' + cards + "</div>" : '<div class="card">' + emptyState("chart", t("analytics.emptyState"), "") + "</div>") + "</div>";
    }
  };

  /* ================= ADMIN ================= */
  function adminDash(ctx) {
    const users = Store.all("users");
    const students = users.filter((x) => x.role === "student");
    const attempts = Store.all("attempts");
    const activity = Store.all("activity").slice().sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 8);
    return '<div class="page">' +
      '<div class="page-head"><div><h1>' + esc(t("admin.title")) + '</h1><p class="sub">' + esc(t("admin.sub")) + "</p></div></div>" +
      '<div class="grid g-4 mb-4">' +
        statCard("users", t("admin.users"), num(users.length), t("admin.usersCount", { n: num(users.length) })) +
        statCard("graduation", t("common.students"), num(students.length), "") +
        statCard("checkCircle", t("common.quizzes"), num(Store.allQuizzes().length), t("admin.quizzesCount", { n: num(Store.allQuizzes().length) })) +
        statCard("chart", t("analytics.attempts"), num(attempts.length), "") +
      "</div>" +
      '<div class="grid g-2 mb-4">' +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.platformStats")) + "</h3></div>" +
          '<div class="kv"><span>' + esc(t("admin.lessonsCount", { n: "" })) + "</span><span>" + num(Store.allLessons().length) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("common.teachers")) + "</span><span>" + num(users.filter((x) => x.role === "teacher").length) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("common.parents")) + "</span><span>" + num(users.filter((x) => x.role === "parent").length) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("nav.classes")) + "</span><span>" + num(Store.all("classes").length) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("admin.emptySlots")) + '</span><span class="badge warn">' + num(Store.allLessons().filter((l) => (l.videoSlot || l.type === "video") && !l.videoUrl).length) + "</span></div></section>" +
        '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.integrations")) + "</h3></div>" +
          '<p class="hint">' + esc(t("admin.integrationsNote")) + "</p>" +
          '<div class="kv"><span>Supabase (auth + database)</span><span class="badge warn">' + esc(t("common.notConnected")) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("nav.assistant")) + "</span><span class=\"badge warn\">" + esc(t("common.notConnected")) + "</span></div>" +
          '<div class="kv"><span>File storage</span><span class="badge warn">' + esc(t("common.notConnected")) + "</span></div>" +
          '<div class="kv"><span>' + esc(t("nav.notifications")) + "</span><span class=\"badge ghost\">" + esc(t("common.savedLocally")) + "</span></div></section>" +
      "</div>" +
      '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("admin.activityLog")) + "</h3>" +
        '<a class="card-link" href="#/app/activity">' + esc(t("common.viewAll")) + "</a></div>" +
        (activity.length ? activity.map((a) => {
          const usr = Store.user(a.userId);
          return '<div class="tl-item"><div class="t">' + esc((usr ? uname(usr) : "—") + " · " + a.type) + '</div><div class="d">' + esc(fmtDateTime(a.at)) + "</div></div>";
        }).join("") : '<p class="hint">' + esc(t("admin.noActivity")) + "</p>") +
      "</section></div>";
  }
  window.Views.adminDash = { render: (ctx) => ({ html: adminDash(ctx), mount: () => {} }) };

  window.Views.users = {
    title: () => t("nav.users"),
    render: (ctx) => {
      if (ctx.user.role !== "admin") return denied();
      const rows = Store.all("users").map((x) =>
        "<tr><td><div class=\"row tight\"><span class=\"avatar sm\">" + esc(uname(x).slice(0, 1)) + "</span>" + esc(uname(x)) + "</div></td>" +
        "<td>" + esc(x.email) + "</td>" +
        '<td><select class="select" data-role="' + x.id + '" style="padding:5px 8px;font-size:.8rem">' +
        ["student", "teacher", "parent", "admin"].map((r) => '<option value="' + r + '" ' + (x.role === r ? "selected" : "") + ">" + esc(t("role." + r)) + "</option>").join("") + "</select></td>" +
        "<td>" + esc(fmtDate(Store.todayKey(x.createdAt))) + "</td>" +
        '<td><button class="btn btn-ghost btn-sm" data-del-user="' + x.id + '">' + Icon("trash") + "</button></td></tr>").join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("admin.users")) + '</h1><p class="sub">' + esc(t("admin.usersCount", { n: num(Store.all("users").length) })) + "</p></div></div>" +
        '<div class="card tight"><div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("common.name")) + "</th><th>" + esc(t("common.email")) + "</th><th>" + esc(t("common.role")) + "</th><th>" + esc(t("common.date")) + "</th><th></th></tr></thead><tbody>" + rows + "</tbody></table></div></div></div>";
    },
    mount: (root, ctx) => {
      root.querySelectorAll("[data-role]").forEach((sel) => sel.addEventListener("change", () => {
        const id = sel.getAttribute("data-role");
        if (id === ctx.user.id) { toast(t("common.error"), "err"); sel.value = ctx.user.role; return; }
        Store.updateUser(id, { role: sel.value }); toast(t("common.saved"), "ok");
      }));
      root.querySelectorAll("[data-del-user]").forEach((b) => b.addEventListener("click", async () => {
        const id = b.getAttribute("data-del-user");
        if (id === ctx.user.id) { toast(t("common.error"), "err"); return; }
        const ok = await UI.confirmDialog(t("admin.deleteUser"), t("planner.deleteConfirm"), t("common.delete"));
        if (!ok) return;
        Store.db.users = Store.db.users.filter((x) => x.id !== id); Store.save(); App.render();
      }));
    }
  };

  window.Views.content = {
    title: () => t("nav.content"),
    render: (ctx) => {
      if (ctx.user.role !== "admin" && ctx.user.role !== "teacher") return denied();
      const rows = Store.allLessons().map((l) =>
        "<tr><td>" + esc(L(l, "ar", "en")) + "</td><td>" + esc(Store.subjectName(l.subjectId)) + "</td><td>" + esc(Store.gradeName(l.grade)) + "</td>" +
        "<td>" + (l.sample ? sampleBadge() : '<span class="badge ok">' + esc(t("common.appName")) + "</span>") + "</td></tr>").join("");
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("admin.content")) + '</h1><p class="sub">' + esc(t("common.sampleHint")) + "</p></div>" +
        '<div class="head-actions"><button class="btn btn-primary btn-sm" id="add-lesson">' + Icon("plus") + esc(t("admin.addLesson")) + "</button></div></div>" +
        '<div class="card tight"><div class="table-wrap"><table class="table"><thead><tr><th>' + esc(t("common.title")) + "</th><th>" + esc(t("common.subject")) + "</th><th>" + esc(t("common.grade")) + "</th><th>" + esc(t("common.type")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div></div></div>";
    },
    mount: (root, ctx) => {
      const b = root.querySelector("#add-lesson");
      if (!b) return;
      b.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("admin.addLesson")) + "</h3>" +
          UI.field(t("common.title"), '<input class="input" name="title">') +
          '<div class="grid g-2">' +
            UI.field(t("common.subject"), '<select class="select" name="subject">' + D.SUBJECTS.map((s) => '<option value="' + s.id + '">' + esc(getLang() === "ar" ? s.ar : s.en) + "</option>").join("") + "</select>") +
            UI.field(t("common.grade"), '<select class="select" name="grade">' + D.GRADES.map((g) => '<option value="' + g.grade + '">' + esc(getLang() === "ar" ? g.ar : g.en) + "</option>").join("") + "</select>") +
          "</div>" +
          UI.field(t("common.description"), '<textarea class="textarea" name="body"></textarea>') +
          '<p class="hint">' + esc(t("common.sampleHint")) + "</p>" +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="lesson-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#lesson-save").addEventListener("click", () => {
          const g = (n) => m.root.querySelector('[name="' + n + '"]').value;
          if (!g("title").trim()) { toast(t("common.requiredField"), "err"); return; }
          Store.db.customLessons.push({
            id: Store.uid("cl"), grade: Number(g("grade")), subjectId: g("subject"), term: 1, unit: 1, mins: 8,
            ar: g("title"), en: g("title"), bodyAr: [g("body")], bodyEn: [g("body")], bulletsAr: [], bulletsEn: [],
            sample: false, createdBy: ctx.user.id, createdAt: new Date().toISOString()
          });
          Store.save(); m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });
    }
  };

  window.Views.activity = {
    title: () => t("nav.activity"),
    render: (ctx) => {
      if (ctx.user.role !== "admin") return denied();
      const list = Store.all("activity").slice().sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 100);
      return '<div class="page"><div class="page-head"><div><h1>' + esc(t("admin.activityLog")) + "</h1></div></div>" +
        '<div class="card">' + (list.length ? '<div class="tl">' + list.map((a) => {
          const usr = Store.user(a.userId);
          return '<div class="tl-item"><div class="t">' + esc((usr ? uname(usr) : "—") + " · " + a.type) + '</div><div class="d">' + esc(fmtDateTime(a.at)) + "</div></div>";
        }).join("") + "</div>" : '<p class="hint">' + esc(t("admin.noActivity")) + "</p>") + "</div></div>";
    }
  };
})();
