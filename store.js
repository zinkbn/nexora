/* NEXORA — local data layer.
   Everything lives in localStorage: users, classes, content, attempts, planner, analytics.
   This is a browser-local store by design (no backend). The UI says so; production
   authentication/database is the documented Supabase seam. */

(function () {
  const DB_KEY = "nexora.db.v1";
  const SESSION_KEY = "nexora.session.v1";
  const PREF_KEY = "nexora.prefs.v1";
  const D = window.NEXORA_DATA;

  let storageOK = true;
  try { const k = "__nx_probe"; localStorage.setItem(k, "1"); localStorage.removeItem(k); }
  catch (e) { storageOK = false; }

  const mem = {};
  function lsGet(k) { try { return storageOK ? localStorage.getItem(k) : (mem[k] || null); } catch (e) { return mem[k] || null; } }
  function lsSet(k, v) { try { if (storageOK) localStorage.setItem(k, v); else mem[k] = v; } catch (e) { mem[k] = v; storageOK = false; } }
  function lsDel(k) { try { if (storageOK) localStorage.removeItem(k); else delete mem[k]; } catch (e) { delete mem[k]; } }

  let counter = 0;
  function uid(p) {
    counter = (counter + 1) % 100000;
    return (p || "id") + "_" + Date.now().toString(36) + counter.toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function todayKey(d) {
    const x = d ? new Date(d) : new Date();
    return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  }
  function addDays(key, n) {
    const p = String(key).split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return todayKey(d);
  }
  function daysBetween(aKey, bKey) {
    const a = new Date(aKey + "T00:00:00"), b = new Date(bKey + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  async function sha256hex(s) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Fallback for non-secure contexts: deterministic non-crypto hash, clearly demo-only.
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    return ((h1 >>> 0).toString(16) + (h2 >>> 0).toString(16)).padStart(16, "0");
  }

  /* ---------------- seed ---------------- */
  async function seed() {
    const salt = "nexora-demo";
    const pw = await sha256hex(salt + ":nexora123");
    const now = Date.now();
    const iso = (msAgo) => new Date(now - msAgo).toISOString();
    const day = (n) => todayKey(new Date(now - n * 86400000));

    const users = [
      { id: "u_student", name: "يوسف أحمد", nameEn: "Youssef Ahmed", email: "student@nexora.demo", role: "student", stage: "secondary", grade: 10, pwHash: pw, salt, demo: true, createdAt: iso(86400000 * 20), xp: 1240, linkCode: "YSM-2041", settings: { theme: "blue", lang: "ar", showInLeaderboard: true } },
      { id: "u_student2", name: "مريم أحمد", nameEn: "Mariam Ahmed", email: "mariam@nexora.demo", role: "student", stage: "prep", grade: 9, pwHash: pw, salt, demo: true, createdAt: iso(86400000 * 18), xp: 860, linkCode: "MRM-7712", parentIds: ["u_parent"], settings: { theme: "gold", lang: "ar", showInLeaderboard: true } },
      { id: "u_teacher", name: "أ. سارة منصور", nameEn: "Sara Mansour", email: "teacher@nexora.demo", role: "teacher", pwHash: pw, salt, demo: true, createdAt: iso(86400000 * 25), xp: 0, settings: { theme: "blue", lang: "ar", showInLeaderboard: true } },
      { id: "u_parent", name: "أحمد سمير", nameEn: "Ahmed Samir", email: "parent@nexora.demo", role: "parent", pwHash: pw, salt, demo: true, createdAt: iso(86400000 * 15), xp: 0, childIds: ["u_student2"], settings: { theme: "blue", lang: "ar", showInLeaderboard: true } },
      { id: "u_admin", name: "إدارة نيكسورا", nameEn: "NEXORA Admin", email: "admin@nexora.demo", role: "admin", pwHash: pw, salt, demo: true, createdAt: iso(86400000 * 30), xp: 0, settings: { theme: "blue", lang: "ar", showInLeaderboard: true } }
    ];

    const classes = [
      { id: "c_math10", name: "رياضيات — ثانية ثانوي أ", teacherId: "u_teacher", subjectId: "math", grade: 10, code: "NX-MATH10", studentIds: ["u_student"], createdAt: iso(86400000 * 12) },
      { id: "c_sci9", name: "علوم — ثالثة إعدادي ب", teacherId: "u_teacher", subjectId: "science", grade: 9, code: "NX-SCI9", studentIds: ["u_student2"], createdAt: iso(86400000 * 12) }
    ];

    const tasks = [
      { id: uid("t"), userId: "u_student", title: "مراجعة درس المعادلات الخطية", titleEn: "Review the linear equations lesson", subjectId: "math", date: day(0), done: false, priority: "high", type: "revision", createdAt: iso(3600000 * 30) },
      { id: uid("t"), userId: "u_student", title: "حل 10 مسائل على التشبيه", titleEn: "Solve 10 simile exercises", subjectId: "arabic", date: day(0), done: true, priority: "normal", type: "homework", createdAt: iso(3600000 * 28) },
      { id: uid("t"), userId: "u_student", title: "قراءة درس البناء الضوئي", titleEn: "Read the photosynthesis lesson", subjectId: "science", date: day(-1), done: false, priority: "normal", type: "study", createdAt: iso(3600000 * 26) },
      { id: uid("t"), userId: "u_student", title: "تسليم مشروع الأحياء", titleEn: "Submit the biology project", subjectId: "biology", date: day(2), done: false, priority: "high", type: "project", createdAt: iso(3600000 * 20) },
      { id: uid("t"), userId: "u_student2", title: "مراجعة الجملة الاسمية", titleEn: "Review nominal sentences", subjectId: "arabic", date: day(0), done: false, priority: "normal", type: "revision", createdAt: iso(3600000 * 22) }
    ];

    const exams = [
      { id: uid("e"), userId: "u_student", title: "اختبار الرياضيات — الوحدة الأولى", titleEn: "Math test — unit 1", subjectId: "math", date: addDays(todayKey(), 3), time: "09:00" },
      { id: uid("e"), userId: "u_student", title: "اختبار اللغة العربية", titleEn: "Arabic test", subjectId: "arabic", date: addDays(todayKey(), 6), time: "11:00" },
      { id: uid("e"), userId: "u_student2", title: "اختبار العلوم", titleEn: "Science test", subjectId: "science", date: addDays(todayKey(), 2), time: "10:00" }
    ];

    const timetable = [
      { id: uid("s"), userId: "u_student", day: 0, slot: "08:00", subjectId: "math", note: "" },
      { id: uid("s"), userId: "u_student", day: 0, slot: "10:00", subjectId: "arabic", note: "" },
      { id: uid("s"), userId: "u_student", day: 1, slot: "09:00", subjectId: "physics", note: "" },
      { id: uid("s"), userId: "u_student", day: 2, slot: "08:00", subjectId: "english", note: "" },
      { id: uid("s"), userId: "u_student", day: 3, slot: "11:00", subjectId: "chemistry", note: "" },
      { id: uid("s"), userId: "u_student2", day: 0, slot: "09:00", subjectId: "science", note: "" }
    ];

    const focus = [];
    for (let i = 0; i < 9; i++) {
      const d = i === 0 ? 0 : i;
      focus.push({ id: uid("f"), userId: "u_student", minutes: [25, 25, 50, 25, 30, 25, 45, 25, 20][i], at: new Date(now - d * 86400000 - 3600000).toISOString(), label: "جلسة تركيز" });
    }
    focus.push({ id: uid("f"), userId: "u_student2", minutes: 25, at: new Date(now - 3600000).toISOString(), label: "جلسة تركيز" });

    const attempts = [
      { id: uid("a"), quizId: "q-math-linear", userId: "u_student", score: 4, total: 5, pct: 80, startedAt: iso(86400000 * 2), finishedAt: iso(86400000 * 2 - 240000), durationSec: 240, answers: [0, 0, 0, 0, 1] },
      { id: uid("a"), quizId: "q-phys-newton", userId: "u_student", score: 3, total: 5, pct: 60, startedAt: iso(86400000 * 4), finishedAt: iso(86400000 * 4 - 300000), durationSec: 300, answers: [0, 0, 1, 0, 2] },
      { id: uid("a"), quizId: "q-eng-tenses", userId: "u_student", score: 5, total: 5, pct: 100, startedAt: iso(86400000 * 1), finishedAt: iso(86400000 * 1 - 180000), durationSec: 180, answers: [0, 0, 0, 0, 0] },
      { id: uid("a"), quizId: "q-sci-photo", userId: "u_student2", score: 4, total: 5, pct: 80, startedAt: iso(86400000 * 1), finishedAt: iso(86400000 * 1 - 200000), durationSec: 200, answers: [0, 0, 0, 0, 1] }
    ];

    const completedLessons = [
      { id: uid("cl"), userId: "u_student", lessonId: "l-math-s2-linear", at: iso(86400000 * 3) },
      { id: uid("cl"), userId: "u_student", lessonId: "l-eng-s2-tenses", at: iso(86400000 * 2) },
      { id: uid("cl"), userId: "u_student", lessonId: "l-phys-s3-newton", at: iso(86400000 * 1) },
      { id: uid("cl"), userId: "u_student2", lessonId: "l-sci-p3-photo", at: iso(86400000 * 1) }
    ];

    const saved = [
      { id: uid("sv"), userId: "u_student", lessonId: "l-chem-s3-bond", at: iso(86400000 * 1) }
    ];

    const notes = [
      { id: uid("n"), userId: "u_student", lessonId: "l-math-s2-linear", text: "تذكر: التحقق بالتعويض ضروري دائمًا.", at: iso(86400000 * 3) }
    ];

    const goals = [
      { id: uid("g"), userId: "u_student", title: "حل 20 اختبارًا هذا الشهر", titleEn: "Complete 20 quizzes this month", target: 20, progress: 3 },
      { id: uid("g"), userId: "u_student", title: "10 ساعات تركيز أسبوعيًا", titleEn: "10 focus hours per week", target: 600, progress: 265 }
    ];

    const assignments = [
      { id: uid("as"), classId: "c_math10", teacherId: "u_teacher", titleAr: "واجب المعادلات الخطية", titleEn: "Linear equations homework", descAr: "حل التمارين 1 إلى 10 من ورقة العمل.", descEn: "Solve exercises 1 to 10 on the worksheet.", subjectId: "math", due: addDays(todayKey(), 4), createdAt: iso(86400000 * 2), submissions: [{ studentId: "u_student", text: "حللت التمارين 1-10، وأرسلت الصور في الحصة.", at: iso(86400000 * 1), grade: null, feedback: "" }] },
      { id: uid("as"), classId: "c_sci9", teacherId: "u_teacher", titleAr: "تقرير عن البناء الضوئي", titleEn: "Photosynthesis report", descAr: "اكتب صفحة واحدة عن مراحل البناء الضوئي.", descEn: "Write one page on the stages of photosynthesis.", subjectId: "science", due: addDays(todayKey(), 5), createdAt: iso(86400000 * 1), submissions: [] }
    ];

    const notifications = [
      { id: uid("nt"), userId: "u_student", titleAr: "امتحان الرياضيات بعد 3 أيام", titleEn: "Math test in 3 days", bodyAr: "راجع الوحدة الأولى.", bodyEn: "Review unit 1.", read: false, at: iso(3600000 * 5) },
      { id: uid("nt"), userId: "u_parent", titleAr: "مريم أكملت اختبار العلوم بنسبة 80%", titleEn: "Mariam scored 80% on the science quiz", bodyAr: "", bodyEn: "", read: false, at: iso(86400000 * 1) }
    ];

    /* Future skills are one video unit each now, so the demo student starts with none marked done. */
    const skillProgress = [];

    const activity = [
      { id: uid("ac"), userId: "u_student", type: "quiz", at: iso(86400000 * 1), meta: { quizId: "q-eng-tenses", pct: 100 } },
      { id: uid("ac"), userId: "u_student", type: "lesson", at: iso(86400000 * 1), meta: { lessonId: "l-phys-s3-newton" } },
      { id: uid("ac"), userId: "u_student2", type: "quiz", at: iso(86400000 * 1), meta: { quizId: "q-sci-photo", pct: 80 } }
    ];

    return {
      version: 1,
      createdAt: new Date().toISOString(),
      users, classes, tasks, exams, timetable, focus, attempts, completedLessons, saved, notes, goals,
      assignments, notifications, skillProgress, activity,
      customLessons: [], customQuizzes: [], assistantChat: []
    };
  }

  /* ---------------- store ---------------- */
  const Store = {
    db: null,
    storageOK: () => storageOK,
    uid, todayKey, addDays, daysBetween,

    async init() {
      const raw = lsGet(DB_KEY);
      if (raw) {
        try { this.db = JSON.parse(raw); } catch (e) { this.db = null; }
      }
      if (!this.db || !this.db.users) {
        this.db = await seed();
        this.save();
      }
      this.db.customLessons = this.db.customLessons || [];
      this.db.customQuizzes = this.db.customQuizzes || [];
      this.db.assistantChat = this.db.assistantChat || [];
      this.db.courseProgress = this.db.courseProgress || [];
      this.db.resources = this.db.resources || [];
      this.db.subjects = this.db.subjects || D.SUBJECTS.map((x) => Object.assign({}, x));
      this.db.grades = this.db.grades || D.GRADES.map((x) => Object.assign({}, x));
      if (this.db.gradesVersion !== 2) {
        this.db.grades = D.GRADES.map((x) => Object.assign({}, x));
        this.db.gradesVersion = 2;
      }
      if (this.db.subjectsVersion !== 1) {
        /* Subjects gained التربية الدينية, التاريخ and الجغرافيا: refresh the list for existing browsers. */
        this.db.subjects = D.SUBJECTS.map((x) => Object.assign({}, x));
        this.db.subjectsVersion = 1;
      }
      if (this.db.skillsVersion !== 1) {
        /* Skills were collapsed from 6+ modules to a single video unit: drop the old multi-module progress. */
        this.db.skillProgress = (this.db.skillProgress || []).filter((r) => (r.doneModules || []).length <= 1);
        this.db.skillsVersion = 1;
      }
      this.save();
      return this.db;
    },
    save() { lsSet(DB_KEY, JSON.stringify(this.db)); },
    async resetAll() { lsDel(DB_KEY); lsDel(SESSION_KEY); this.db = await seed(); this.save(); },

    /* --- prefs (theme/lang survive logout) --- */
    prefs() { try { return JSON.parse(lsGet(PREF_KEY) || "{}"); } catch (e) { return {}; } },
    setPrefs(p) { lsSet(PREF_KEY, JSON.stringify(Object.assign(this.prefs(), p))); },

    /* --- session --- */
    session() { return lsGet(SESSION_KEY) || null; },
    setSession(userId) { if (userId) lsSet(SESSION_KEY, userId); else lsDel(SESSION_KEY); },
    me() { const id = this.session(); return id ? this.user(id) : null; },

    user(id) { return (this.db.users || []).find((u) => u.id === id) || null; },
    usersByRole(role) { return (this.db.users || []).filter((u) => u.role === role); },
    updateUser(id, patch) {
      const u = this.user(id); if (!u) return null;
      Object.assign(u, patch); this.save(); return u;
    },

    async login(email, password) {
      const u = (this.db.users || []).find((x) => (x.email || "").toLowerCase() === String(email || "").trim().toLowerCase());
      if (!u) return { ok: false, error: "badCreds" };
      const h = await sha256hex((u.salt || "") + ":" + password);
      if (h !== u.pwHash) return { ok: false, error: "badCreds" };
      this.setSession(u.id);
      this.logActivity(u.id, "login", {});
      return { ok: true, user: u };
    },
    async signup(data) {
      const email = String(data.email || "").trim().toLowerCase();
      if ((this.db.users || []).some((x) => (x.email || "").toLowerCase() === email)) return { ok: false, error: "emailTaken" };
      const salt = uid("s");
      const pwHash = await sha256hex(salt + ":" + data.password);
      const user = {
        id: uid("u"), name: data.name, nameEn: data.name, email, role: data.role || "student",
        stage: data.stage || "", grade: data.grade || null,
        pwHash, salt, demo: false, createdAt: new Date().toISOString(), xp: 0,
        linkCode: (String(data.name || "NX").slice(0, 3).toUpperCase().replace(/[^A-Z0-9]/g, "") || "NXS") + "-" + Math.floor(1000 + Math.random() * 9000),
        settings: { theme: this.prefs().theme || "blue", lang: this.prefs().lang || "ar", showInLeaderboard: true }
      };
      this.db.users.push(user);
      if (user.role === "student") this.notify(user.id, "مرحبًا بك في نيكسورا", "Welcome to NEXORA", "ابدأ بأول درس أو اختبار.", "Start with your first lesson or quiz.");
      this.save(); this.setSession(user.id);
      this.logActivity(user.id, "signup", { role: user.role });
      return { ok: true, user };
    },
    logout() { const id = this.session(); if (id) this.logActivity(id, "logout", {}); this.setSession(null); },

    /* --- generic collections --- */
    all(name) { return this.db[name] || (this.db[name] = []); },
    add(name, obj) { const list = this.all(name); obj.id = obj.id || uid(name.slice(0, 2)); list.push(obj); this.save(); return obj; },
    remove(name, id) { this.db[name] = this.all(name).filter((x) => x.id !== id); this.save(); },
    patch(name, id, patch) { const x = this.all(name).find((i) => i.id === id); if (x) { Object.assign(x, patch); this.save(); } return x; },
    where(name, fn) { return this.all(name).filter(fn); },

    /* --- content --- */
    subjects() { return this.db.subjects || D.SUBJECTS; },
    subject(id) {
      const list = this.subjects();
      return list.find((s) => s.id === id) || { id: id || "other", ar: "أخرى", en: "Other", icon: "book", color: "#7b93ad" };
    },
    subjectName(id) { const s = this.subject(id); return getLang() === "ar" ? s.ar : s.en; },
    grades() { return this.db.grades || D.GRADES; },
    gradeName(grade) { const g = this.grades().find((x) => Number(x.grade) === Number(grade)); return g ? (getLang() === "ar" ? g.ar : g.en) : ""; },
    allLessons() {
      const custom = this.db.customLessons || [];
      const ids = custom.map((c) => c.id);
      return D.LESSONS.filter((l) => !ids.includes(l.id)).concat(custom);
    },
    lesson(id) { return this.allLessons().find((l) => l.id === id) || null; },
    allQuizzes() {
      const custom = this.db.customQuizzes || [];
      const ids = custom.map((c) => c.id);
      return D.QUIZZES.filter((q) => !ids.includes(q.id)).concat(custom);
    },
    quiz(id) { return this.allQuizzes().find((q) => q.id === id) || null; },

    /* --- academy --- */
    courses() { return D.COURSES || []; },
    course(id) { return this.courses().find((c) => c.id === id) || null; },
    courseLessons(course) { const out = []; (course.modules || []).forEach((m) => (m.lessons || []).forEach((l) => out.push(l))); return out; },
    courseProgress(userId, courseId) {
      let row = this.where("courseProgress", (c) => c.userId === userId && c.courseId === courseId)[0];
      if (!row) row = this.add("courseProgress", { userId, courseId, doneLessonIds: [], startedAt: new Date().toISOString() });
      return row;
    },

    /* --- notifications / activity --- */
    notify(userId, titleAr, titleEn, bodyAr, bodyEn) {
      this.add("notifications", { userId, titleAr, titleEn, bodyAr: bodyAr || "", bodyEn: bodyEn || "", read: false, at: new Date().toISOString() });
    },
    unread(userId) { return this.where("notifications", (n) => n.userId === userId && !n.read).length; },
    logActivity(userId, type, meta) {
      this.add("activity", { userId, type, at: new Date().toISOString(), meta: meta || {} });
      if (this.all("activity").length > 400) { this.db.activity = this.all("activity").slice(-400); this.save(); }
    },

    /* --- XP / level / badges --- */
    awardXp(userId, xp) {
      const u = this.user(userId); if (!u) return [];
      const before = this.level(u.xp).level;
      u.xp = (u.xp || 0) + xp;
      const after = this.level(u.xp).level;
      this.save();
      const badges = this.checkBadges(userId);
      if (after > before) this.notify(userId, "وصلت للمستوى " + after, "You reached level " + after, "", "");
      return badges;
    },
    level(xp) {
      const per = 500;
      const level = Math.floor((xp || 0) / per) + 1;
      const into = (xp || 0) % per;
      return { level, into, need: per - into, pct: Math.round((into / per) * 100) };
    },
    badgeList: [
      { id: "firstQuiz", test: (s) => s.attempts >= 1 },
      { id: "perfect", test: (s) => s.bestPct >= 100 },
      { id: "focus60", test: (s) => s.focusMinutes >= 60 },
      { id: "streak3", test: (s) => s.streak >= 3 },
      { id: "tenLessons", test: (s) => s.lessonsDone >= 10 }
    ],
    checkBadges(userId) {
      const u = this.user(userId); if (!u) return [];
      const s = this.stats(userId);
      u.badges = u.badges || [];
      const fresh = [];
      this.badgeList.forEach((b) => {
        if (!u.badges.includes(b.id) && b.test(s)) { u.badges.push(b.id); fresh.push(b.id); }
      });
      if (fresh.length) this.save();
      return fresh;
    },
    hasBadge(userId, id) { const u = this.user(userId); return !!(u && u.badges && u.badges.includes(id)); },

    /* --- analytics (real, from saved rows) --- */
    stats(userId) {
      const focusRows = this.where("focus", (f) => f.userId === userId);
      const focusMinutes = focusRows.reduce((a, f) => a + (f.minutes || 0), 0);
      const today = todayKey();
      const week = [];
      for (let i = 6; i >= 0; i--) {
        const k = addDays(today, -i);
        const mins = focusRows.filter((f) => todayKey(f.at) === k).reduce((a, f) => a + (f.minutes || 0), 0);
        week.push({ key: k, minutes: mins });
      }
      const weekMinutes = week.reduce((a, w) => a + w.minutes, 0);
      const attempts = this.where("attempts", (a) => a.userId === userId);
      const avgPct = attempts.length ? Math.round(attempts.reduce((a, x) => a + x.pct, 0) / attempts.length) : 0;
      const bestPct = attempts.length ? Math.max.apply(null, attempts.map((a) => a.pct)) : 0;
      const lessonsDone = this.where("completedLessons", (c) => c.userId === userId).length;
      const tasks = this.where("tasks", (x) => x.userId === userId);
      const tasksToday = tasks.filter((x) => x.date === today);
      const exams = this.where("exams", (x) => x.userId === userId).filter((x) => x.date >= today).sort((a, b) => (a.date < b.date ? -1 : 1));
      const days = new Set();
      attempts.forEach((a) => days.add(todayKey(a.finishedAt || a.startedAt)));
      focusRows.forEach((f) => days.add(todayKey(f.at)));
      this.where("completedLessons", (c) => c.userId === userId).forEach((c) => days.add(todayKey(c.at)));
      let streak = 0;
      let cursor = today;
      if (!days.has(today)) cursor = addDays(today, -1);
      while (days.has(cursor)) { streak++; cursor = addDays(cursor, -1); }
      const bySubject = {};
      attempts.forEach((a) => {
        const q = this.quiz(a.quizId); if (!q) return;
        const b = bySubject[q.subjectId] || (bySubject[q.subjectId] = { pctSum: 0, n: 0 });
        b.pctSum += a.pct; b.n++;
      });
      const subjectScores = Object.keys(bySubject).map((id) => ({ subjectId: id, avg: Math.round(bySubject[id].pctSum / bySubject[id].n), n: bySubject[id].n }));
      return {
        focusMinutes, weekMinutes, week, attempts: attempts.length, avgPct, bestPct, lessonsDone,
        tasksToday, tasksTotal: tasks.length, tasksDone: tasks.filter((x) => x.done).length,
        exams, streak, subjectScores,
        lastAttempts: attempts.slice().sort((a, b) => (a.finishedAt < b.finishedAt ? 1 : -1)).slice(0, 6)
      };
    },

    exportData() { return JSON.stringify(this.db, null, 2); },
    importData(json) {
      const parsed = JSON.parse(json);
      if (!parsed || !parsed.users) throw new Error("invalid");
      this.db = parsed; this.save();
    }
  };

  window.Store = Store;
})();
