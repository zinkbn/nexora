/* NEXORA — public landing page (navy + gold, cinematic hero). */
(function () {
  const { Icon, esc, num } = UI;
  const D = window.NEXORA_DATA;

  const C = {
    ar: {
      navHome: "الرئيسية", navTeacher: "المعلم الذكي", navPlanner: "المنظم الدراسي",
      navQuizzes: "الاختبارات", navSkills: "مهارات المستقبل", navMore: "المزيد",
      login: "تسجيل الدخول",
      h1a: "مستقبلك يبدأ", h1b: "بتعلّم أذكى",
      lead: "منصة تعليمية ذكية تجمع الطالب والمعلم وولي الأمر في تجربة واحدة: خطط دراسية، اختبارات بتصحيح فوري، وتحليلات حقيقية من تقدمك.",
      ctaStart: "ابدأ التعلم الآن", ctaDiscover: "اكتشف المنصة",
      aboutTitle: "من نحن؟",
      aboutText: "NEXORA منصة تعليمية مجانية تهدف إلى تطوير جيل جديد من المتعلمين القادرين على تحقيق أحلامهم، من خلال تعليم ذكي وتقنيات حديثة وتجربة تعليمية ممتعة.",
      aboutMore: "اعرف المزيد",
      feat: ["المعلم الذكي", "الأكاديمية التعليمية", "المنظم الدراسي", "التحديات والمسابقات", "متابعة تقدمك", "مهارات المستقبل"],
      trophyTitle: "عزّز نفسك",
      trophyText: "طوّر مهاراتك، حقّق أهدافك، واكتشف إمكانياتك مع NEXORA.",
      trophyCta: "ابدأ رحلتك",
      statsTitle: "أرقام المنصة",
      statsNote: "أرقام حقيقية من محتوى المنصة الآن — ليست إحصاءات استخدام.",
      stats: ["صفًا دراسيًا", "مادة تعليمية", "درسًا متاحًا", "اختبارًا تفاعليًا"],
      watchTitle: "شاهد كيف تعمل", watchSub: "جولة في المنصة",
      footerTag: "مع NEXORA .. نحو مستقبل أكثر إشراقاً",
      fLinks: ["من نحن", "الأسئلة الشائعة", "الدعم والمساعدة", "سياسة الخصوصية", "شروط الاستخدام"],
      theme: "المظهر", lang: "اللغة",
      dots: "شريحة"
    },
    en: {
      navHome: "Home", navTeacher: "Smart teacher", navPlanner: "Study planner",
      navQuizzes: "Tests", navSkills: "Future skills", navMore: "More",
      login: "Log in",
      h1a: "Your future starts", h1b: "with smarter learning",
      lead: "One smart platform for students, teachers and parents: study plans, instant-graded tests and analytics built from your own progress.",
      ctaStart: "Start learning now", ctaDiscover: "Explore the platform",
      aboutTitle: "About us",
      aboutText: "NEXORA is a free educational platform building a new generation of learners who can reach their goals, through smart teaching, modern tools and a learning experience that is genuinely enjoyable.",
      aboutMore: "Learn more",
      feat: ["Smart teacher", "Learning academy", "Study planner", "Challenges & contests", "Progress tracking", "Future skills"],
      trophyTitle: "Push yourself",
      trophyText: "Build your skills, hit your goals and discover what you can do with NEXORA.",
      trophyCta: "Start your journey",
      statsTitle: "Platform figures",
      statsNote: "Real counts from the content in the platform right now — not usage statistics.",
      stats: ["grades", "subjects", "lessons available", "interactive tests"],
      watchTitle: "See how it works", watchSub: "A tour of the platform",
      footerTag: "With NEXORA … toward a brighter future",
      fLinks: ["About", "FAQ", "Support", "Privacy policy", "Terms of use"],
      theme: "Theme", lang: "Language",
      dots: "slide"
    }
  };
  function L(k) { return C[getLang() === "ar" ? "ar" : "en"][k]; }

  const FEATURE_ICONS = ["bot", "graduation", "calendar", "trophy", "chart", "sparkles"];

  function render() {
    const grades = Store.grades().length;
    const subjects = Store.subjects().length;
    const lessons = Store.allLessons().length;
    const quizzes = Store.allQuizzes().length;
    const stats = [grades, subjects, lessons, quizzes];
    const statIcons = ["graduation", "book", "layers", "checkCircle"];

    const navItem = (label, href) => '<a class="nx-nav-link" href="' + href + '">' + esc(label) + "</a>";

    return '<div class="nx-landing">' +
      /* ---------- header ---------- */
      '<header class="nx-top">' +
        '<a class="nx-brand" href="#/">' +
          '<span class="nx-logo">' + Icon("graduation") + "</span>" +
          '<span class="nx-brand-txt"><b>NEXORA</b><i>' + esc(getLang() === "ar" ? "مستقبل التعلّم" : "The Future of Learning") + "</i></span>" +
        "</a>" +
        '<nav class="nx-nav">' +
          navItem(L("navHome"), "#/") +
          navItem(L("navTeacher"), "#/app/assistant") +
          navItem(L("navPlanner"), "#/app/planner") +
          navItem(L("navQuizzes"), "#/app/quizzes") +
          navItem(L("navSkills"), "#/app/skills") +
          navItem(L("navMore"), "#/app/academy") +
        "</nav>" +
        '<div class="nx-top-actions">' +
          '<button class="nx-ghost-btn" data-lang-toggle>' + Icon("globe") + esc(getLang() === "ar" ? "العربية" : "English") + "</button>" +
          '<button class="nx-ghost-btn" data-theme-toggle>' + Icon(getLang() === "ar" ? "moon" : "moon") + "</button>" +
          '<a class="nx-gold-btn" href="#/login">' + Icon("user") + esc(L("login")) + "</a>" +
        "</div>" +
      "</header>" +

      /* ---------- hero ---------- */
      '<section class="nx-hero">' +
        '<div class="nx-hero-copy">' +
          '<h1>' + esc(L("h1a")) + ' <span class="gold">' + esc(L("h1b")) + "</span></h1>" +
          '<p class="nx-lead">' + esc(L("lead")) + "</p>" +
          '<div class="nx-cta-row">' +
            '<a class="nx-gold-btn lg" href="#/signup">' + Icon("sparkles") + esc(L("ctaStart")) + "</a>" +
            '<a class="nx-outline-btn lg" href="#/login">' + Icon("play") + esc(L("ctaDiscover")) + "</a>" +
          "</div>" +
          '<div class="nx-dots"><i class="on"></i><i></i><i></i><i></i><i></i></div>' +
        "</div>" +
        '<div class="nx-hero-art"><img src="img-hero.jpg" alt="NEXORA" loading="eager"></div>' +
      "</section>" +

      /* ---------- about + features ---------- */
      '<section class="nx-band">' +
        '<div class="nx-about">' +
          "<h2>" + esc(L("aboutTitle")) + "</h2>" +
          '<p>' + esc(L("aboutText")) + "</p>" +
          '<a class="nx-outline-btn" href="#/login">' + esc(L("aboutMore")) + Icon("arrowLeft") + "</a>" +
        "</div>" +
        '<div class="nx-video">' +
          '<img src="img-video.jpg" alt="">' +
          '<span class="nx-play">' + Icon("play") + "</span>" +
        "</div>" +
        '<div class="nx-feats">' + L("feat").map((f, i) =>
          '<div class="nx-feat"><span class="nx-feat-ic">' + Icon(FEATURE_ICONS[i]) + "</span><b>" + esc(f) + "</b></div>").join("") +
        "</div>" +
      "</section>" +

      /* ---------- lower row ---------- */
      '<section class="nx-lower">' +
        '<div class="nx-trophy">' +
          '<img src="img-trophy.jpg" alt="">' +
          '<div class="nx-trophy-body"><h3>' + esc(L("trophyTitle")) + "</h3>" +
            '<p>' + esc(L("trophyText")) + "</p>" +
            '<a class="nx-gold-btn sm" href="#/app/quizzes">' + esc(L("trophyCta")) + Icon("arrowLeft") + "</a></div>" +
        "</div>" +
        '<div class="nx-stats">' +
          '<div class="nx-stats-head">' + Icon("chart") + "<b>" + esc(L("statsTitle")) + "</b></div>" +
          '<div class="nx-stats-row">' + stats.map((v, i) =>
            '<div class="nx-stat"><span class="nx-stat-ic">' + Icon(statIcons[i]) + '</span><b class="num">' + num(v) + "</b><i>" + esc(L("stats")[i]) + "</i></div>").join("") +
          "</div>" +
          '<p class="nx-stats-note">' + esc(L("statsNote")) + "</p>" +
        "</div>" +
        '<div class="nx-watch">' +
          '<img src="img-watch.jpg" alt="">' +
          '<div class="nx-watch-body"><b>' + esc(L("watchTitle")) + "</b><i>" + esc(L("watchSub")) + "</i></div>" +
        "</div>" +
      "</section>" +

      /* ---------- footer ---------- */
      '<footer class="nx-foot">' +
        '<div class="nx-foot-brand"><a class="nx-brand" href="#/">' +
          '<span class="nx-logo">' + Icon("graduation") + "</span>" +
          '<span class="nx-brand-txt"><b>NEXORA</b><i>' + esc(getLang() === "ar" ? "مستقبل التعلّم" : "The Future of Learning") + "</i></span>" +
        "</a></div>" +
        '<nav class="nx-foot-links">' + L("fLinks").map((x) => '<a href="#/login">' + esc(x) + "</a>").join("") + "</nav>" +
        '<div class="nx-foot-social">' +
          '<a href="#/login" aria-label="YouTube">' + Icon("video") + "</a>" +
          '<a href="#/login" aria-label="X">' + Icon("send") + "</a>" +
          '<a href="#/login" aria-label="TikTok">' + Icon("heart") + "</a>" +
          '<a href="#/login" aria-label="Facebook">' + Icon("users") + "</a>" +
        "</div>" +
        '<div class="nx-foot-tag">' + esc(L("footerTag")) + "</div>" +
      "</footer>" +
    "</div>";
  }

  function mount(app) {
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => app.setTheme(app.theme === "blue" ? "gold" : "blue")));
    document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => app.setLanguage(app.lang === "ar" ? "en" : "ar")));
  }

  window.Landing = { render, mount };
})();
