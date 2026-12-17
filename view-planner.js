/* NEXORA — smart study planner: timetable, tasks, exams, focus timer, goals. */
(function () {
  const { Icon, esc, num, fmtDate, fmtDuration, emptyState, statCard, badge } = UI;
  const D = window.NEXORA_DATA;
  window.Views = window.Views || {};

  let tab = "timetable";
  const focus = { mode: "work", remaining: 25 * 60, running: false, iv: null, startedAt: null };

  function dayName(i) { return getLang() === "ar" ? D.DAYS_AR[i] : D.DAYS_EN[i]; }
  function subjectOptions(sel) {
    return D.SUBJECTS.map((s) => '<option value="' + s.id + '" ' + (sel === s.id ? "selected" : "") + ">" + esc(getLang() === "ar" ? s.ar : s.en) + "</option>").join("");
  }

  function stopFocus() { if (focus.iv) { clearInterval(focus.iv); focus.iv = null; } focus.running = false; }

  window.Views.planner = {
    title: () => t("nav.planner"),
    render: (ctx) => {
      const u = ctx.user;
      const today = Store.todayKey();
      const todayIdx = new Date().getDay();
      const s = Store.stats(u.id);
      const tasks = Store.where("tasks", (x) => x.userId === u.id);
      const exams = Store.where("exams", (x) => x.userId === u.id).sort((a, b) => (a.date < b.date ? -1 : 1));
      const slots = Store.where("timetable", (x) => x.userId === u.id);
      const goals = Store.where("goals", (x) => x.userId === u.id);

      const tabs = [
        ["timetable", "planner.tabTimetable", "calendar"],
        ["tasks", "planner.tabTasks", "checkCircle"],
        ["exams", "planner.tabExams", "clock"],
        ["focus", "planner.tabFocus", "target"],
        ["goals", "planner.tabGoals", "trophy"]
      ].map((x) => '<button class="tab ' + (tab === x[0] ? "active" : "") + '" data-tab="' + x[0] + '">' + esc(t(x[1])) + "</button>").join("");

      let body = "";

      if (tab === "timetable") {
        body = '<div class="row between mb-4"><h3 style="margin:0">' + esc(t("planner.tabTimetable")) + '</h3>' +
          '<button class="btn btn-primary btn-sm" id="add-slot">' + Icon("plus") + esc(t("planner.addSlot")) + "</button></div>" +
          '<div class="week">' + [0, 1, 2, 3, 4, 5, 6].map((d) => {
            const items = slots.filter((x) => Number(x.day) === d).sort((a, b) => (a.slot < b.slot ? -1 : 1));
            return '<div class="day-col ' + (d === todayIdx ? "today" : "") + '"><h5>' + esc(dayName(d)) + "</h5>" +
              (items.length ? items.map((it) =>
                '<div class="slot-item"><button class="del" data-del-slot="' + it.id + '" aria-label="' + esc(t("common.delete")) + '">×</button>' +
                "<b>" + esc(it.slot) + "</b>" + esc(Store.subjectName(it.subjectId)) +
                (it.note ? '<div class="muted" style="font-size:.72rem">' + esc(it.note) + "</div>" : "") + "</div>").join("")
                : '<div class="hint">' + esc(t("planner.emptyDay")) + "</div>") + "</div>";
          }).join("") + "</div>";
      }

      if (tab === "tasks") {
        const open = tasks.filter((x) => !x.done).sort((a, b) => (a.date < b.date ? -1 : 1));
        const done = tasks.filter((x) => x.done);
        const row = (x) => '<div class="task ' + (x.done ? "done" : "") + '">' +
          '<button class="task-check" data-toggle-task="' + x.id + '">' + Icon("check") + "</button>" +
          '<div style="flex:1"><div class="task-title">' + esc(getLang() === "ar" ? x.title : (x.titleEn || x.title)) + "</div>" +
          '<div class="task-meta"><span>' + esc(Store.subjectName(x.subjectId)) + "</span><span>" + esc(t("planner.type" + (x.type || "study").charAt(0).toUpperCase() + (x.type || "study").slice(1))) + "</span>" +
          "<span>" + esc(fmtDate(x.date)) + "</span>" +
          (x.priority === "high" ? '<span class="badge danger">' + esc(t("planner.priorityHigh")) + "</span>" : "") + "</div></div>" +
          '<button class="btn btn-ghost btn-sm" data-del-task="' + x.id + '">' + Icon("trash") + "</button></div>";
        body = '<div class="row between mb-4"><h3 style="margin:0">' + esc(t("planner.tabTasks")) + "</h3>" +
          '<button class="btn btn-primary btn-sm" id="add-task">' + Icon("plus") + esc(t("planner.addTask")) + "</button></div>" +
          '<div class="row tight mb-4"><span class="badge">' + esc(t("planner.tasksDone", { d: num(done.length), t: num(tasks.length) })) + "</span></div>" +
          (open.length ? open.map(row).join("") : emptyState("checkCircle", t("dash.noTasks"), "")) +
          (done.length ? '<h4 class="mt-6" style="font-size:.9rem;color:var(--muted)">' + esc(t("library.done")) + "</h4>" + done.map(row).join("") : "");
      }

      if (tab === "exams") {
        const upcoming = exams.filter((e) => e.date >= today);
        const past = exams.filter((e) => e.date < today);
        const row = (e) => {
          const left = Store.daysBetween(today, e.date);
          return '<div class="task"><div style="flex:1"><div class="task-title">' + esc(getLang() === "ar" ? e.title : (e.titleEn || e.title)) + "</div>" +
            '<div class="task-meta"><span>' + esc(Store.subjectName(e.subjectId)) + "</span><span>" + esc(fmtDate(e.date, { weekday: "long", day: "numeric", month: "long" })) + "</span>" +
            (e.time ? "<span>" + esc(e.time) + "</span>" : "") + "</div></div>" +
            '<span class="badge ' + (left < 0 ? "ghost" : left <= 2 ? "danger" : left <= 5 ? "warn" : "ok") + '">' +
            esc(left < 0 ? t("planner.examPassed") : left === 0 ? t("planner.examToday") : t("planner.daysLeft", { n: num(left) })) + "</span>" +
            '<button class="btn btn-ghost btn-sm" data-del-exam="' + e.id + '">' + Icon("trash") + "</button></div>";
        };
        body = '<div class="row between mb-4"><h3 style="margin:0">' + esc(t("planner.tabExams")) + "</h3>" +
          '<button class="btn btn-primary btn-sm" id="add-exam">' + Icon("plus") + esc(t("planner.addExam")) + "</button></div>" +
          (upcoming.length ? upcoming.map(row).join("") : emptyState("calendar", t("dash.noExams"), "")) +
          (past.length ? '<h4 class="mt-6" style="font-size:.9rem;color:var(--muted)">' + esc(t("planner.examPassed")) + "</h4>" + past.map(row).join("") : "");
      }

      if (tab === "focus") {
        const todayFocus = Store.where("focus", (f) => f.userId === u.id && Store.todayKey(f.at) === today);
        const todayMin = todayFocus.reduce((a, f) => a + f.minutes, 0);
        const sessions = todayFocus.length;
        body = '<div class="grid g-2">' +
          '<section class="card"><div class="focus-face">' +
            '<div class="focus-mode" id="focus-mode">' + esc(t(focus.mode === "work" ? "planner.focusWork" : "planner.focusBreak")) + "</div>" +
            '<div class="focus-time" id="focus-time">' + clock(focus.remaining) + "</div>" +
            '<div class="progress" style="width:min(320px,100%)"><i id="focus-bar" style="width:' + pctDone() + '%"></i></div>' +
            '<div class="row center mt-2">' +
              '<button class="btn btn-primary" id="focus-toggle">' + Icon(focus.running ? "pause" : "play") + esc(t(focus.running ? "planner.focusPause" : (focus.remaining === (focus.mode === "work" ? 1500 : 300) ? "planner.focusStart" : "planner.focusResume"))) + "</button>" +
              '<button class="btn btn-ghost" id="focus-reset">' + Icon("retry") + esc(t("planner.focusReset")) + "</button>" +
            "</div>" +
            '<div class="row center mt-3"><button class="chip ' + (focus.mode === "work" ? "active" : "") + '" data-fmode="work">25 ' + esc(t("common.minutes")) + '</button>' +
            '<button class="chip ' + (focus.mode === "break" ? "active" : "") + '" data-fmode="break">5 ' + esc(t("common.minutes")) + "</button></div>" +
            '<p class="hint" style="text-align:center;margin-top:10px">' + esc(t("planner.focusNote")) + "</p>" +
          "</div></section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("planner.focusSessionsToday")) + "</h3></div>" +
            '<div class="grid g-2 mb-4">' + statCard("clock", t("dash.studyMinutes"), num(todayMin), t("common.minutes")) +
              statCard("target", t("planner.focusSessionsToday"), num(sessions), "") + "</div>" +
            '<p class="muted" style="font-size:.88rem">' + esc(t("planner.focusTotalToday", { n: num(todayMin) })) + "</p>" +
            '<div class="progress"><i style="width:' + Math.min(100, Math.round((todayMin / 120) * 100)) + '%"></i></div>' +
            '<p class="hint mt-2">' + num(todayMin) + " / 120 " + esc(t("common.minutes")) + "</p>" +
          "</section></div>";
      }

      if (tab === "goals") {
        body = '<div class="row between mb-4"><h3 style="margin:0">' + esc(t("planner.tabGoals")) + "</h3>" +
          '<button class="btn btn-primary btn-sm" id="add-goal">' + Icon("plus") + esc(t("planner.addGoal")) + "</button></div>" +
          (goals.length ? goals.map((g) => {
            const pct = Math.min(100, Math.round((g.progress / Math.max(1, g.target)) * 100));
            return '<div class="goal-row"><div style="flex:1"><b style="font-size:.92rem">' + esc(getLang() === "ar" ? g.title : (g.titleEn || g.title)) + "</b>" +
              '<div class="progress thin mt-2"><i style="width:' + pct + '%"></i></div>' +
              '<div class="hint">' + num(g.progress) + " / " + num(g.target) + " · " + num(pct) + "%</div></div>" +
              '<button class="btn btn-ghost btn-sm" data-goal-plus="' + g.id + '">+1</button>' +
              '<button class="btn btn-ghost btn-sm" data-del-goal="' + g.id + '">' + Icon("trash") + "</button></div>";
          }).join("") : emptyState("trophy", t("planner.noGoals"), ""));
      }

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("planner.title")) + '</h1><p class="sub">' + esc(t("planner.sub")) + "</p></div>" +
          '<div class="head-actions"><span class="badge ghost">' + esc(fmtDate(today, { weekday: "long", day: "numeric", month: "long" })) + "</span></div></div>" +
        '<div class="card"><div class="tabs">' + tabs + "</div>" + body + "</div></div>";
    },

    mount: (root, ctx) => {
      const u = ctx.user;
      root.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { tab = b.getAttribute("data-tab"); App.render(); }));

      root.querySelectorAll("[data-toggle-task]").forEach((b) => b.addEventListener("click", () => {
        const t2 = Store.all("tasks").find((x) => x.id === b.getAttribute("data-toggle-task"));
        if (!t2) return; t2.done = !t2.done; Store.save();
        if (t2.done) { Store.awardXp(u.id, 5); Store.logActivity(u.id, "task", { taskId: t2.id }); }
        App.render();
      }));
      root.querySelectorAll("[data-del-task]").forEach((b) => b.addEventListener("click", () => { Store.remove("tasks", b.getAttribute("data-del-task")); App.render(); }));
      root.querySelectorAll("[data-del-exam]").forEach((b) => b.addEventListener("click", () => { Store.remove("exams", b.getAttribute("data-del-exam")); App.render(); }));
      root.querySelectorAll("[data-del-slot]").forEach((b) => b.addEventListener("click", () => { Store.remove("timetable", b.getAttribute("data-del-slot")); App.render(); }));
      root.querySelectorAll("[data-del-goal]").forEach((b) => b.addEventListener("click", () => { Store.remove("goals", b.getAttribute("data-del-goal")); App.render(); }));
      root.querySelectorAll("[data-goal-plus]").forEach((b) => b.addEventListener("click", () => {
        const g = Store.all("goals").find((x) => x.id === b.getAttribute("data-goal-plus"));
        if (g) { g.progress = Math.min(g.target, (g.progress || 0) + 1); Store.save(); App.render(); }
      }));

      const addSlot = root.querySelector("#add-slot");
      if (addSlot) addSlot.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("planner.addSlot")) + "</h3>" +
          UI.field(t("planner.day"), '<select class="select" name="day">' + [0, 1, 2, 3, 4, 5, 6].map((d) => '<option value="' + d + '">' + esc(dayName(d)) + "</option>").join("") + "</select>") +
          UI.field(t("common.time"), '<input class="input" name="slot" type="time" value="09:00">') +
          UI.field(t("common.subject"), '<select class="select" name="subject">' + subjectOptions("math") + "</select>") +
          UI.field(t("planner.note"), '<input class="input" name="note" placeholder="' + esc(t("common.optional")) + '">') +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="slot-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#slot-save").addEventListener("click", () => {
          const g = (n) => { const el = m.root.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
          Store.add("timetable", { userId: u.id, day: Number(g("day")), slot: g("slot") || "09:00", subjectId: g("subject"), note: g("note") });
          m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });

      const addTask = root.querySelector("#add-task");
      if (addTask) addTask.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("planner.addTask")) + "</h3>" +
          UI.field(t("planner.taskTitle"), '<input class="input" name="title" placeholder="' + esc(t("planner.taskTitle")) + '">') +
          UI.field(t("common.subject"), '<select class="select" name="subject">' + subjectOptions("math") + "</select>") +
          '<div class="grid g-2">' +
            UI.field(t("planner.taskType"), '<select class="select" name="type">' +
              ["homework", "study", "revision", "project"].map((x) => '<option value="' + x + '">' + esc(t("planner.type" + x.charAt(0).toUpperCase() + x.slice(1))) + "</option>").join("") + "</select>") +
            UI.field(t("planner.priority"), '<select class="select" name="priority">' +
              ["low", "normal", "high"].map((x) => '<option value="' + x + '" ' + (x === "normal" ? "selected" : "") + ">" + esc(t("planner.priority" + x.charAt(0).toUpperCase() + x.slice(1))) + "</option>").join("") + "</select>") +
          "</div>" +
          UI.field(t("common.dueDate"), '<input class="input" name="date" type="date" value="' + Store.todayKey() + '">') +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="task-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#task-save").addEventListener("click", () => {
          const g = (n) => { const el = m.root.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
          if (!g("title").trim()) { toast(t("common.requiredField"), "err"); return; }
          Store.add("tasks", { userId: u.id, title: g("title").trim(), titleEn: g("title").trim(), subjectId: g("subject"), date: g("date"), type: g("type"), priority: g("priority"), done: false, createdAt: new Date().toISOString() });
          m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });

      const addExam = root.querySelector("#add-exam");
      if (addExam) addExam.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("planner.addExam")) + "</h3>" +
          UI.field(t("planner.examTitle"), '<input class="input" name="title" placeholder="' + esc(t("planner.examTitle")) + '">') +
          UI.field(t("common.subject"), '<select class="select" name="subject">' + subjectOptions("math") + "</select>") +
          '<div class="grid g-2">' +
            UI.field(t("common.date"), '<input class="input" name="date" type="date" value="' + Store.todayKey() + '">') +
            UI.field(t("common.time"), '<input class="input" name="time" type="time" value="09:00">') +
          "</div>" +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="exam-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#exam-save").addEventListener("click", () => {
          const g = (n) => { const el = m.root.querySelector('[name="' + n + '"]'); return el ? el.value : ""; };
          if (!g("title").trim()) { toast(t("common.requiredField"), "err"); return; }
          Store.add("exams", { userId: u.id, title: g("title").trim(), titleEn: g("title").trim(), subjectId: g("subject"), date: g("date"), time: g("time") });
          m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });

      const addGoal = root.querySelector("#add-goal");
      if (addGoal) addGoal.addEventListener("click", () => {
        const m = UI.modal('<h3>' + esc(t("planner.addGoal")) + "</h3>" +
          UI.field(t("planner.goalTitle"), '<input class="input" name="title">') +
          UI.field(t("planner.goalTarget"), '<input class="input" name="target" type="number" min="1" value="10">') +
          '<div class="row between mt-4"><button class="btn btn-ghost" data-close>' + esc(t("common.cancel")) + "</button>" +
          '<button class="btn btn-primary" id="goal-save">' + esc(t("common.save")) + "</button></div>");
        m.root.querySelector("#goal-save").addEventListener("click", () => {
          const title = m.root.querySelector('[name="title"]').value.trim();
          const target = Number(m.root.querySelector('[name="target"]').value) || 1;
          if (!title) { toast(t("common.requiredField"), "err"); return; }
          Store.add("goals", { userId: u.id, title, titleEn: title, target, progress: 0 });
          m.close(); toast(t("common.saved"), "ok"); App.render();
        });
      });

      /* focus timer */
      const toggle = root.querySelector("#focus-toggle");
      if (toggle) toggle.addEventListener("click", () => {
        if (focus.running) { stopFocus(); App.render(); return; }
        focus.running = true;
        focus.startedAt = Date.now();
        focus.iv = setInterval(() => {
          focus.remaining--;
          const el = document.getElementById("focus-time");
          const bar = document.getElementById("focus-bar");
          if (el) el.textContent = clock(focus.remaining);
          if (bar) bar.style.width = pctDone() + "%";
          if (focus.remaining <= 0) {
            stopFocus();
            if (focus.mode === "work") {
              const mins = 25;
              Store.add("focus", { userId: u.id, minutes: mins, at: new Date().toISOString(), label: "جلسة تركيز" });
              Store.logActivity(u.id, "focus", { minutes: mins });
              const fresh = Store.awardXp(u.id, 30);
              toast(t("planner.focusSaved") + " +30 " + t("common.xp"), "ok");
              if (fresh.length) toast(t("quiz.badgeEarned", { badge: t("badge." + fresh[0]) }), "ok");
            }
            focus.mode = focus.mode === "work" ? "break" : "work";
            focus.remaining = focus.mode === "work" ? 1500 : 300;
            App.render();
          }
        }, 1000);
        App.render();
      });
      const reset = root.querySelector("#focus-reset");
      if (reset) reset.addEventListener("click", () => { stopFocus(); focus.remaining = focus.mode === "work" ? 1500 : 300; App.render(); });
      root.querySelectorAll("[data-fmode]").forEach((b) => b.addEventListener("click", () => {
        stopFocus(); focus.mode = b.getAttribute("data-fmode");
        focus.remaining = focus.mode === "work" ? 1500 : 300; App.render();
      }));
    }
  };

  function clock(sec) {
    const m = Math.floor(Math.max(0, sec) / 60), s = Math.max(0, sec) % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function pctDone() {
    const total = focus.mode === "work" ? 1500 : 300;
    return Math.max(0, Math.min(100, Math.round(((total - focus.remaining) / total) * 100)));
  }
})();
