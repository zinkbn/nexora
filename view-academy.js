/* NEXORA — academy: courses, modules, text and video lessons with progress. */
(function () {
  /* Video links: accept a YouTube link/id (canonical embed + watch link) or a direct file URL. */
  function videoInfo(url) {
    const raw = String(url || "").trim();
    if (!raw) return null;
    const yt = raw.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return { kind: "youtube", id: yt[1], embed: "https://www.youtube.com/embed/" + yt[1], watch: "https://www.youtube.com/watch?v=" + yt[1] };
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return { kind: "youtube", id: raw, embed: "https://www.youtube.com/embed/" + raw, watch: "https://www.youtube.com/watch?v=" + raw };
    return { kind: "file", src: raw };
  }

  const { Icon, esc, num, emptyState, statCard } = UI;
  window.Views = window.Views || {};

  function L(o, a, e) { return getLang() === "ar" ? o[a] : (o[e] || o[a]); }
  function lessonList(course) { return Store.courseLessons(course); }

  window.Views.academy = {
    title: () => t("nav.academy"),
    render: (ctx) => {
      const u = ctx.user;
      const courses = Store.courses();
      const cards = courses.map((c) => {
        const prog = Store.courseProgress(u.id, c.id);
        const all = lessonList(c);
        const pct = all.length ? Math.round((prog.doneLessonIds.length / all.length) * 100) : 0;
        return '<article class="lesson-card"><div class="lesson-thumb">' + Icon(Store.subject(c.subjectId).icon || "layers") + "</div>" +
          '<div class="row tight"><span class="badge ghost">' + esc(Store.subjectName(c.subjectId)) + "</span>" +
          '<span class="badge ghost">' + esc(Store.gradeName(c.grade)) + "</span>" + (c.sample ? UI.sampleBadge() : "") + "</div>" +
          "<h4>" + esc(L(c, "ar", "en")) + "</h4>" +
          '<p class="hint" style="margin:0">' + esc(L(c, "descAr", "descEn")) + "</p>" +
          '<div class="meta"><span>' + esc(t("academy.modules", { n: num(c.modules.length) })) + "</span><span>·</span><span>" +
          esc(t("academy.lessonsCount", { n: num(all.length) })) + "</span><span>·</span><span>" + num(c.hours || 2) + " " + esc(t("common.hours")) + "</span></div>" +
          '<div class="progress thin"><i style="width:' + pct + '%"></i></div>' +
          '<div class="row between"><span class="hint">' + num(pct) + "%</span>" +
          '<a class="btn btn-sm ' + (pct ? "btn-ghost" : "btn-primary") + '" href="#/app/course/' + c.id + '">' +
          esc(pct >= 100 ? t("academy.courseDone") : pct ? t("academy.continue") : t("academy.start")) + "</a></div></article>";
      }).join("");

      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("academy.title")) + '</h1><p class="sub">' + esc(t("academy.sub")) + "</p></div>" +
          '<div class="head-actions">' + (courses.some((c) => c.sample) ? '<span class="badge sample">' + esc(t("common.sample")) + "</span>" : "") + "</div></div>" +
        (courses.length ? '<div class="grid g-auto">' + cards + "</div>" : emptyState("layers", t("academy.empty"), "")) +
        (courses.some((c) => c.sample) ? '<p class="hint mt-4">' + esc(t("academy.sampleNote")) + "</p>" : "") + "</div>";
    }
  };

  window.Views.course = {
    title: () => t("nav.academy"),
    render: (ctx) => {
      const u = ctx.user;
      const course = Store.course(ctx.params[0]);
      if (!course) return { html: '<div class="page">' + emptyState("layers", t("academy.empty"), "") + "</div>" };
      const prog = Store.courseProgress(u.id, course.id);
      const all = lessonList(course);
      const pct = all.length ? Math.round((prog.doneLessonIds.length / all.length) * 100) : 0;
      const next = all.find((l) => !prog.doneLessonIds.includes(l.id)) || all[0];

      const modules = course.modules.map((m, mi) => {
        const rows = m.lessons.map((l, li) => {
          const done = prog.doneLessonIds.includes(l.id);
          return '<a class="task" href="#/app/academyLesson/' + course.id + "/" + l.id + '" style="text-decoration:none;color:inherit">' +
            '<span class="avatar sm">' + Icon(done ? "check" : (l.type === "video" ? "video" : "book")) + "</span>" +
            '<div style="flex:1"><div class="task-title">' + esc(num(mi + 1) + "." + num(li + 1) + " " + L(l, "ar", "en")) + "</div>" +
            '<div class="task-meta"><span>' + esc(t(l.type === "video" ? "academy.video" : "academy.text")) + "</span><span>·</span><span>" +
            esc(t("library.duration", { n: num(l.mins || 8) })) + "</span>" +
            (l.type === "video" && !l.videoUrl ? "<span>·</span><span>" + esc(t("common.needsService")) + "</span>" : "") + "</div></div>" +
            (done ? '<span class="badge ok">' + Icon("check") + esc(t("academy.done")) + "</span>" : '<span class="badge ghost">' + esc(t(l.type === "video" && l.videoUrl ? "library.watchLesson" : "library.readLesson")) + "</span>") + "</a>";
        }).join("");
        return '<section class="card mb-4"><div class="card-head"><h3 class="card-title">' + esc(L(m, "ar", "en")) + "</h3>" +
          '<span class="card-link muted">' + num(m.lessons.length) + " " + esc(t("common.lessons")) + "</span></div>" + rows + "</section>";
      }).join("");

      return '<div class="page">' +
        '<div class="page-head"><div><a class="muted" href="#/app/academy" style="font-size:.82rem">← ' + esc(t("academy.courses")) + "</a>" +
          '<h1 style="margin-top:6px">' + esc(L(course, "ar", "en")) + '</h1><p class="sub">' + esc(L(course, "descAr", "descEn")) + "</p>" +
          '<div class="row tight mt-2"><span class="badge ghost">' + esc(Store.subjectName(course.subjectId)) + "</span>" +
          '<span class="badge ghost">' + esc(Store.gradeName(course.grade)) + "</span>" + (course.sample ? UI.sampleBadge() : "") + "</div></div>" +
          '<div class="head-actions">' + (next ? '<a class="btn btn-primary btn-sm" href="#/app/academyLesson/' + course.id + "/" + next.id + '">' + Icon("play") +
          esc(pct ? t("academy.continue") : t("academy.start")) + "</a>" : "") + "</div></div>" +
        '<div class="card mb-4"><div class="row between"><div style="flex:1"><b style="font-size:.9rem">' + esc(t("academy.progress")) + "</b>" +
          '<div class="progress mt-2"><i style="width:' + pct + '%"></i></div>' +
          '<div class="hint">' + num(prog.doneLessonIds.length) + " / " + num(all.length) + " · " + num(pct) + "%</div></div>" +
          '<div class="stat" style="min-width:120px;text-align:center"><div class="stat-value">' + num(pct) + "%</div></div></div></div>" +
        modules + "</div>";
    }
  };

  window.Views.academyLesson = {
    title: () => t("nav.academy"),
    render: (ctx) => {
      const u = ctx.user;
      const course = Store.course(ctx.params[0]);
      if (!course) return { html: '<div class="page">' + emptyState("layers", t("academy.empty"), "") + "</div>" };
      const all = lessonList(course);
      const idx = all.findIndex((l) => l.id === ctx.params[1]);
      const lesson = all[idx];
      if (!lesson) return { html: '<div class="page">' + emptyState("book", t("common.empty"), "") + "</div>" };
      const prog = Store.courseProgress(u.id, course.id);
      const done = prog.doneLessonIds.includes(lesson.id);
      const prev = idx > 0 ? all[idx - 1] : null;
      const next = idx < all.length - 1 ? all[idx + 1] : null;
      const body = (getLang() === "ar" ? lesson.bodyAr : lesson.bodyEn) || [];
      const res = Store.where("resources", (r) => r.targetType === "lesson" && r.targetId === lesson.id);
      const canManage = u.role === "teacher" || u.role === "admin";

      const vid = lesson.type === "video" ? videoInfo(lesson.videoUrl) : null;
      const player = lesson.type === "video"
        ? (vid
          ? (vid.kind === "youtube"
            ? '<div class="skill-player"><iframe src="' + esc(vid.embed) + '?rel=0" title="' + esc(L(lesson, "ar", "en")) +
              '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>'
            : '<div style="border-radius:var(--r-md);overflow:hidden;border:1px solid var(--line)"><video controls playsinline style="width:100%;display:block" src="' + esc(vid.src) + '"></video></div>')
          : '<div class="card" style="border-style:dashed;background:transparent"><div class="empty">' + Icon("video") +
            "<strong>" + esc(t("academy.video")) + "</strong><span class=\"muted\" style=\"max-width:52ch\">" + esc(t("academy.videoPending")) + "</span>" +
            '<span class="badge warn mt-2">' + esc(t("common.needsService")) + "</span></div></div>")
        : "";

      return '<div class="page">' +
        '<div class="page-head"><div><a class="muted" href="#/app/course/' + course.id + '" style="font-size:.82rem">← ' + esc(t("academy.backToCourse")) + "</a>" +
          '<h1 style="margin-top:6px">' + esc(L(lesson, "ar", "en")) + "</h1>" +
          '<div class="row tight mt-2"><span class="badge ghost">' + esc(L(course, "ar", "en")) + "</span>" +
          '<span class="badge ghost">' + esc(t(lesson.type === "video" ? "academy.video" : "academy.text")) + "</span>" +
          '<span class="badge ghost">' + esc(t("library.duration", { n: num(lesson.mins || 8) })) + "</span>" +
          (done ? '<span class="badge ok">' + Icon("check") + esc(t("academy.done")) + "</span>" : "") + "</div></div>" +
          '<div class="head-actions">' + (vid && vid.kind === "youtube"
            ? '<a class="btn btn-ghost btn-sm" href="' + esc(vid.watch) + '" target="_blank" rel="noopener">' + Icon("video") + esc(t("skills.openYouTube")) + "</a>"
            : "") + '<button class="btn ' + (done ? "btn-soft" : "btn-primary") + ' btn-sm" id="mark-done">' +
          Icon("check") + esc(done ? t("academy.done") : t("academy.markDone")) + "</button></div></div>" +
        '<div class="grid g-3"><div class="span-2 stack">' + player +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("academy.transcript")) + "</h3></div>" +
          '<div class="lesson-body">' + body.map((p) => "<p>" + esc(p) + "</p>").join("") + "</div>" +
          (course.sample ? '<div class="note-box mt-4">' + esc(t("common.sampleHint")) + "</div>" : "") + "</section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("resource.title")) + "</h3>" +
            (canManage ? '<button class="btn btn-ghost btn-sm" id="add-resource" style="margin-inline-start:auto">' + Icon("plus") + esc(t("resource.add")) + "</button>" : "") +
            "</div>" + UI.resourceList(res, { canManage }) + "</section>" +
        "</div>" +
        '<aside class="card"><div class="card-head"><h3 class="card-title">' + esc(t("common.lessons")) + "</h3></div>" +
          all.map((l, i) => {
            const d = prog.doneLessonIds.includes(l.id);
            return '<a class="row between" href="#/app/academyLesson/' + course.id + "/" + l.id + '" style="padding:8px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none;' +
              (l.id === lesson.id ? "font-weight:800" : "") + '"><span style="font-size:.84rem">' + num(i + 1) + ". " + esc(L(l, "ar", "en")) + "</span>" +
              (d ? '<span class="badge ok">' + Icon("check") + "</span>" : "") + "</a>";
          }).join("") +
          '<div class="row tight mt-4">' + (prev ? '<a class="btn btn-ghost btn-sm" href="#/app/academyLesson/' + course.id + "/" + prev.id + '">' + esc(t("academy.prev")) + "</a>" : "") +
          (next ? '<a class="btn btn-soft btn-sm" href="#/app/academyLesson/' + course.id + "/" + next.id + '">' + esc(t("academy.next")) + "</a>" : "") + "</div>" +
        "</aside></div></div>";
    },
    mount: (root, ctx) => {
      const lessonId = ctx.params[1];
      const addRes = root.querySelector("#add-resource");
      if (addRes) addRes.addEventListener("click", () => UI.resourceModal("lesson", lessonId, () => App.render()));
      root.querySelectorAll("[data-del-resource]").forEach((b) => b.addEventListener("click", () => {
        Store.remove("resources", b.getAttribute("data-del-resource")); App.render();
      }));
      const btn = root.querySelector("#mark-done");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const u = ctx.user;
        const course = Store.course(ctx.params[0]);
        const prog = Store.courseProgress(u.id, course.id);
        if (!prog.doneLessonIds.includes(ctx.params[1])) {
          prog.doneLessonIds.push(ctx.params[1]);
          Store.save();
          Store.logActivity(u.id, "academy", { courseId: course.id, lessonId: ctx.params[1] });
          const fresh = Store.awardXp(u.id, 15);
          toast("+15 " + t("common.xp"), "ok");
          if (fresh.length) toast(t("quiz.badgeEarned", { badge: t("badge." + fresh[0]) }), "ok");
        }
        App.render();
      });
    }
  };
})();
