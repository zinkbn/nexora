/* NEXORA — app shell: theme/language, router, navigation, landing, auth, settings, assistant. */
(function () {
  /* Interface build. Bump together with the ?v= tags in index.html on every deploy. */
  const BUILD = "2026-12-18.8";
  window.NEXORA_BUILD = BUILD;
  /* Platform key slot: empty means a visitor must paste their own key on the AI page.
     A key cannot live in a public repository: GitHub blocks the commit and the key would be
     readable by anyone. Set it only from a non-public source, or use a server-side proxy. */
  window.NEXORA_AI_KEY = window.NEXORA_AI_KEY || "";
  const { Icon, esc, uname, num, toast, modal, confirmDialog, fmtDate, statCard, badge, emptyState } = UI;
  const D = window.NEXORA_DATA;
  window.Views = window.Views || {};

  const App = {
    theme: "blue",
    lang: "ar",
    user: null,

    async boot() {
      try { await Store.init(); } catch (e) { console.error(e); }
      const prefs = Store.prefs();
      this.theme = prefs.theme || "blue";
      this.lang = prefs.lang || "ar";
      setLang(this.lang);
      this.applyChrome();
      if (!Store.storageOK()) {
        const b = document.createElement("div");
        b.className = "banner";
        b.style.cssText = "margin:14px;border-radius:12px";
        b.innerHTML = Icon("alert") + "<div>" + esc(t("common.storageWarning")) + "</div>";
        document.getElementById("app").prepend(b);
      }
      window.addEventListener("hashchange", () => this.render());
      this.render();
    },

    applyChrome() {
      const html = document.documentElement;
      html.setAttribute("data-theme", this.theme);
      html.setAttribute("lang", this.lang);
      html.setAttribute("dir", this.lang === "ar" ? "rtl" : "ltr");
      document.title = this.lang === "ar" ? "نيكسورا — مستقبل التعلّم" : "NEXORA — The Future of Learning";
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", this.theme === "gold" ? "#090909" : "#071426");
      const skip = document.getElementById("skip-link");
      if (skip) skip.textContent = this.lang === "ar" ? "تخطي إلى المحتوى" : "Skip to content";
    },

    setTheme(theme) {
      this.theme = theme;
      Store.setPrefs({ theme });
      if (this.user) { this.user.settings = this.user.settings || {}; this.user.settings.theme = theme; Store.save(); }
      this.applyChrome();
      this.render();
    },
    setLanguage(lang) {
      this.lang = lang;
      setLang(lang);
      Store.setPrefs({ lang });
      if (this.user) { this.user.settings = this.user.settings || {}; this.user.settings.lang = lang; Store.save(); }
      this.applyChrome();
      this.render();
    },

    /* ---------- routing ---------- */
    parse() {
      const raw = (location.hash || "#/").replace(/^#\/?/, "");
      const parts = raw.split("/").filter(Boolean);
      return { parts, path: raw };
    },

    render() {
      this.user = Store.me();
      if (this.user && this.user.settings) {
        if (this.user.settings.theme && this.user.settings.theme !== this.theme) { this.theme = this.user.settings.theme; }
        if (this.user.settings.lang && this.user.settings.lang !== this.lang) { this.lang = this.user.settings.lang; setLang(this.lang); }
        this.applyChrome();
      }
      const { parts } = this.parse();
      const root = document.getElementById("app");
      const top = parts[0] || "";

      if (!this.user) {
        if (top === "signup") { root.innerHTML = this.authPage("signup"); this.mountAuth("signup"); return; }
        if (top === "login") { root.innerHTML = this.authPage("login"); this.mountAuth("login"); return; }
        root.innerHTML = this.landing(); this.mountLanding(); return;
      }

      if (!top || top === "" || top === "login" || top === "signup") { location.hash = "#/app/dashboard"; return; }

      const key = parts[1] || "dashboard";
      const view = Views[key] || Views.dashboard;
      const ctx = { user: this.user, params: parts.slice(2), key, app: this };
      let out;
      try { out = view.render(ctx); } catch (e) { console.error(e); out = { html: '<div class="page"><div class="banner">' + Icon("alert") + "<div>" + esc(t("common.error")) + "</div></div></div>" }; }
      const content = typeof out === "string" ? { html: out, mount: view.mount } : out;
      root.innerHTML = this.shell(content.html, key, (view.title ? view.title(ctx) : t("nav.dashboard")));
      if (content.mount) { try { content.mount(root, ctx); } catch (e) { console.error(e); } }
      this.mountChrome(root);
      if (content.mountAfterShell) content.mountAfterShell(root, ctx);
    },

    /* ---------- navigation config ---------- */
    navFor(role) {
      if (role === "teacher") {
        return [
          { section: "nav.main", items: [
            { key: "dashboard", label: "nav.dashboard", icon: "grid" },
            { key: "classes", label: "nav.classes", icon: "users" },
            { key: "assignments", label: "nav.assignments", icon: "book" },
            { key: "quizzes", label: "nav.quizzes", icon: "checkCircle" }
          ] },
          { section: "nav.tools", items: [
            { key: "students", label: "nav.students", icon: "graduation" },
            { key: "analytics", label: "nav.analytics", icon: "chart" },
            { key: "academy", label: "nav.academy", icon: "layers" },
            { key: "quizedit", label: "nav.quizEditor", icon: "edit" },
            { key: "library", label: "nav.library", icon: "book" }
          ] }
        ];
      }
      if (role === "parent") {
        return [
          { section: "nav.main", items: [
            { key: "dashboard", label: "nav.dashboard", icon: "grid" },
            { key: "children", label: "nav.children", icon: "users" },
            { key: "reports", label: "nav.reports", icon: "chart" }
          ] },
          { section: "nav.tools", items: [
            { key: "library", label: "nav.library", icon: "layers" }
          ] }
        ];
      }
      if (role === "admin") {
        return [
          { section: "nav.main", items: [
            { key: "dashboard", label: "nav.dashboard", icon: "grid" },
            { key: "users", label: "nav.users", icon: "users" },
            { key: "content", label: "nav.content", icon: "book" },
            { key: "subjects", label: "nav.subjects", icon: "layers" },
            { key: "quizedit", label: "nav.quizEditor", icon: "edit" }
          ] },
          { section: "nav.tools", items: [
            { key: "activity", label: "nav.activity", icon: "clock" },
            { key: "reports2", label: "nav.reports", icon: "chart" },
            { key: "analytics", label: "nav.analytics", icon: "chart" },
            { key: "academy", label: "nav.academy", icon: "sparkles" }
          ] }
        ];
      }
      return [
        { section: "nav.main", items: [
          { key: "dashboard", label: "nav.dashboard", icon: "grid" },
          { key: "academy", label: "nav.academy", icon: "layers" },
          { key: "library", label: "nav.library", icon: "book" },
          { key: "quizzes", label: "nav.quizzes", icon: "checkCircle" },
          { key: "planner", label: "nav.planner", icon: "calendar" }
        ] },
        { section: "nav.tools", items: [
          { key: "analytics", label: "nav.analytics", icon: "chart" },
          { key: "skills", label: "nav.skills", icon: "sparkles" },
          { key: "assistant", label: "nav.assistant", icon: "bot" }
        ] }
      ];
    },

    shell(inner, activeKey, title) {
      const u = this.user;
      const nav = this.navFor(u.role);
      const unread = Store.unread(u.id);
      const navHtml = nav.map((group) =>
        '<div class="nav-section">' + esc(t(group.section)) + "</div>" +
        group.items.map((it) =>
          '<a class="nav-item ' + (activeKey === it.key ? "active" : "") + '" href="#/app/' + it.key + '">' +
          Icon(it.icon) + "<span>" + esc(t(it.label)) + "</span></a>"
        ).join("")
      ).join("");

      return '<div class="shell">' +
        '<aside class="sidebar" id="sidebar" aria-label="' + esc(t("nav.main")) + '">' +
          '<a class="brand" href="#/app/dashboard">' +
            '<span class="brand-mark"><svg viewBox="0 0 64 64" fill="none"><path d="M18 46V18l28 28V18" stroke="#03212e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
            '<span><span class="brand-name">NEXORA</span><span class="brand-sub">' + esc(t("brand.tagline")) + "</span></span>" +
          "</a>" +
          '<nav class="nav">' + navHtml +
            '<div class="nav-section">' + esc(t("nav.account")) + "</div>" +
            '<a class="nav-item ' + (activeKey === "settings" ? "active" : "") + '" href="#/app/settings">' + Icon("settings") + "<span>" + esc(t("nav.settings")) + "</span></a>" +
            '<a class="nav-item" href="#/" data-action="logout">' + Icon("logout") + "<span>" + esc(t("nav.logout")) + "</span></a>" +
          "</nav>" +
          '<div class="sidebar-foot"><div class="side-note">' + esc(t("common.free")) + " · v1.0</div></div>" +
        "</aside>" +
        '<div class="main">' +
          '<header class="topbar">' +
            '<button class="icon-btn mob-bar" data-action="toggle-sidebar" aria-label="' + esc(t("nav.main")) + '">' + Icon("menu") + "</button>" +
            '<div class="topbar-title">' + esc(title) + "</div>" +
            '<div class="topbar-spacer"></div>' +
            '<button class="icon-btn" data-action="toggle-lang" title="' + esc(t("settings.language")) + '" aria-label="' + esc(t("settings.language")) + '">' + Icon("globe") + "</button>" +
            '<button class="icon-btn" data-action="toggle-theme" title="' + esc(t("settings.theme")) + '" aria-label="' + esc(t("settings.theme")) + '">' + Icon("moon") + "</button>" +
            '<div style="position:relative">' +
              '<button class="icon-btn" data-action="toggle-notifs" aria-label="' + esc(t("nav.notifications")) + '">' + Icon("bell") +
              (unread ? '<span style="position:absolute;top:-4px;inset-inline-end:-4px;background:var(--danger);color:#fff;font-size:.62rem;font-weight:800;border-radius:99px;padding:1px 5px">' + num(unread) + "</span>" : "") + "</button>" +
              '<div class="pop hide" id="notif-pop">' + this.notifList() + "</div>" +
            "</div>" +
            '<button class="user-chip" data-action="toggle-user">' +
              '<span class="avatar">' + esc((uname(u) || "N").slice(0, 1)) + "</span>" +
              '<span class="chip-text" style="text-align:start"><span class="nm">' + esc(uname(u)) + '</span><br><span class="rl">' + esc(t("role." + u.role)) + "</span></span>" +
            "</button>" +
          "</header>" +
          '<main id="main">' + inner + "</main>" +
        "</div>" +
      "</div>";
    },

    notifList() {
      const u = this.user;
      const list = Store.where("notifications", (n) => n.userId === u.id).slice().sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 6);
      if (!list.length) return '<div class="pop-item muted">' + esc(t("common.empty")) + "</div>";
      return list.map((n) =>
        '<div class="pop-item ' + (n.read ? "read" : "") + '"><span class="dot"></span><div><b>' +
        esc(this.lang === "ar" ? n.titleAr : n.titleEn) + "</b>" +
        ((this.lang === "ar" ? n.bodyAr : n.bodyEn) ? '<div class="muted" style="font-size:.78rem">' + esc(this.lang === "ar" ? n.bodyAr : n.bodyEn) + "</div>" : "") +
        '<div class="muted" style="font-size:.72rem">' + esc(UI.fmtDateTime(n.at)) + "</div></div></div>"
      ).join("");
    },

    mountChrome(root) {
      root.querySelectorAll("[data-action]").forEach((btn) => {
        const act = btn.getAttribute("data-action");
        btn.addEventListener("click", (e) => {
          if (act === "toggle-theme") { this.setTheme(this.theme === "blue" ? "gold" : "blue"); }
          else if (act === "toggle-lang") { this.setLanguage(this.lang === "ar" ? "en" : "ar"); }
          else if (act === "logout") { e.preventDefault(); Store.logout(); toast(t("auth.loggedOut")); location.hash = "#/"; this.render(); }
          else if (act === "toggle-sidebar") {
            const sb = document.getElementById("sidebar");
            sb.classList.toggle("open");
            let bd = document.querySelector(".sidebar-backdrop");
            if (sb.classList.contains("open")) {
              if (!bd) { bd = document.createElement("div"); bd.className = "sidebar-backdrop"; document.body.appendChild(bd); bd.addEventListener("click", () => { sb.classList.remove("open"); bd.remove(); }); }
            } else if (bd) bd.remove();
          } else if (act === "toggle-notifs") {
            const pop = document.getElementById("notif-pop");
            const wasHidden = pop.classList.contains("hide");
            pop.classList.toggle("hide");
            if (wasHidden) {
              Store.where("notifications", (n) => n.userId === this.user.id && !n.read).forEach((n) => { n.read = true; });
              Store.save();
              setTimeout(() => { const bell = pop.parentElement.querySelector(".icon-btn span"); if (bell) bell.remove(); }, 60);
            }
          } else if (act === "toggle-user") {
            location.hash = "#/app/settings";
          }
        });
      });
    },

    /* ---------- landing ---------- */
    landing() {
      const features = [
        ["grid", "landing.f1t", "landing.f1d"],
        ["checkCircle", "landing.f2t", "landing.f2d"],
        ["calendar", "landing.f3t", "landing.f3d"],
        ["users", "landing.f4t", "landing.f4d"],
        ["globe", "landing.f5t", "landing.f5d"],
        ["moon", "landing.f6t", "landing.f6d"]
      ].map((f) =>
        '<article class="feature"><div class="ic-wrap">' + Icon(f[0]) + "</div><h4>" + esc(t(f[1])) + "</h4><p>" + esc(t(f[2])) + "</p></article>"
      ).join("");

      const roles = [
        ["graduation", "role.student", "landing.f1d"],
        ["users", "role.teacher", "landing.f3d"],
        ["user", "role.parent", "landing.f4d"],
        ["shield", "role.admin", "landing.honestNeeds"]
      ].map((r) =>
        '<article class="feature"><div class="ic-wrap">' + Icon(r[0]) + "</div><h4>" + esc(t(r[1])) + "</h4><p>" + esc(t(r[2])) + "</p></article>"
      ).join("");

      const stages = D.STAGES.map((s) => {
        const grades = D.GRADES.filter((g) => g.stage === s.id).map((g) => '<span class="chip">' + esc(this.lang === "ar" ? g.ar : g.en) + "</span>").join("");
        return '<div class="card pad-sm"><div class="card-head"><h4 class="card-title">' + esc(this.lang === "ar" ? s.nameAr : s.nameEn) + "</h4></div>" +
          '<div class="row tight">' + grades + "</div></div>";
      }).join("");

      return '<div class="landing">' +
        '<nav class="landing-nav">' +
          '<a class="brand" href="#/" style="padding:0">' +
            '<span class="brand-mark"><svg viewBox="0 0 64 64" fill="none"><path d="M18 46V18l28 28V18" stroke="#03212e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
            '<span><span class="brand-name">NEXORA</span><span class="brand-sub">' + esc(t("brand.tagline")) + "</span></span>" +
          "</a>" +
          '<div style="flex:1"></div>' +
          '<button class="icon-btn" data-lang-toggle aria-label="' + esc(t("settings.language")) + '">' + Icon("globe") + "</button>" +
          '<button class="icon-btn" data-theme-toggle aria-label="' + esc(t("settings.theme")) + '">' + Icon("moon") + "</button>" +
          '<a class="btn btn-ghost btn-sm" href="#/login">' + esc(t("landing.login")) + "</a>" +
          '<a class="btn btn-primary btn-sm" href="#/signup">' + esc(t("landing.start")) + "</a>" +
        "</nav>" +
        '<section class="hero">' +
          "<div>" +
            '<div class="row tight mb-4"><span class="pill">' + Icon("sparkles") + esc(t("common.free")) + "</span><span class=\"pill\">" + Icon("globe") + esc(t("landing.metaEgypt")) + "</span></div>" +
            "<h1>" + esc(t("landing.heroTitle1")) + ' <span class="grad">' + esc(t("landing.heroTitle2")) + "</span></h1>" +
            '<p class="hero-lead">' + esc(t("landing.heroLead")) + "</p>" +
            '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="#/signup">' + Icon("arrowRight") + esc(t("landing.ctaPrimary")) + "</a>" +
            '<a class="btn btn-soft btn-lg" href="#/login">' + esc(t("landing.ctaSecondary")) + "</a></div>" +
            '<div class="hero-meta"><span>' + Icon("check") + esc(t("landing.metaFree")) + "</span><span>" + Icon("check") + esc(t("landing.metaArabic")) + "</span><span>" + Icon("check") + esc(t("landing.metaThemes")) + "</span></div>" +
          "</div>" +
          '<div class="hero-art" aria-hidden="true">' +
            '<div class="ha-card"><div class="ha-row"><span class="avatar sm">ي</span><div><b style="font-size:.86rem">' + esc(t("dash.greeting")) + " · " + esc(t("role.student")) + '</b><div class="muted" style="font-size:.72rem">' + esc(t("dash.greetingSub")) + "</div></div></div>" +
              '<div class="ha-bar"><i style="width:72%"></i></div></div>' +
            '<div class="ha-card"><div class="row between"><b style="font-size:.84rem">' + esc(t("dash.weeklyProgress")) + '</b><span class="badge ok">' + num(72) + "%</span></div>" +
              '<div class="ha-bar"><i style="width:64%"></i></div></div>' +
            '<div class="ha-card"><div class="row between"><b style="font-size:.84rem">' + esc(t("quiz.title")) + "</b>" + badge("", "5/5", "ok") + "</div>" +
              '<div class="muted" style="font-size:.76rem;margin-top:4px">' + esc(t("quiz.correctOf", { c: 5, n: 5 })) + "</div></div>" +
            '<div class="ha-card"><div class="row between"><b style="font-size:.84rem">' + esc(t("planner.focusTitle")) + "</b>" + Icon("clock") + "</div>" +
              '<div class="muted" style="font-size:.76rem;margin-top:4px">25:00</div></div>' +
          "</div>" +
        "</section>" +

        '<div class="section-title"><h2>' + esc(t("landing.featuresTitle")) + '</h2><span class="sub">' + esc(t("landing.featuresSub")) + "</span></div>" +
        '<div class="feature-grid">' + features + "</div>" +

        '<div class="section-title"><h2>' + esc(t("landing.rolesTitle")) + '</h2><span class="sub">' + esc(t("landing.rolesSub")) + "</span></div>" +
        '<div class="feature-grid">' + roles + "</div>" +

        '<div class="section-title"><h2>' + esc(t("landing.curriculumTitle")) + '</h2><span class="sub">' + esc(t("landing.curriculumSub")) + "</span></div>" +
        '<div class="grid g-3">' + stages + "</div>" +

        '<div class="section-title"><h2>' + esc(t("landing.honestTitle")) + "</h2></div>" +
        '<div class="grid g-2">' +
          '<div class="card"><div class="card-head"><span class="badge ok">' + Icon("check") + esc(t("landing.honestLocal")) + "</span></div><p class=\"muted mb-0\">" + esc(t("landing.honestLocalList")) + "</p></div>" +
          '<div class="card"><div class="card-head"><span class="badge warn">' + Icon("alert") + esc(t("landing.honestNeeds")) + "</span></div><p class=\"muted mb-0\">" + esc(t("landing.honestNeedsList")) + "</p></div>" +
        "</div>" +

        '<footer class="foot"><span>' + esc(t("landing.footer")) + "</span><span>NEXORA · v1.0</span></footer>" +
      "</div>";
    },

    mountLanding() {
      document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => this.setTheme(this.theme === "blue" ? "gold" : "blue")));
      document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => this.setLanguage(this.lang === "ar" ? "en" : "ar")));
      window.addEventListener("scroll", () => {
        const n = document.querySelector(".landing-nav");
        if (n) n.classList.toggle("scrolled", window.scrollY > 8);
      }, { passive: true });
    },

    /* ---------- auth ---------- */
    authPage(mode) {
      const isSignup = mode === "signup";
      const demos = [
        ["student@nexora.demo", "role.student", "يوسف أحمد"],
        ["teacher@nexora.demo", "role.teacher", "أ. سارة منصور"],
        ["parent@nexora.demo", "role.parent", "أحمد سمير"],
        ["admin@nexora.demo", "role.admin", "إدارة نيكسورا"]
      ].map((d) =>
        '<button class="demo-btn" data-demo="' + d[0] + '"><b>' + esc(t(d[1])) + "</b><span>" + esc(d[2]) + "</span></button>"
      ).join("");

      const gradeOptions = D.GRADES.map((g) => '<option value="' + g.stage + ":" + g.grade + '">' + esc(this.lang === "ar" ? g.ar : g.en) + "</option>").join("");

      return '<div class="auth-wrap"><div style="width:min(460px,100%)">' +
        '<div class="row between mb-4" style="padding:0 4px">' +
          '<a class="brand" href="#/" style="padding:0"><span class="brand-mark"><svg viewBox="0 0 64 64" fill="none"><path d="M18 46V18l28 28V18" stroke="#03212e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '<span><span class="brand-name">NEXORA</span><span class="brand-sub">' + esc(t("brand.tagline")) + "</span></span></a>" +
          '<div class="row tight"><button class="icon-btn" data-lang-toggle>' + Icon("globe") + '</button><button class="icon-btn" data-theme-toggle>' + Icon("moon") + "</button></div>" +
        "</div>" +
        '<div class="auth-card">' +
          "<h1>" + esc(t(isSignup ? "auth.signupTitle" : "auth.loginTitle")) + "</h1>" +
          '<p class="sub">' + esc(t(isSignup ? "auth.signupSub" : "auth.loginSub")) + "</p>" +
          '<form id="auth-form" novalidate>' +
            (isSignup ? UI.field(t("common.name"), '<input class="input" name="name" autocomplete="name" placeholder="' + esc(t("auth.namePlaceholder")) + '" required>', "", "name") : "") +
            UI.field(t("common.email"), '<input class="input" name="email" type="email" autocomplete="email" placeholder="' + esc(t("auth.emailPlaceholder")) + '" required>', "", "email") +
            UI.field(t("common.password"), '<input class="input" name="password" type="password" autocomplete="' + (isSignup ? "new-password" : "current-password") + '" placeholder="' + esc(t("auth.passwordPlaceholder")) + '" required>', "", "password") +
            (isSignup ?
              '<div class="field"><label class="label">' + esc(t("common.role")) + '</label><select class="select" name="role">' +
                '<option value="student">' + esc(t("role.student")) + "</option>" +
                '<option value="teacher">' + esc(t("role.teacher")) + "</option>" +
                '<option value="parent">' + esc(t("role.parent")) + "</option>" +
              "</select></div>" +
              '<div class="field" id="grade-field"><label class="label">' + esc(t("auth.gradeLabel")) + '</label><select class="select" name="grade">' + gradeOptions + "</select></div>" +
              '<label class="check mb-4"><input type="checkbox" name="terms" required><span>' + esc(t("common.free")) + " · " + esc(t("common.savedLocally")) + "</span></label>"
              : "") +
            '<button class="btn btn-primary btn-block btn-lg" type="submit">' + esc(t(isSignup ? "auth.signupBtn" : "auth.loginBtn")) + "</button>" +
          "</form>" +
          '<div class="auth-switch">' + esc(t(isSignup ? "auth.haveAccount" : "auth.noAccount")) + ' <a href="#/' + (isSignup ? "login" : "signup") + '">' + esc(t(isSignup ? "auth.loginLink" : "auth.signupLink")) + "</a></div>" +
          '<div class="demo-accounts"><div class="row between"><b style="font-size:.84rem">' + esc(t("auth.demoTitle")) + '</b><span class="muted" style="font-size:.72rem">' + esc(t("auth.demoHint")) + "</span></div>" +
            '<div class="demo-grid">' + demos + "</div></div>" +
          '<p class="hint mt-4" style="text-align:center">' + esc(t("auth.localAuthNote")) + "</p>" +
        "</div></div></div>";
    },

    mountAuth(mode) {
      document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => this.setTheme(this.theme === "blue" ? "gold" : "blue")));
      document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => this.setLanguage(this.lang === "ar" ? "en" : "ar")));
      const form = document.getElementById("auth-form");
      const roleSel = form && form.querySelector('select[name="role"]');
      const gradeField = document.getElementById("grade-field");
      if (roleSel) roleSel.addEventListener("change", () => { gradeField.style.display = roleSel.value === "student" ? "" : "none"; });

      if (form) form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const email = String(fd.get("email") || "").trim();
        const password = String(fd.get("password") || "");
        let bad = false;
        form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { markInvalid(form, "email", t("common.invalidEmail")); bad = true; }
        if (password.length < 6) { markInvalid(form, "password", t("common.shortPassword")); bad = true; }
        if (mode === "signup" && String(fd.get("name") || "").trim().length < 2) { markInvalid(form, "name", t("common.requiredField")); bad = true; }
        if (bad) return;

        if (mode === "login") {
          const res = await Store.login(email, password);
          if (!res.ok) { markInvalid(form, "password", t("auth.badCreds")); return; }
          toast(t("auth.welcomeBack") + " · " + uname(res.user), "ok");
          this.user = res.user;
          location.hash = "#/app/dashboard"; this.render();
        } else {
          const g = String(fd.get("grade") || "").split(":");
          const res = await Store.signup({
            name: String(fd.get("name") || "").trim(), email, password,
            role: String(fd.get("role") || "student"),
            stage: g[0] || "", grade: Number(g[1]) || null
          });
          if (!res.ok) { markInvalid(form, "email", t("auth.emailTaken")); return; }
          toast(t("auth.accountCreated"), "ok");
          this.user = res.user;
          location.hash = "#/app/dashboard"; this.render();
        }
      });

      document.querySelectorAll("[data-demo]").forEach((b) => b.addEventListener("click", async () => {
        const res = await Store.login(b.getAttribute("data-demo"), "nexora123");
        if (res.ok) {
          toast(t("auth.welcomeBack") + " · " + uname(res.user), "ok");
          this.user = res.user;
          location.hash = "#/app/dashboard"; this.render();
        } else toast(t("common.error"), "err");
      }));
    },

    /* ---------- settings ---------- */
    settingsView(ctx) {
      const u = ctx.user;
      const st = u.settings || {};
      const showBoard = st.showInLeaderboard !== false;
      const size = (() => { try { return Math.round((Store.exportData().length / 1024) * 10) / 10; } catch (e) { return 0; } })();
      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("settings.title")) + '</h1><p class="sub">' + esc(u.email) + " · " + esc(t("role." + u.role)) + "</p></div></div>" +
        '<div class="grid g-2">' +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("settings.theme")) + "</h3></div>" +
            '<div class="grid g-2">' +
              '<button class="btn ' + (this.theme === "blue" ? "btn-primary" : "btn-ghost") + '" data-set-theme="blue" style="justify-content:flex-start">' + Icon("sparkles") + esc(t("settings.themeBlue")) + "</button>" +
              '<button class="btn ' + (this.theme === "gold" ? "btn-primary" : "btn-ghost") + '" data-set-theme="gold" style="justify-content:flex-start">' + Icon("award") + esc(t("settings.themeGold")) + "</button>" +
            "</div></section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("settings.language")) + "</h3></div>" +
            '<div class="grid g-2">' +
              '<button class="btn ' + (this.lang === "ar" ? "btn-primary" : "btn-ghost") + '" data-set-lang="ar">' + esc(t("settings.arabic")) + "</button>" +
              '<button class="btn ' + (this.lang === "en" ? "btn-primary" : "btn-ghost") + '" data-set-lang="en">' + esc(t("settings.english")) + "</button>" +
            "</div></section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("settings.privacy")) + "</h3></div>" +
            '<label class="check"><input type="checkbox" id="set-board" ' + (showBoard ? "checked" : "") + "><span>" + esc(t("settings.showInLeaderboard")) + "</span></label>" +
            '<p class="hint mt-3">' + esc(t("parent.privacyNote")) + "</p></section>" +
          '<section class="card"><div class="card-head"><h3 class="card-title">' + esc(t("settings.data")) + "</h3></div>" +
            '<div class="stack">' +
              '<button class="btn btn-ghost" id="btn-export">' + Icon("download") + esc(t("settings.exportData")) + "</button>" +
              '<label class="btn btn-ghost" style="cursor:pointer">' + Icon("upload") + esc(t("settings.importData")) +
                '<input type="file" id="file-import" accept="application/json" class="hide"></label>' +
              '<button class="btn btn-danger" id="btn-reset">' + Icon("trash") + esc(t("settings.resetData")) + "</button>" +
            "</div>" +
            '<div class="kv mt-4"><span>' + esc(t("settings.storageUsed")) + "</span><span>" + num(size) + " KB</span></div>" +
            '<div class="kv"><span>' + esc(t("common.build")) + '</span><span style="font-variant-numeric:tabular-nums">' + esc(BUILD) + "</span></div>" +
            '<div class="kv"><span>' + esc(t("settings.version")) + "</span><span>v1.0</span></div>" +
          "</section>" +
          '<section class="card span-2"><div class="card-head"><h3 class="card-title">' + esc(t("settings.integrations")) + "</h3></div>" +
            '<div class="stack">' +
              '<div class="banner info" style="margin:0">' + Icon("info") + "<div><b>Supabase</b><br>" + esc(t("settings.supabaseNote")) + "</div></div>" +
              '<div class="banner" style="margin:0">' + Icon("alert") + "<div><b>" + esc(t("nav.assistant")) + "</b><br>" + esc(t("settings.aiNote")) + "</div></div>" +
              '<div class="banner" style="margin:0">' + Icon("alert") + "<div><b>" + esc(t("common.needsService")) + "</b><br>" + esc(t("landing.honestNeedsList")) + "</div></div>" +
            "</div></section>" +
        "</div></div>";
    },

    mountSettings(root) {
      root.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => this.setTheme(b.getAttribute("data-set-theme"))));
      root.querySelectorAll("[data-set-lang]").forEach((b) => b.addEventListener("click", () => this.setLanguage(b.getAttribute("data-set-lang"))));
      const board = root.querySelector("#set-board");
      if (board) board.addEventListener("change", () => {
        this.user.settings = this.user.settings || {};
        this.user.settings.showInLeaderboard = board.checked;
        Store.save(); toast(t("settings.saved"), "ok");
      });
      const exp = root.querySelector("#btn-export");
      if (exp) exp.addEventListener("click", () => {
        const blob = new Blob([Store.exportData()], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "nexora-data-" + Store.todayKey() + ".json";
        a.click(); URL.revokeObjectURL(a.href);
      });
      const imp = root.querySelector("#file-import");
      if (imp) imp.addEventListener("change", () => {
        const f = imp.files && imp.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => { try { Store.importData(String(r.result)); toast(t("common.saved"), "ok"); location.hash = "#/app/dashboard"; this.render(); } catch (e) { toast(t("common.error"), "err"); } };
        r.readAsText(f);
      });
      const reset = root.querySelector("#btn-reset");
      if (reset) reset.addEventListener("click", async () => {
        const ok = await confirmDialog(t("settings.resetData"), t("settings.resetConfirm"), t("common.delete"));
        if (!ok) return;
        await Store.resetAll(); toast(t("settings.resetDone"), "ok"); location.hash = "#/"; this.render();
      });
    },

    /* ---------- assistant (Gemini with a key kept in this browser) ---------- */
    assistantUserKey() {
      try { return localStorage.getItem("nexora.geminiKey") || ""; } catch (e) { return ""; }
    },
    assistantDefaultKey() {
      return String(window.NEXORA_AI_KEY || "").trim();
    },
    /* A visitor's own key wins; otherwise the platform key from config.js is used. */
    assistantKey() {
      return this.assistantUserKey() || this.assistantDefaultKey();
    },

    assistantModel() { try { return localStorage.getItem("nexora.geminiModel") || ""; } catch (e) { return ""; } },
    setAssistantModel(m) { try { if (m) localStorage.setItem("nexora.geminiModel", m); else localStorage.removeItem("nexora.geminiModel"); } catch (e) {} },

    /* One primary model, proven against the platform key. Discovery runs only after a failure. */
    PRIMARY_MODEL: "gemini-3.5-flash-lite",
    FALLBACK_MODELS: ["gemini-3.5-flash"],

    /* Only called when the primary model actually fails: ask the API what this key may use. */
    async geminiPickModel(key) {
      const cached = this.assistantModel();
      if (cached) return cached;
      let list = [];
      try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", {
          headers: { "x-goog-api-key": key }
        });
        if (res.ok) {
          const data = await res.json();
          list = (data.models || [])
            .filter((m) => (m.supportedGenerationMethods || []).indexOf("generateContent") > -1)
            .map((m) => String(m.name || "").replace(/^models\//, ""))
            .filter((n) => n && !/tts|image|imagen|audio|live|embed|customtools|aqa|vision|veo/i.test(n));
        }
      } catch (e) { list = []; }
      if (!list.length) list = [this.PRIMARY_MODEL].concat(this.FALLBACK_MODELS);
      const score = (n) => {
        const v = parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [0, 0])[1]) || 0;
        const tier = /flash-lite/.test(n) ? 2 : (/flash/.test(n) ? 3 : (/pro/.test(n) ? 1 : 0));
        return (v >= 3 ? 100 : 0) + tier * 10 + v;
      };
      list.sort((a, b) => score(b) - score(a));
      this.setAssistantModel(list[0]);
      return list[0];
    },

    geminiErrorText(status, msg) {
      const m = String(msg || "");
      if (status === 400 || status === 401 || status === 403) {
        if (/api key not valid|api_key_invalid|invalid api key|api key expired/i.test(m)) return t("assistant.errKey");
        return t("assistant.errKeyGeneric") + (m ? " (" + m + ")" : "");
      }
      if (status === 429) return t("assistant.errQuota");
      if (status === 404) return t("assistant.errModel");
      if (status >= 500) return t("assistant.errServer");
      return t("assistant.callFailed") + " " + (m || ("HTTP " + status));
    },

    /* Streams the answer so words appear as they arrive; 30s hard stop. */
    async geminiStream(key, model, body, onText) {
      const ctrl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 30000) : null;
      const url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":streamGenerateContent?alt=sse";
      let res = null;
      try {
        res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify(body),
          signal: ctrl ? ctrl.signal : undefined
        });
      } catch (e) {
        if (timer) clearTimeout(timer);
        const err = new Error(e && e.name === "AbortError" ? t("assistant.errTimeout") : t("assistant.errNetwork"));
        err.kind = e && e.name === "AbortError" ? "timeout" : "network";
        throw err;
      }
      if (!res.ok) {
        if (timer) clearTimeout(timer);
        let msg = "";
        try { const j = JSON.parse(await res.text()); msg = (j.error && j.error.message) || ""; } catch (e) { msg = ""; }
        const err = new Error(this.geminiErrorText(res.status, msg) + " [" + model + (msg ? " · " + msg : "") + "]");
        err.kind = "http"; err.status = res.status; err.raw = msg;
        throw err;
      }
      let full = "";
      try {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = "";
        while (true) {
          const chunk = await reader.read();
          if (chunk.done) break;
          buf += dec.decode(chunk.value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop();
          for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.indexOf("data:") !== 0) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            let j = null;
            try { j = JSON.parse(payload); } catch (e) { continue; }
            const cand = (j.candidates || [])[0] || {};
            const parts = (cand.content && cand.content.parts) || [];
            const t2 = parts.map((x) => x.text || "").join("");
            if (t2) { full += t2; if (onText) onText(full); }
          }
        }
      } catch (e) {
        if (timer) clearTimeout(timer);
        if (e && e.name === "AbortError") { const er = new Error(t("assistant.errTimeout")); er.kind = "timeout"; throw er; }
        if (full) return full;
        const er = new Error(t("assistant.errNetwork")); er.kind = "network"; throw er;
      }
      if (timer) clearTimeout(timer);
      if (full) return full;
      const er = new Error(t("assistant.emptyAnswer")); er.kind = "empty"; throw er;
    },

    async geminiAnswer(key, history, question, onText) {
      const subjects = Store.subjects().map((x) => x.ar).join("، ");
      const sys = "أنت «نيكسورا AI»، مساعد دراسي لمنصة تعليمية مصرية (من الصف الأول الابتدائي حتى الثالث الثانوي). " +
        "أجب بالعربية بوضوح وبإيجاز، واشرح خطوة بخطوة عند الحاجة. المواد: " + subjects + ". لا تخترع مصادر أو معلومات.";
      const contents = [];
      (history || []).slice(-6).forEach((m) => {
        if (!m.text) return;
        contents.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: String(m.text) }] });
      });
      contents.push({ role: "user", parts: [{ text: question }] });
      const body = {
        system_instruction: { parts: [{ text: sys }] },
        contents: contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 600 }
      };
      const cached = this.assistantModel();
      const primary = cached || this.PRIMARY_MODEL;
      try {
        return await this.geminiStream(key, primary, body, onText);
      } catch (err) {
        if (!(err && err.kind === "http" && err.status === 404)) throw err;
        this.setAssistantModel("");
        const again = await this.geminiPickModel(key);
        if (!again || again === primary) {
          const fb = this.FALLBACK_MODELS[0];
          if (!fb || fb === primary) throw err;
          return await this.geminiStream(key, fb, body, onText);
        }
        return await this.geminiStream(key, again, body, onText);
      }
    },

    isErrorText(text) {
      const x = String(text || "");
      return /تعذر الاتصال|Could not reach|المفتاح غير صحيح|The key is not valid|رفضت الخدمة|rejected the key|حد الاستخدام|rate limit|غير متاح لهذا المفتاح|not available to this key/.test(x);
    },

    assistantView(ctx) {
      const u = ctx.user;
      const key = this.assistantKey();
      const convo = (Store.db.assistantChat || []).filter((c) => c.userId === u.id);
      const first = convo.length ? convo : [{ role: "bot", text: t(key ? "assistant.readyHint" : "assistant.notConnected"), at: new Date().toISOString() }];
      const bubbles = first.map((m) =>
        '<div class="card pad-sm" style="align-self:' + (m.role === "user" ? "flex-end" : "flex-start") + ";max-width:min(640px,92%);background:" +
        (m.role === "user" ? "color-mix(in oklab, var(--primary) 14%, var(--surface))" : "color-mix(in oklab, var(--surface) 80%, transparent)") + '">' +
        '<div style="font-size:.72rem;color:var(--muted);font-weight:800;margin-bottom:4px">' + esc(m.role === "user" ? uname(u) : "NEXORA AI") + "</div>" +
        '<div style="font-size:.9rem;line-height:1.7">' + esc(m.text).replace(/\n/g, "<br>") + "</div>" +
        (m.role !== "user" && App.isErrorText(m.text) && m.build && m.build !== BUILD
          ? '<div style="font-size:.74rem;color:var(--muted);margin-top:6px">' + esc(t("assistant.staleError")) + "</div>" : "") + "</div>"
      ).join("");
      return '<div class="page">' +
        '<div class="page-head"><div><h1>' + esc(t("assistant.title")) + '</h1><p class="sub">' + esc(t("assistant.sub")) + "</p></div>" +
          '<div class="head-actions">' + (key
            ? '<span class="badge ok">' + Icon("check") + esc(t("assistant.connected")) + "</span>"
            : '<span class="badge warn">' + Icon("alert") + esc(t("common.notConnected")) + "</span>") +
            (key && !this.assistantUserKey() && this.assistantDefaultKey() ? '<span class="badge ghost">' + esc(t("assistant.platformKey")) + "</span>" : "") +
            (convo.some((m) => App.isErrorText(m.text)) ? '<button class="btn btn-ghost btn-sm" id="clear-errors">' + Icon("alert") + esc(t("assistant.clearErrors")) + "</button>" : "") +
            '<button class="btn btn-ghost btn-sm" id="clear-chat">' + Icon("trash") + esc(t("assistant.clear")) + "</button></div></div>" +
        (key ? "" : '<div class="banner">' + Icon("alert") + "<div>" + esc(t("assistant.notConnected")) + "</div></div>") +
        (this._keyAuthFailed ? '<div class="banner">' + Icon("alert") + "<div>" + esc(t("assistant.keyFallback")) + "</div></div>" : "") +
        '<section class="card mb-4"><div class="card-head"><h3 class="card-title">' + esc(t("assistant.ownKeyTitle")) + "</h3>" +
          (key ? '<span class="badge ghost" style="margin-inline-start:auto">' + esc(t("common.savedLocally")) + "</span>" : "") + "</div>" +
          '<div class="row" style="gap:10px;flex-wrap:wrap">' +
            '<input class="input" id="ai-key" type="password" autocomplete="off" placeholder="' + esc(t("assistant.keyPlaceholder")) + '" style="flex:1;min-width:220px">' +
            '<button class="btn btn-primary btn-sm" id="ai-key-save">' + Icon("key") + esc(t("assistant.keySave")) + "</button>" +
            (key ? '<button class="btn btn-ghost btn-sm" id="ai-key-clear">' + Icon("trash") + esc(t("assistant.keyClear")) + "</button>" : "") +
          "</div>" +
          '<p class="hint mt-2">' + esc(this.assistantUserKey() ? t("assistant.keyNote") : t("assistant.defaultKeyNote")) +
            (key && this.assistantModel() ? " · " + esc(t("assistant.modelLabel")) + esc(this.assistantModel()) : "") + "</p></section>" +
        '<div class="card"><div class="stack" id="chat-log" style="max-height:52vh;overflow:auto">' + bubbles + "</div>" +
          '<form id="chat-form" class="row mt-4" style="gap:8px">' +
            '<input class="input" id="chat-input" placeholder="' + esc(t("assistant.placeholder")) + '" autocomplete="off" style="flex:1">' +
            '<button class="btn btn-primary" type="submit">' + Icon("send") + esc(t("assistant.send")) + "</button>" +
          "</form>" +
          '<p class="hint mt-3">' + esc(t("assistant.history")) + "</p>" +
        "</div></div>";
    },

    mountAssistant(root, ctx) {
      const u = ctx.user;
      const log = root.querySelector("#chat-log");
      const form = root.querySelector("#chat-form");
      const input = root.querySelector("#chat-input");
      const scroll = () => { if (log) log.scrollTop = log.scrollHeight; };
      scroll();

      const saveMsg = (role, text) => {
        let convo = (Store.db.assistantChat || []).find((c) => c.userId === u.id);
        if (!convo) { convo = { userId: u.id, messages: [] }; Store.db.assistantChat = Store.db.assistantChat || []; Store.db.assistantChat.push(convo); }
        convo.messages.push({ role: role, text: text, at: new Date().toISOString(), build: BUILD });
        Store.save();
      };
      const bubble = (role, text) => {
        const wrap = document.createElement("div");
        wrap.className = "card pad-sm";
        wrap.style.alignSelf = role === "user" ? "flex-end" : "flex-start";
        wrap.style.maxWidth = "min(640px,92%)";
        wrap.innerHTML = '<div style="font-size:.72rem;color:var(--muted);font-weight:800;margin-bottom:4px">' +
          esc(role === "user" ? uname(u) : "NEXORA AI") + "</div>" +
          '<div class="ai-body" style="font-size:.9rem;line-height:1.7"></div>';
        wrap.querySelector(".ai-body").textContent = text;
        log.appendChild(wrap);
        scroll();
        return wrap.querySelector(".ai-body");
      };

      const kSave = root.querySelector("#ai-key-save");
      const kIn = root.querySelector("#ai-key");
      if (kSave) kSave.addEventListener("click", () => {
        const v = String((kIn && kIn.value) || "").trim();
        if (!v) { toast(t("assistant.keyEmpty"), "err"); return; }
        try { localStorage.setItem("nexora.geminiKey", v); localStorage.removeItem("nexora.geminiModel"); } catch (e) { toast(t("assistant.keySaveFailed"), "err"); return; }
        if (kIn) kIn.value = "";
        toast(t("assistant.keySaved"), "ok");
        App.render();
      });
      const kClear = root.querySelector("#ai-key-clear");
      if (kClear) kClear.addEventListener("click", () => {
        try { localStorage.removeItem("nexora.geminiKey"); localStorage.removeItem("nexora.geminiModel"); } catch (e) {}
        toast(t("assistant.keyCleared"), "ok");
        App.render();
      });

      if (form) form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const q = String((input && input.value) || "").trim();
        if (!q) return;
        bubble("user", q);
        saveMsg("user", q);
        if (input) input.value = "";
        const key = App.assistantKey();
        if (!key) { bubble("bot", t("assistant.noKeyReply")); return; }
        const slot = bubble("bot", t("assistant.thinking"));
        slot.parentNode.classList.add("is-thinking");
        const btn = form.querySelector("button[type=submit]");
        if (btn) btn.disabled = true;
        try {
          const history = ((Store.db.assistantChat || []).find((c) => c.userId === u.id) || {}).messages || [];
          const answer = await App.geminiAnswer(key, history.slice(0, -1), q, (partial) => {
            if (slot.parentNode.classList.contains("is-thinking")) slot.parentNode.classList.remove("is-thinking");
            slot.textContent = partial;
            scroll();
          });
          slot.parentNode.classList.remove("is-thinking");
          slot.textContent = answer;
          saveMsg("bot", answer);
        } catch (err) {
          slot.textContent = (err && err.message) || t("assistant.callFailed");
          if (err && err.kind === "http" && (err.status === 400 || err.status === 401 || err.status === 403) && !App.assistantUserKey()) {
            App._keyAuthFailed = true;
            App.render();
          }
        } finally {
          if (btn) btn.disabled = false;
          scroll();
        }
      });

      const clearErrors = root.querySelector("#clear-errors");
      if (clearErrors) clearErrors.addEventListener("click", () => {
        const convo = (Store.db.assistantChat || []).find((c) => c.userId === u.id);
        if (convo) convo.messages = (convo.messages || []).filter((m) => !App.isErrorText(m.text));
        Store.save();
        App.render();
      });

      const clear = root.querySelector("#clear-chat");
      if (clear) clear.addEventListener("click", () => {
        Store.db.assistantChat = (Store.db.assistantChat || []).filter((c) => c.userId !== u.id);
        Store.save();
        this.render();
      });
    }
  };

  function markInvalid(form, name, msg) {
    const input = form.querySelector('[name="' + name + '"]');
    if (!input) return;
    const field = input.closest(".field");
    if (!field) return;
    field.classList.add("invalid");
    const e = field.querySelector(".err-msg");
    if (e) e.textContent = msg;
  }

  /* register built-in views */
  Views.settings = { title: () => t("nav.settings"), render: (ctx) => App.settingsView(ctx), mount: (root, ctx) => App.mountSettings(root, ctx) };
  Views.assistant = { title: () => t("nav.assistant"), render: (ctx) => App.assistantView(ctx), mount: (root, ctx) => App.mountAssistant(root, ctx) };

  /* Landing page lives in view-landing.js (navy + gold rebuild). */
  App.landing = function () { return window.Landing ? window.Landing.render() : ""; };
  App.mountLanding = function () { if (window.Landing) window.Landing.mount(this); };

  window.App = App;
  document.addEventListener("DOMContentLoaded", () => App.boot());
})();
