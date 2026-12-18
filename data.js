/* NEXORA — curriculum structure, sample content and demo seed data.
   IMPORTANT: every lesson/quiz marked `sample: true` is illustrative content written
   for this demo. It is NOT the official Egyptian ministry curriculum, and the UI labels
   it as sample content everywhere it appears. */

(function () {
  const STAGES = [
    { id: "primary", nameAr: "المرحلة الابتدائية", nameEn: "Primary", grades: [1, 2, 3, 4, 5, 6] },
    { id: "prep", nameAr: "المرحلة الإعدادية", nameEn: "Preparatory", grades: [1, 2, 3] },
    { id: "secondary", nameAr: "المرحلة الثانوية", nameEn: "Secondary", grades: [1, 2, 3] }
  ];

  const GRADES = [
    { stage: "primary", grade: 1, ar: "الصف الأول الابتدائي", en: "Grade 1" },
    { stage: "primary", grade: 2, ar: "الصف الثاني الابتدائي", en: "Grade 2" },
    { stage: "primary", grade: 3, ar: "الصف الثالث الابتدائي", en: "Grade 3" },
    { stage: "primary", grade: 4, ar: "الصف الرابع الابتدائي", en: "Grade 4" },
    { stage: "primary", grade: 5, ar: "الصف الخامس الابتدائي", en: "Grade 5" },
    { stage: "primary", grade: 6, ar: "الصف السادس الابتدائي", en: "Grade 6" },
    { stage: "prep", grade: 7, ar: "الصف الأول الإعدادي", en: "Prep 1" },
    { stage: "prep", grade: 8, ar: "الصف الثاني الإعدادي", en: "Prep 2" },
    { stage: "prep", grade: 9, ar: "الصف الثالث الإعدادي", en: "Prep 3" },
    { stage: "secondary", grade: 10, ar: "الصف الأول الثانوي", en: "Secondary 1" },
    { stage: "secondary", grade: 11, ar: "الصف الثاني الثانوي", en: "Secondary 2" },
    { stage: "secondary", grade: 12, ar: "الصف الثالث الثانوي", en: "Secondary 3" }
  ];

  const SUBJECTS = [
    { id: "arabic", ar: "اللغة العربية", en: "Arabic", icon: "book", color: "#18BDEB" },
    { id: "math", ar: "الرياضيات", en: "Mathematics", icon: "sigma", color: "#8B72FF" },
    { id: "science", ar: "العلوم", en: "Science", icon: "flask", color: "#2fd39a" },
    { id: "english", ar: "اللغة الإنجليزية", en: "English", icon: "globe", color: "#f5b13c" },
    { id: "social", ar: "الدراسات الاجتماعية", en: "Social Studies", icon: "map", color: "#e07a6a" },
    { id: "physics", ar: "الفيزياء", en: "Physics", icon: "atom", color: "#18BDEB" },
    { id: "chemistry", ar: "الكيمياء", en: "Chemistry", icon: "flask", color: "#8B72FF" },
    { id: "biology", ar: "الأحياء", en: "Biology", icon: "leaf", color: "#2fd39a" },
    { id: "ict", ar: "تكنولوجيا المعلومات", en: "ICT", icon: "cpu", color: "#f5b13c" },
    { id: "philosophy", ar: "الفلسفة والمنطق", en: "Philosophy & Logic", icon: "brain", color: "#e07a6a" },
    { id: "religion", ar: "التربية الدينية", en: "Religious Education", icon: "heart", color: "#f5b13c" },
    { id: "history", ar: "التاريخ", en: "History", icon: "clock", color: "#18BDEB" },
    { id: "geography", ar: "الجغرافيا", en: "Geography", icon: "map", color: "#2fd39a" }
  ];

  const TERMS = [{ n: 1, ar: "الترم الأول", en: "Term 1" }, { n: 2, ar: "الترم الثاني", en: "Term 2" }];

  /* ---- Sample lessons (illustrative only) ---- */
  const LESSONS = [
    {
      id: "l-math-s2-linear", grade: 10, subjectId: "math", term: 1, unit: 1, mins: 46, videoUrl: "https://www.youtube.com/watch?v=SFrZ-xuTZdM", sample: false,
      ar: "حل المعادلة من الدرجة الثانية في متغير واحد",
      en: "Solving a quadratic equation in one variable",
      bodyAr: [
        "هذا الدرس مخصص لحل معادلة من الدرجة الثانية في متغير واحد، وهي معادلة يظهر فيها المتغير مرفوعًا للأس الثاني.",
        "الفيديو هو أول درس رياضيات للصف الأول الثانوي في المنهج الحالي، ويشرح طريقة الحل خطوة بخطوة.",
        "بعد الدرس يستطيع الطالب التعرف على شكل المعادلة التربيعية وبدء حلها بالطريقة التي يعرضها الفيديو.",
        "الشرح الكامل والأمثلة في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson covers solving a quadratic equation in one variable, where the variable appears raised to the second power.",
        "The video is the first mathematics lesson of the current first-year secondary curriculum and works through the method step by step.",
        "After it, the student should recognise the form of a quadratic equation and start solving it the way the video shows.",
        "The full explanation and worked examples are in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-sci-p3-photo", grade: 8, subjectId: "science", term: 1, unit: 2, mins: 32, videoUrl: "https://www.youtube.com/watch?v=XrJKSIj7CYw", sample: false,
      ar: "البناء الضوئي في النبات",
      en: "Photosynthesis in plants",
      bodyAr: [
        "هذا الدرس عن البناء الضوئي في النبات: كيف تصنع النبتة غذاءها.",
        "الفيديو هو الدرس الأول من الوحدة الثالثة في منهج العلوم للصف الثاني الإعدادي.",
        "بعد الدرس يستطيع الطالب شرح فكرة البناء الضوئي كما عرضها الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about photosynthesis in plants: how a plant makes its own food.",
        "The video is the first lesson of unit three in the second-year preparatory science curriculum.",
        "After it, the student should be able to explain photosynthesis as the video presents it.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-ar-p1-grammar", grade: 7, subjectId: "arabic", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=RiUQ7-s-tm8", sample: false,
      ar: "الجملة الاسمية والفعلية",
      en: "Nominal and verbal sentences",
      bodyAr: [
        "هذا الدرس في النحو عن نوعي الجملة في العربية: الجملة الاسمية التي تبدأ باسم، والجملة الفعلية التي تبدأ بفعل.",
        "الفيديو هو الدرس الثالث في النحو للصف الأول الإعدادي، ويشرح الجملتين مع إعراب ما فيهما.",
        "بعد الدرس يستطيع الطالب تمييز الجملة الاسمية من الفعلية وإعراب أركان كل منهما كما في الفيديو.",
        "الشرح الكامل والأمثلة في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This grammar lesson covers the two kinds of Arabic sentence: the nominal sentence, which begins with a noun, and the verbal sentence, which begins with a verb.",
        "The video is lesson three of the first-year preparatory grammar course and explains both, including the case endings of their parts.",
        "After it, the student should be able to tell a nominal sentence from a verbal one and parse the parts of each as the video does.",
        "The full explanation and examples are in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-eng-s2-tenses", grade: 10, subjectId: "english", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=7IpIX0lx3tM", sample: false,
      ar: "المضارع البسيط",
      en: "The present simple",
      bodyAr: [
        "هذا الدرس عن المضارع البسيط في اللغة الإنجليزية.",
        "الفيديو من الوحدة الثامنة في منهج الصف الأول الثانوي، ويشرح المضارع البسيط وقواعده.",
        "بعد الدرس يستطيع الطالب تكوين جمل صحيحة بالمضارع البسيط كما في الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about the present simple in English.",
        "The video is from unit eight of the first-year secondary course and explains the present simple and its rules.",
        "After it, the student should be able to form correct present simple sentences as the video shows.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-chem-s3-bond", grade: 7, subjectId: "science", term: 1, unit: 3, mins: 70, videoUrl: "https://www.youtube.com/watch?v=JrO70584yj0", sample: false,
      ar: "الروابط الكيميائية: الأيونية والتساهمية",
      en: "Chemical bonds: ionic and covalent",
      bodyAr: [
        "هذا الدرس يعرض نوعي الروابط الكيميائية: الرابطة الأيونية والرابطة التساهمية.",
        "الفيديو هو الدرس الرابع في منهج العلوم للصف الأول الإعدادي.",
        "بعد الدرس يستطيع الطالب التمييز بين الرابطتين كما شرحهما الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson presents the two kinds of chemical bond: the ionic bond and the covalent bond.",
        "The video is the fourth lesson in the first-year preparatory science curriculum.",
        "After it, the student should be able to tell the two bonds apart as the video explains them.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-soc-p2-geo", grade: 8, subjectId: "social", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=FhYBN3E9DmI", sample: false,
      ar: "موقع ومظاهر سطح قارتي آسيا وأوروبا",
      en: "Location and landforms of Asia and Europe",
      bodyAr: [
        "هذا الدرس عن موقع قارتي آسيا وأوروبا ومظاهر سطحهما.",
        "الفيديو من منهج الدراسات الاجتماعية للصف الثاني الإعدادي في المنهج الجديد.",
        "بعد الدرس يستطيع الطالب وصف موقع القارتين وأهم مظاهر السطح كما يعرضها الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson covers the location of Asia and Europe and the main features of their surface.",
        "The video is from the second-year preparatory social studies curriculum.",
        "After it, the student should be able to describe where the two continents lie and their main landforms as the video shows.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-ict-p1-computer", grade: 7, subjectId: "ict", term: 1, unit: 1, mins: 41, videoUrl: "https://www.youtube.com/watch?v=EmVOTuGMBp0", sample: false,
      ar: "التكنولوجيا الخضراء",
      en: "Green technology",
      bodyAr: [
        "هذا الدرس عن التكنولوجيا الخضراء.",
        "الفيديو هو الدرس الأول في مادة الكمبيوتر وتكنولوجيا المعلومات للصف الأول الإعدادي.",
        "بعد الدرس يستطيع الطالب شرح معنى التكنولوجيا الخضراء كما ورد في الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about green technology.",
        "The video is the first lesson in the first-year preparatory computer and ICT course.",
        "After it, the student should be able to explain what green technology means as the video sets it out.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-phys-s3-newton", grade: 10, subjectId: "physics", term: 1, unit: 2, mins: 49, videoUrl: "https://www.youtube.com/watch?v=kx8H2LUpykw", sample: false,
      ar: "قوانين نيوتن للحركة",
      en: "Newton's laws of motion",
      bodyAr: [
        "هذا الدرس عن قوانين نيوتن للحركة.",
        "الفيديو من مقرر الفيزياء للصف الأول الثانوي ويشرح قوانين نيوتن.",
        "بعد الدرس يستطيع الطالب ذكر القوانين وتطبيقها على أمثلة كما في الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about Newton's laws of motion.",
        "The video is from the first-year secondary physics course and explains Newton's laws.",
        "After it, the student should be able to state the laws and apply them to examples as the video does.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-bio-p3-cell", grade: 7, subjectId: "science", term: 1, unit: 1, mins: 43, videoUrl: "https://www.youtube.com/watch?v=88Bjb0ZJT8g", sample: false,
      ar: "الخلية: وحدة بناء الكائن الحي",
      en: "The cell: unit of life",
      bodyAr: [
        "هذا الدرس عن الخلية بوصفها وحدة بناء الكائن الحي.",
        "الفيديو هو الدرس الأول من الوحدة الثالثة في منهج العلوم للصف الأول الإعدادي.",
        "بعد الدرس يستطيع الطالب وصف الخلية ومكانها في بناء الكائن الحي كما يعرضها الفيديو.",
        "الشرح الكامل في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about the cell as the building unit of a living organism.",
        "The video is the first lesson of unit three in the first-year preparatory science curriculum.",
        "After it, the student should be able to describe the cell and its place in the organism's structure as the video shows.",
        "The full explanation is in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-math-p2-fractions", grade: 8, subjectId: "math", term: 1, unit: 2, mins: 37, videoUrl: "https://www.youtube.com/watch?v=BFmXcH3ctu8", sample: false,
      ar: "العمليات على الأعداد الحقيقية",
      en: "Operations on real numbers",
      bodyAr: [
        "هذا الدرس عن العمليات على الأعداد الحقيقية: الجمع والطرح والضرب والقسمة عليها.",
        "الفيديو هو الدرس الثالث في رياضيات الصف الثاني الإعدادي في المنهج الحالي، ويشرح هذه العمليات خطوة بخطوة.",
        "بعد الدرس يستطيع الطالب إجراء العمليات الأربع على الأعداد الحقيقية كما في الفيديو.",
        "الشرح الكامل والأمثلة في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This lesson is about operations on real numbers: adding, subtracting, multiplying and dividing them.",
        "The video is lesson three of the current second-year preparatory mathematics curriculum and works through those operations step by step.",
        "After it, the student should be able to carry out all four operations on real numbers as the video shows.",
        "The full explanation and worked examples are in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-ar-s2-rhetoric", grade: 10, subjectId: "arabic", term: 1, unit: 2, mins: 42, videoUrl: "https://www.youtube.com/watch?v=13EWls3Jf58", sample: false,
      ar: "المجاز والتشبيه",
      en: "Figurative language and simile",
      bodyAr: [
        "هذا الدرس في البلاغة عن المجاز والتشبيه.",
        "الفيديو من مقرر البلاغة للصف الأول الثانوي، وهو أول درس بلاغة في الترم الأول، ويشرح المجاز والتشبيه.",
        "بعد الدرس يستطيع الطالب التمييز بين المجاز والتشبيه كما يعرضهما الفيديو.",
        "الشرح الكامل والأمثلة في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This rhetoric lesson is about figurative language (المجاز) and simile (التشبيه).",
        "The video is from the first-year secondary rhetoric course, the first rhetoric lesson of the first term, and explains both.",
        "After it, the student should be able to tell figurative expression from simile as the video presents them.",
        "The full explanation and examples are in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-phil-s3-logic", grade: 12, subjectId: "philosophy", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=aBTEdSNnIko", sample: false,
      ar: "مبادئ المنطق: القياس",
      en: "Logic basics: the syllogism",
      bodyAr: [
        "هذا الدرس في المنطق عن القياس، وهو استدلال ينتقل فيه الذهن من مقدمتين إلى نتيجة تلزم عنهما.",
        "الفيديو هو الدرس الخامس في مقرر المنطق للصف الثالث الثانوي، ويشرح القياس بوصفه استدلالًا غير مباشر.",
        "بعد الدرس يستطيع الطالب التعرف على صورة القياس وتمييز مقدماته من نتيجته كما يعرضها الفيديو.",
        "الشرح الكامل والأمثلة في الفيديو أعلى الصفحة."
      ],
      bulletsAr: [],
      bodyEn: [
        "This logic lesson is about the syllogism: reasoning that moves from two premises to a conclusion that follows from them.",
        "The video is lesson five of the third-year secondary logic course and explains the syllogism as indirect inference.",
        "After it, the student should be able to recognise the form of a syllogism and tell its premises from its conclusion as the video shows.",
        "The full explanation and examples are in the video at the top of the page."
      ],
      bulletsEn: [],
    },
    {
      id: "l-g1-arabic", grade: 1, subjectId: "arabic", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=gb_-8cRO3Qs", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g1-english", grade: 1, subjectId: "english", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=OfMmXNrrp-g", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g1-math", grade: 1, subjectId: "math", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=a6nNM_neRUU", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g1-science", grade: 1, subjectId: "science", term: 1, unit: 1, mins: 10, videoUrl: "https://www.youtube.com/watch?v=FrZk0jkLAcA", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g1-religion", grade: 1, subjectId: "religion", term: 1, unit: 1, mins: 12, videoUrl: "https://www.youtube.com/watch?v=beVKMLIR1N8", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g1-ict", grade: 1, subjectId: "ict", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=YD6K5WORNTs", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-arabic", grade: 2, subjectId: "arabic", term: 1, unit: 1, mins: 18, videoUrl: "https://www.youtube.com/watch?v=rTIcQ1oKqH4", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-english", grade: 2, subjectId: "english", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=6RyUCDeITf0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-math", grade: 2, subjectId: "math", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=TcZxPaAwxB4", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-science", grade: 2, subjectId: "science", term: 1, unit: 1, mins: 11, videoUrl: "https://www.youtube.com/watch?v=HRZV8WfXqZU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-religion", grade: 2, subjectId: "religion", term: 1, unit: 1, mins: 9, videoUrl: "https://www.youtube.com/watch?v=13WQmssJf5A", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g2-ict", grade: 2, subjectId: "ict", term: 1, unit: 1, mins: 14, videoUrl: "https://www.youtube.com/watch?v=KpF72yqmU3M", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-arabic", grade: 3, subjectId: "arabic", term: 1, unit: 1, mins: 10, videoUrl: "https://www.youtube.com/watch?v=MhKntqxNsds", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-english", grade: 3, subjectId: "english", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=Ui4qE4ZgUj0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-math", grade: 3, subjectId: "math", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=c9Mb6rXJ-dI", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-science", grade: 3, subjectId: "science", term: 1, unit: 1, mins: 11, videoUrl: "https://www.youtube.com/watch?v=cuA64GKbgOU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-religion", grade: 3, subjectId: "religion", term: 1, unit: 1, mins: 14, videoUrl: "https://www.youtube.com/watch?v=YoC25xwe-dg", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g3-ict", grade: 3, subjectId: "ict", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=7_Tddt69HYs", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-arabic", grade: 4, subjectId: "arabic", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=2jMvv8WX4JA", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-english", grade: 4, subjectId: "english", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=jYP-TgarhAw", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-math", grade: 4, subjectId: "math", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=P_6E-jU-4xM", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-science", grade: 4, subjectId: "science", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=X7O5u7DDUrc", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-religion", grade: 4, subjectId: "religion", term: 1, unit: 1, mins: 21, videoUrl: "https://www.youtube.com/watch?v=U6quRdTvp5g", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-ict", grade: 4, subjectId: "ict", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=24O7o1skqyA", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g4-social", grade: 4, subjectId: "social", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=RH4khMjcIds", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-arabic", grade: 5, subjectId: "arabic", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=Z9OHQ9o9lWU", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-english", grade: 5, subjectId: "english", term: 1, unit: 1, mins: 22, videoUrl: "https://www.youtube.com/watch?v=CG_6bGaofbA", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-math", grade: 5, subjectId: "math", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=ZvZ3IF3Z6_k", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-science", grade: 5, subjectId: "science", term: 1, unit: 1, mins: 17, videoUrl: "https://www.youtube.com/watch?v=6hbYKrmg1Pg", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-religion", grade: 5, subjectId: "religion", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=lwJNi2Ts8tY", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-ict", grade: 5, subjectId: "ict", term: 1, unit: 1, mins: 27, videoUrl: "https://www.youtube.com/watch?v=05HA-0Hr-BA", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g5-social", grade: 5, subjectId: "social", term: 1, unit: 1, mins: 27, videoUrl: "https://www.youtube.com/watch?v=rswr-XtQnd4", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-arabic", grade: 6, subjectId: "arabic", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=SaDoymMhWuQ", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-english", grade: 6, subjectId: "english", term: 1, unit: 1, mins: 34, videoUrl: "https://www.youtube.com/watch?v=I_G_C7jP_yg", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-math", grade: 6, subjectId: "math", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=Js70YXwH2wE", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-science", grade: 6, subjectId: "science", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=Y6wcZf1NA8Q", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-religion", grade: 6, subjectId: "religion", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=RAmoBtrqyns", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-ict", grade: 6, subjectId: "ict", term: 1, unit: 1, mins: 23, videoUrl: "https://www.youtube.com/watch?v=gpb72QBL8NM", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g6-social", grade: 6, subjectId: "social", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=H7vxUjTpCIg", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g7-english", grade: 7, subjectId: "english", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=vb6dIGY1fr8", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g7-math", grade: 7, subjectId: "math", term: 1, unit: 1, mins: 43, videoUrl: "https://www.youtube.com/watch?v=kWdcwoeJhHU", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g7-science", grade: 7, subjectId: "science", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=3O_KOnB80nQ", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g7-social", grade: 7, subjectId: "social", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=pQs5aEc8k_Y", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g8-arabic", grade: 8, subjectId: "arabic", term: 1, unit: 1, mins: 17, videoUrl: "https://www.youtube.com/watch?v=q7Z2GtiEJfU", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g8-english", grade: 8, subjectId: "english", term: 1, unit: 1, mins: 41, videoUrl: "https://www.youtube.com/watch?v=Fn5V3mwxPck", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g8-science", grade: 8, subjectId: "science", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=4pOTpt16cGY", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g8-ict", grade: 8, subjectId: "ict", term: 1, unit: 1, mins: 37, videoUrl: "https://www.youtube.com/watch?v=MZ1-_kfbops", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g9-arabic", grade: 9, subjectId: "arabic", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=MIAiz7uIOwE", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g9-english", grade: 9, subjectId: "english", term: 1, unit: 1, mins: 30, videoUrl: "https://www.youtube.com/watch?v=ExevJ90r4fU", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g9-math", grade: 9, subjectId: "math", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=d8Cz2o4rW6Y", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g9-social", grade: 9, subjectId: "social", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=Yy_zozI7bRc", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g9-ict", grade: 9, subjectId: "ict", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=G3mdOShXFws", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g10-science", grade: 10, subjectId: "science", term: 1, unit: 1, mins: 33, videoUrl: "https://www.youtube.com/watch?v=oxK1GE0fswU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g10-social", grade: 10, subjectId: "social", term: 1, unit: 1, mins: 25, videoUrl: "https://www.youtube.com/watch?v=Tqgy4pCmCcg", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g10-philosophy", grade: 10, subjectId: "philosophy", term: 1, unit: 1, mins: 33, videoUrl: "https://www.youtube.com/watch?v=ARlJaZvq-Sw", sample: false, videoSlot: true,
      ar: "الفلسفة والمنطق",
      en: "Philosophy & Logic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-arabic", grade: 11, subjectId: "arabic", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=jjxPWrsnj5Q", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-english", grade: 11, subjectId: "english", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=-W1jrpTAI_0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-physics", grade: 11, subjectId: "physics", term: 1, unit: 1, mins: 51, videoUrl: "https://www.youtube.com/watch?v=tFIzzOTM0Fo", sample: false, videoSlot: true,
      ar: "الفيزياء",
      en: "Physics",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-chemistry", grade: 11, subjectId: "chemistry", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=4ESVxeIeJ_w", sample: false, videoSlot: true,
      ar: "الكيمياء",
      en: "Chemistry",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-biology", grade: 11, subjectId: "biology", term: 1, unit: 1, mins: 28, videoUrl: "https://www.youtube.com/watch?v=nSsAD-KVxDs", sample: false, videoSlot: true,
      ar: "الأحياء",
      en: "Biology",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-history", grade: 11, subjectId: "history", term: 1, unit: 1, mins: 30, videoUrl: "https://www.youtube.com/watch?v=4vdfTe5LT34", sample: false, videoSlot: true,
      ar: "التاريخ",
      en: "History",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-geography", grade: 11, subjectId: "geography", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=nEd-XH1enC8", sample: false, videoSlot: true,
      ar: "الجغرافيا",
      en: "Geography",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g11-philosophy", grade: 11, subjectId: "philosophy", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=ndVaElu9ZeQ", sample: false, videoSlot: true,
      ar: "الفلسفة والمنطق",
      en: "Philosophy & Logic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g12-arabic", grade: 12, subjectId: "arabic", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=1I8l3bEWIy4", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g12-english", grade: 12, subjectId: "english", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=w_TA9pTZFJA", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g12-biology", grade: 12, subjectId: "biology", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=H931POabkCE", sample: false, videoSlot: true,
      ar: "الأحياء",
      en: "Biology",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g12-history", grade: 12, subjectId: "history", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=V_a096O3nJU", sample: false, videoSlot: true,
      ar: "التاريخ",
      en: "History",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    },
    {
      id: "l-g12-geography", grade: 12, subjectId: "geography", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=wjomc05hi5g", sample: false, videoSlot: true,
      ar: "الجغرافيا",
      en: "Geography",
      bodyAr: ["الفيديو أعلى الصفحة يشرح هذا الدرس كاملًا. شاهد الشرح، ثم استخدم هذه الصفحة للمراجعة وللرجوع إلى ملاحظاتك."],
      bodyEn: ["The video at the top of the page explains this lesson in full. Watch it, then use this page for revision and for your notes."]
    }
  ];

  /* ---- Sample quizzes ---- */
  function q(id, ar, en, optsAr, optsEn, correct, expAr, expEn) {
    return { id, ar, en, optsAr, optsEn, correct, expAr, expEn };
  }

  const QUIZZES = [
    {
      id: "q-math-linear", grade: 10, subjectId: "math", mins: 8, sample: false,
      ar: "حل معادلة ومتباينة من الدرجة الثانية في متغير واحد",
      en: "Solving a quadratic equation and inequality in one variable",
      questions: [
        q("1", "الصورة العامة لمعادلة من الدرجة الثانية في متغير واحد هي", "الصورة العامة لمعادلة من الدرجة الثانية في متغير واحد هي", ["ax + b = 0", "ax² + bx + c = 0 حيث أ لا تساوي صفرًا", "ax² + bx + c = 0 حيث أ = 0", "ax³ + bx = 0"], ["ax + b = 0", "ax² + bx + c = 0 حيث أ لا تساوي صفرًا", "ax² + bx + c = 0 حيث أ = 0", "ax³ + bx = 0"], 1, "معادلة الدرجة الثانية لازم فيها حد تربيعي ومعامله لا يساوي صفرًا.", "معادلة الدرجة الثانية لازم فيها حد تربيعي ومعامله لا يساوي صفرًا."),
        q("2", "حلول المعادلة x² − 5x + 6 = 0 هي", "حلول المعادلة x² − 5x + 6 = 0 هي", ["−2 و −3", "1 و 6", "2 و 3", "−1 و −6"], ["−2 و −3", "1 و 6", "2 و 3", "−1 و −6"], 2, "لأن x² − 5x + 6 = (x − 2)(x − 3)، فيكون x = 2 أو x = 3.", "لأن x² − 5x + 6 = (x − 2)(x − 3)، فيكون x = 2 أو x = 3."),
        q("3", "المميز في المعادلة ax² + bx + c = 0 يساوي", "المميز في المعادلة ax² + bx + c = 0 يساوي", ["b² + 4ac", "b² − 4ac", "4ac − b²", "b − 4ac"], ["b² + 4ac", "b² − 4ac", "4ac − b²", "b − 4ac"], 1, "المميز = b² − 4ac، وبنستخدمه لتحديد نوع جذري المعادلة.", "المميز = b² − 4ac، وبنستخدمه لتحديد نوع جذري المعادلة."),
        q("4", "إذا كان المميز أقل من صفر فإن المعادلة", "إذا كان المميز أقل من صفر فإن المعادلة", ["لها جذران مختلفان", "لها جذر واحد مكرر", "ليس لها حل في الأعداد الحقيقية", "لها عدد لا نهائي من الحلول"], ["لها جذران مختلفان", "لها جذر واحد مكرر", "ليس لها حل في الأعداد الحقيقية", "لها عدد لا نهائي من الحلول"], 2, "لأن جذر عدد سالب غير حقيقي، فمفيش حل حقيقي.", "لأن جذر عدد سالب غير حقيقي، فمفيش حل حقيقي."),
        q("5", "إذا كان المميز يساوي صفرًا فإن المعادلة", "إذا كان المميز يساوي صفرًا فإن المعادلة", ["لها جذر حقيقي واحد مكرر", "ليس لها حل", "لها جذران مختلفان", "لها ثلاثة جذور"], ["لها جذر حقيقي واحد مكرر", "ليس لها حل", "لها جذران مختلفان", "لها ثلاثة جذور"], 0, "لما المميز يساوي صفرًا الجذران يتساويان فيكون جذر واحد مكرر.", "لما المميز يساوي صفرًا الجذران يتساويان فيكون جذر واحد مكرر."),
        q("6", "حل المعادلة x² − 9 = 0 هو", "حل المعادلة x² − 9 = 0 هو", ["x = 3 فقط", "x = −3 فقط", "x = 9", "x = 3 أو x = −3"], ["x = 3 فقط", "x = −3 فقط", "x = 9", "x = 3 أو x = −3"], 3, "لأن x² = 9، فالجذران 3 و −3.", "لأن x² = 9، فالجذران 3 و −3."),
        q("7", "حل المتباينة x² − 4 < 0 هو", "حل المتباينة x² − 4 < 0 هو", ["−2 < x < 2", "x < −2 أو x > 2", "x > 2 فقط", "x < 2"], ["−2 < x < 2", "x < −2 أو x > 2", "x > 2 فقط", "x < 2"], 0, "لأن (x − 2)(x + 2) < 0 تتحقق فقط بين الجذرين −2 و 2.", "لأن (x − 2)(x + 2) < 0 تتحقق فقط بين الجذرين −2 و 2."),
        q("8", "القانون العام لحل معادلة من الدرجة الثانية هو", "القانون العام لحل معادلة من الدرجة الثانية هو", ["x = (b ± جذر(b² − 4ac)) / 2a", "x = (−b ± جذر(b² − 4ac)) / 2a", "x = (−b ± جذر(b² + 4ac)) / a", "x = −b / 2a"], ["x = (b ± جذر(b² − 4ac)) / 2a", "x = (−b ± جذر(b² − 4ac)) / 2a", "x = (−b ± جذر(b² + 4ac)) / a", "x = −b / 2a"], 1, "القانون العام: سالب b زائد أو ناقص جذر المميز على 2a.", "القانون العام: سالب b زائد أو ناقص جذر المميز على 2a.")
      ]
    },
    {
      id: "q-sci-photo", grade: 9, subjectId: "science", mins: 6, sample: false,
      ar: "أنواع التفاعلات الكيميائية",
      en: "Types of chemical reactions",
      questions: [
        q("1", "التفاعل الكيميائي هو", "التفاعل الكيميائي هو", ["تغير في شكل المادة فقط", "تكسير الروابط في المتفاعلات وتكوين روابط جديدة في النواتج", "تحول المادة من حالة إلى حالة دون تغير تركيبها", "خلط مادتين دون أي تغير"], ["تغير في شكل المادة فقط", "تكسير الروابط في المتفاعلات وتكوين روابط جديدة في النواتج", "تحول المادة من حالة إلى حالة دون تغير تركيبها", "خلط مادتين دون أي تغير"], 1, "التفاعل الكيميائي بيكسر روابط المتفاعلات ويكوّن روابط جديدة في النواتج.", "التفاعل الكيميائي بيكسر روابط المتفاعلات ويكوّن روابط جديدة في النواتج."),
        q("2", "المواد الناتجة من التفاعل الكيميائي تسمى", "المواد الناتجة من التفاعل الكيميائي تسمى", ["المتفاعلات", "المحفزات", "النواتج", "الرواسب"], ["المتفاعلات", "المحفزات", "النواتج", "الرواسب"], 2, "اللي بعد السهم اسمه نواتج واللي قبله متفاعلات.", "اللي بعد السهم اسمه نواتج واللي قبله متفاعلات."),
        q("3", "أي مما يلي ليس من شواهد حدوث تفاعل كيميائي", "أي مما يلي ليس من شواهد حدوث تفاعل كيميائي", ["تغير اللون", "تصاعد غاز", "تكوّن راسب", "تغير شكل المادة دون تغير تركيبها"], ["تغير اللون", "تصاعد غاز", "تكوّن راسب", "تغير شكل المادة دون تغير تركيبها"], 3, "تغير الشكل وحده تغير فيزيائي مش دليل على تفاعل كيميائي.", "تغير الشكل وحده تغير فيزيائي مش دليل على تفاعل كيميائي."),
        q("4", "التفاعل A + B ← AB يسمى", "التفاعل A + B ← AB يسمى", ["اتحادًا مباشرًا", "انحلالًا حراريًا", "إحلالًا بسيطًا", "إحلالًا مزدوجًا"], ["اتحادًا مباشرًا", "انحلالًا حراريًا", "إحلالًا بسيطًا", "إحلالًا مزدوجًا"], 0, "مادتان اتحدتا لتكوين مركب واحد، فده اتحاد مباشر.", "مادتان اتحدتا لتكوين مركب واحد، فده اتحاد مباشر."),
        q("5", "تفاعل الانحلال الحراري يحتاج إلى", "تفاعل الانحلال الحراري يحتاج إلى", ["الضوء فقط", "الحرارة", "الماء", "الضغط المنخفض"], ["الضوء فقط", "الحرارة", "الماء", "الضغط المنخفض"], 1, "الانحلال الحراري بيحتاج تسخين، وده معنى كلمة حراري.", "الانحلال الحراري بيحتاج تسخين، وده معنى كلمة حراري."),
        q("6", "التفاعل AB + CD ← AD + CB يسمى", "التفاعل AB + CD ← AD + CB يسمى", ["إحلالًا مزدوجًا", "اتحادًا مباشرًا", "انحلالًا حراريًا", "إحلالًا بسيطًا"], ["إحلالًا مزدوجًا", "اتحادًا مباشرًا", "انحلالًا حراريًا", "إحلالًا بسيطًا"], 0, "كل عنصر حل محل عنصر تاني في المركب الآخر، فده إحلال مزدوج.", "كل عنصر حل محل عنصر تاني في المركب الآخر، فده إحلال مزدوج."),
        q("7", "في التفاعل A + BC ← AC + B فإن العنصر A", "في التفاعل A + BC ← AC + B فإن العنصر A", ["يحل محل B في المركب", "يتحد مع B فقط", "يتحلل إلى عناصر", "لا يتفاعل مع المركب"], ["يحل محل B في المركب", "يتحد مع B فقط", "يتحلل إلى عناصر", "لا يتفاعل مع المركب"], 0, "العنصر الحر بيحل محل عنصر أقل نشاطًا في المركب، وده الإحلال البسيط.", "العنصر الحر بيحل محل عنصر أقل نشاطًا في المركب، وده الإحلال البسيط."),
        q("8", "تصاعد فقاعات غاز عند إضافة حمض إلى كربونات الصوديوم دليل على", "تصاعد فقاعات غاز عند إضافة حمض إلى كربونات الصوديوم دليل على", ["تغير اللون فقط", "تكوّن راسب", "حدوث تفاعل كيميائي وتصاعد غاز", "عدم حدوث تفاعل"], ["تغير اللون فقط", "تكوّن راسب", "حدوث تفاعل كيميائي وتصاعد غاز", "عدم حدوث تفاعل"], 2, "تصاعد الغاز من شواهد حدوث التفاعل الكيميائي.", "تصاعد الغاز من شواهد حدوث التفاعل الكيميائي.")
      ]
    },
    {
      id: "q-eng-tenses", grade: 10, subjectId: "english", mins: 6, sample: false,
      ar: "الماضي البسيط والماضي المستمر",
      en: "The past simple and the past continuous",
      questions: [
        q("1", "We ___ the museum last Friday.", "We ___ the museum last Friday.", ["visit", "visited", "have visited", "are visiting"], ["visit", "visited", "have visited", "are visiting"], 1, "الماضي البسيط مع ظرف زمني منتهي زي last Friday.", "الماضي البسيط مع ظرف زمني منتهي زي last Friday."),
        q("2", "She ___ TV when the phone rang.", "She ___ TV when the phone rang.", ["watched", "was watching", "watches", "is watching"], ["watched", "was watching", "watches", "is watching"], 1, "الماضي المستمر للحدث الطويل اللي قاطعه حدث أقصر في الماضي.", "الماضي المستمر للحدث الطويل اللي قاطعه حدث أقصر في الماضي."),
        q("3", "They ___ go to school yesterday because it was a holiday.", "They ___ go to school yesterday because it was a holiday.", ["don't", "weren't", "didn't", "haven't"], ["don't", "weren't", "didn't", "haven't"], 2, "نفي الماضي البسيط بـ didn't والفعل في المصدر.", "نفي الماضي البسيط بـ didn't والفعل في المصدر."),
        q("4", "While we ___ in the garden, it started to rain.", "While we ___ in the garden, it started to rain.", ["sat", "sit", "have sat", "were sitting"], ["sat", "sit", "have sat", "were sitting"], 3, "بعد while بنستخدم الماضي المستمر.", "بعد while بنستخدم الماضي المستمر."),
        q("5", "He ___ his homework, then he went out.", "He ___ his homework, then he went out.", ["finished", "was finishing", "finishes", "has finished"], ["finished", "was finishing", "finishes", "has finished"], 0, "حدثان متتاليان في الماضي، فالاثنان ماضي بسيط.", "حدثان متتاليان في الماضي، فالاثنان ماضي بسيط."),
        q("6", "___ you see the Pyramids when you were in Giza?", "___ you see the Pyramids when you were in Giza?", ["Do", "Did", "Were", "Have"], ["Do", "Did", "Were", "Have"], 1, "السؤال في الماضي البسيط يبدأ بـ Did والفعل في المصدر.", "السؤال في الماضي البسيط يبدأ بـ Did والفعل في المصدر."),
        q("7", "The ancient Egyptians ___ the pyramids thousands of years ago.", "The ancient Egyptians ___ the pyramids thousands of years ago.", ["build", "have built", "built", "were building"], ["build", "have built", "built", "were building"], 2, "ago بتدل على زمن ماضٍ منتهٍ، فالمطلوب الماضي البسيط built.", "ago بتدل على زمن ماضٍ منتهٍ، فالمطلوب الماضي البسيط built."),
        q("8", "Choose the correct sentence.", "Choose the correct sentence.", ["I was knowing the answer.", "I knew the answer.", "I was know the answer.", "I did knew the answer."], ["I was knowing the answer.", "I knew the answer.", "I was know the answer.", "I did knew the answer."], 1, "know فعل حالة مش بيتستخدم في الماضي المستمر، والصح الماضي البسيط.", "know فعل حالة مش بيتستخدم في الماضي المستمر، والصح الماضي البسيط.")
      ]
    },
    {
      id: "q-phys-newton", grade: 12, subjectId: "physics", mins: 7, sample: false,
      ar: "التيار الكهربي وقانون أوم",
      en: "Electric current and Ohm's law",
      questions: [
        q("1", "شدة التيار الكهربي تساوي", "شدة التيار الكهربي تساوي", ["فرق الجهد بين طرفي الموصل", "كمية الشحنة المارة في وحدة الزمن", "حاصل ضرب المقاومة في الزمن", "الشحنة مضروبة في الزمن"], ["فرق الجهد بين طرفي الموصل", "كمية الشحنة المارة في وحدة الزمن", "حاصل ضرب المقاومة في الزمن", "الشحنة مضروبة في الزمن"], 1, "شدة التيار = الشحنة على الزمن، يعني الشحنة المارة في الثانية.", "شدة التيار = الشحنة على الزمن، يعني الشحنة المارة في الثانية."),
        q("2", "وحدة قياس شدة التيار الكهربي هي", "وحدة قياس شدة التيار الكهربي هي", ["الفولت", "الكولوم", "الأمبير", "الأوم"], ["الفولت", "الكولوم", "الأمبير", "الأوم"], 2, "الأمبير = كولوم لكل ثانية.", "الأمبير = كولوم لكل ثانية."),
        q("3", "قانون أوم يُكتب", "قانون أوم يُكتب", ["V = I / R", "V = I R", "I = V R", "R = V I"], ["V = I / R", "V = I R", "I = V R", "R = V I"], 1, "فرق الجهد = شدة التيار مضروبة في المقاومة.", "فرق الجهد = شدة التيار مضروبة في المقاومة."),
        q("4", "موصل فرق الجهد بين طرفيه 12 فولت ويمر به تيار شدته 3 أمبير، مقاومته تساوي", "موصل فرق الجهد بين طرفيه 12 فولت ويمر به تيار شدته 3 أمبير، مقاومته تساوي", ["36 أوم", "15 أوم", "4 أوم", "0.25 أوم"], ["36 أوم", "15 أوم", "4 أوم", "0.25 أوم"], 2, "من قانون أوم: المقاومة = 12 ÷ 3 = 4 أوم.", "من قانون أوم: المقاومة = 12 ÷ 3 = 4 أوم."),
        q("5", "الأميتر يُوصل في الدائرة", "الأميتر يُوصل في الدائرة", ["على التوازي مع الموصل", "على التوالي مع الموصل", "بدلًا من المصدر", "مع الفولتميتر على التوالي"], ["على التوازي مع الموصل", "على التوالي مع الموصل", "بدلًا من المصدر", "مع الفولتميتر على التوالي"], 1, "الأميتر بيقيس شدة التيار المار في الموصل، فلازم يكون على التوالي معاه.", "الأميتر بيقيس شدة التيار المار في الموصل، فلازم يكون على التوالي معاه."),
        q("6", "الفولتميتر يقيس", "الفولتميتر يقيس", ["شدة التيار", "المقاومة مباشرة", "الشحنة", "فرق الجهد بين طرفي الموصل"], ["شدة التيار", "المقاومة مباشرة", "الشحنة", "فرق الجهد بين طرفي الموصل"], 3, "الفولتميتر بيقيس فرق الجهد وبيتوصّل على التوازي.", "الفولتميتر بيقيس فرق الجهد وبيتوصّل على التوازي."),
        q("7", "عند ثبات المقاومة، إذا تضاعف فرق الجهد بين طرفي موصل فإن شدة التيار", "عند ثبات المقاومة، إذا تضاعف فرق الجهد بين طرفي موصل فإن شدة التيار", ["تقل إلى النصف", "تتضاعف", "لا تتغير", "تصبح صفرًا"], ["تقل إلى النصف", "تتضاعف", "لا تتغير", "تصبح صفرًا"], 1, "من قانون أوم التيار يتناسب طرديًا مع فرق الجهد عند ثبات المقاومة.", "من قانون أوم التيار يتناسب طرديًا مع فرق الجهد عند ثبات المقاومة."),
        q("8", "المقاومة الكهربية تقاس بوحدة", "المقاومة الكهربية تقاس بوحدة", ["الأوم", "الفولت", "الأمبير", "الواط"], ["الأوم", "الفولت", "الأمبير", "الواط"], 0, "الأوم هو وحدة المقاومة الكهربية.", "الأوم هو وحدة المقاومة الكهربية.")
      ]
    },
    {
      id: "q-ict-basics", grade: 7, subjectId: "ict", mins: 5, sample: false,
      ar: "التكنولوجيا الخضراء",
      en: "Green technology",
      questions: [
        q("1", "التكنولوجيا الخضراء تعني", "التكنولوجيا الخضراء تعني", ["استخدام أجهزة حديثة فقط", "استخدام التكنولوجيا في الحفاظ على البيئة وترشيد استهلاك الموارد", "التخلص من الأجهزة القديمة", "زيادة استهلاك الكهرباء"], ["استخدام أجهزة حديثة فقط", "استخدام التكنولوجيا في الحفاظ على البيئة وترشيد استهلاك الموارد", "التخلص من الأجهزة القديمة", "زيادة استهلاك الكهرباء"], 1, "التكنولوجيا الخضراء بتستخدم الأدوات التكنولوجية لحماية البيئة وترشيد الموارد.", "التكنولوجيا الخضراء بتستخدم الأدوات التكنولوجية لحماية البيئة وترشيد الموارد."),
        q("2", "من الأسماء الأخرى للتكنولوجيا الخضراء", "من الأسماء الأخرى للتكنولوجيا الخضراء", ["التكنولوجيا النظيفة", "التكنولوجيا السحابية", "التكنولوجيا الرقمية", "التكنولوجيا المتنقلة"], ["التكنولوجيا النظيفة", "التكنولوجيا السحابية", "التكنولوجيا الرقمية", "التكنولوجيا المتنقلة"], 0, "التكنولوجيا الخضراء بتتسمى كمان التكنولوجيا المستدامة أو النظيفة.", "التكنولوجيا الخضراء بتتسمى كمان التكنولوجيا المستدامة أو النظيفة."),
        q("3", "من أمثلة التكنولوجيا الخضراء", "من أمثلة التكنولوجيا الخضراء", ["السيارات التي تعمل بالبنزين", "المصابيح العادية", "السيارات الكهربائية", "الأجهزة التي تعمل بالفحم"], ["السيارات التي تعمل بالبنزين", "المصابيح العادية", "السيارات الكهربائية", "الأجهزة التي تعمل بالفحم"], 2, "السيارات الكهربائية مثال واضح على أدوات تكنولوجية بتحافظ على البيئة.", "السيارات الكهربائية مثال واضح على أدوات تكنولوجية بتحافظ على البيئة."),
        q("4", "السيارات الكهربائية تعمل بالطاقة", "السيارات الكهربائية تعمل بالطاقة", ["الناتجة من احتراق البنزين", "المخزنة في بطاريات تُشحن من مصدر كهربي خارجي", "الشمسية فقط", "النووية"], ["الناتجة من احتراق البنزين", "المخزنة في بطاريات تُشحن من مصدر كهربي خارجي", "الشمسية فقط", "النووية"], 1, "العربية الكهربائية مزودة ببطارية بتتشحن من مصدر كهربي خارجي.", "العربية الكهربائية مزودة ببطارية بتتشحن من مصدر كهربي خارجي."),
        q("5", "الهدف من التوسع في السيارات الكهربائية في مصر", "الهدف من التوسع في السيارات الكهربائية في مصر", ["زيادة استهلاك الوقود", "رفع أسعار السيارات", "تقليل الانبعاثات الضارة من عوادم السيارات", "تقليل عدد السيارات"], ["زيادة استهلاك الوقود", "رفع أسعار السيارات", "تقليل الانبعاثات الضارة من عوادم السيارات", "تقليل عدد السيارات"], 2, "استخدامها بديل للوقود بيقلل الانبعاثات الضارة.", "استخدامها بديل للوقود بيقلل الانبعاثات الضارة."),
        q("6", "أي مما يلي يساعد على ترشيد استهلاك الموارد", "أي مما يلي يساعد على ترشيد استهلاك الموارد", ["ترك الأنوار مضاءة", "إطفاء الأجهزة غير المستخدمة", "زيادة استخدام المياه", "حرق المخلفات"], ["ترك الأنوار مضاءة", "إطفاء الأجهزة غير المستخدمة", "زيادة استخدام المياه", "حرق المخلفات"], 1, "إطفاء الأجهزة غير المستخدمة بيوفر الطاقة ويقلل الهدر.", "إطفاء الأجهزة غير المستخدمة بيوفر الطاقة ويقلل الهدر."),
        q("7", "التكنولوجيا الخضراء تهدف إلى", "التكنولوجيا الخضراء تهدف إلى", ["زيادة التلوث", "إلغاء استخدام الكهرباء", "تقليل الإنتاج الزراعي", "حماية البيئة للأجيال القادمة"], ["زيادة التلوث", "إلغاء استخدام الكهرباء", "تقليل الإنتاج الزراعي", "حماية البيئة للأجيال القادمة"], 3, "الهدف هو الحفاظ على البيئة واستدامة الموارد للأجيال القادمة.", "الهدف هو الحفاظ على البيئة واستدامة الموارد للأجيال القادمة."),
        q("8", "أي مما يلي يقلل ضرره استخدام التكنولوجيا الخضراء", "أي مما يلي يقلل ضرره استخدام التكنولوجيا الخضراء", ["تلوث الهواء", "عدد التطبيقات", "حجم الشاشات", "سرعة الإنترنت"], ["تلوث الهواء", "عدد التطبيقات", "حجم الشاشات", "سرعة الإنترنت"], 0, "التكنولوجيا الخضراء بتقلل تلوث الهواء بترشيد الوقود والانبعاثات.", "التكنولوجيا الخضراء بتقلل تلوث الهواء بترشيد الوقود والانبعاثات.")
      ]
    },
    {
      id: "q-ar-grammar", grade: 7, subjectId: "arabic", mins: 5, sample: false,
      ar: "الجملة الاسمية والفعلية",
      en: "The nominal and verbal sentence",
      questions: [
        q("1", "العلمُ نورٌ جملة", "العلمُ نورٌ جملة", ["اسمية", "فعلية", "شرطية", "استفهامية"], ["اسمية", "فعلية", "شرطية", "استفهامية"], 0, "الجملة بتبدأ باسم، فهي جملة اسمية.", "الجملة بتبدأ باسم، فهي جملة اسمية."),
        q("2", "في جملة كتبَ الطالبُ الدرسَ الفاعل هو", "في جملة كتبَ الطالبُ الدرسَ الفاعل هو", ["كتبَ", "الطالبُ", "الدرسَ", "لا يوجد فاعل"], ["كتبَ", "الطالبُ", "الدرسَ", "لا يوجد فاعل"], 1, "الطالبُ هو اللي قام بالفعل، والفاعل مرفوع.", "الطالبُ هو اللي قام بالفعل، والفاعل مرفوع."),
        q("3", "المبتدأ والخبر", "المبتدأ والخبر", ["كلاهما مرفوع", "المبتدأ مرفوع والخبر منصوب", "كلاهما منصوب", "المبتدأ منصوب والخبر مرفوع"], ["كلاهما مرفوع", "المبتدأ مرفوع والخبر منصوب", "كلاهما منصوب", "المبتدأ منصوب والخبر مرفوع"], 0, "المبتدأ والخبر حكمهما الرفع في الجملة الاسمية.", "المبتدأ والخبر حكمهما الرفع في الجملة الاسمية."),
        q("4", "المفعول به يكون", "المفعول به يكون", ["مرفوعًا", "مجرورًا", "منصوبًا", "مجزومًا"], ["مرفوعًا", "مجرورًا", "منصوبًا", "مجزومًا"], 2, "المفعول به منصوب دائمًا.", "المفعول به منصوب دائمًا."),
        q("5", "الجملة الفعلية تبدأ بـ", "الجملة الفعلية تبدأ بـ", ["اسم", "حرف جر", "ضمير", "فعل"], ["اسم", "حرف جر", "ضمير", "فعل"], 3, "الجملة الفعلية بتبدأ بفعل، والاسمية بتبدأ باسم.", "الجملة الفعلية بتبدأ بفعل، والاسمية بتبدأ باسم."),
        q("6", "في جملة هو مهذبٌ إعراب هو", "في جملة هو مهذبٌ إعراب هو", ["فاعل مرفوع", "ضمير مبني في محل رفع مبتدأ", "مفعول به", "خبر مقدم"], ["فاعل مرفوع", "ضمير مبني في محل رفع مبتدأ", "مفعول به", "خبر مقدم"], 1, "ضمائر الرفع المنفصلة بتبقى في محل رفع مبتدأ، واللي بعدها خبر.", "ضمائر الرفع المنفصلة بتبقى في محل رفع مبتدأ، واللي بعدها خبر."),
        q("7", "فازَ الفريقُ بالكأسِ نوع الجملة", "فازَ الفريقُ بالكأسِ نوع الجملة", ["اسمية", "فعلية", "ظرفية", "استفهامية"], ["اسمية", "فعلية", "ظرفية", "استفهامية"], 1, "الجملة بدأت بفعل فازَ، فهي فعلية.", "الجملة بدأت بفعل فازَ، فهي فعلية."),
        q("8", "في جملة الطالباتُ مجتهداتٌ الخبر هو", "في جملة الطالباتُ مجتهداتٌ الخبر هو", ["الطالباتُ", "مجتهداتٌ وهو منصوب", "مجتهداتٌ وهو مرفوع", "لا خبر في الجملة"], ["الطالباتُ", "مجتهداتٌ وهو منصوب", "مجتهداتٌ وهو مرفوع", "لا خبر في الجملة"], 2, "مجتهداتٌ هي الخبر وهو مرفوع، والطالباتُ هي المبتدأ.", "مجتهداتٌ هي الخبر وهو مرفوع، والطالباتُ هي المبتدأ.")
      ]
    }
  ];

  /* ---- Future skills paths ---- */
  /* Future skills: one unit per skill; each unit is Adam's own explanation video (real content, not sample). */
  const SKILL_PATHS = [
    { id: "sk-ai", ar: "أساسيات الذكاء الاصطناعي", en: "AI foundations", icon: "brain", level: "beginner", modules: 1,
      descAr: "ما هو الذكاء الاصطناعي، كيف يتعلم، وأين نراه في حياتنا اليومية.", descEn: "What AI is, how it learns, and where you meet it every day.",
      video: { id: "uE8uomCumSo", embed: "https://www.youtube.com/embed/uE8uomCumSo", watch: "https://www.youtube.com/watch?v=uE8uomCumSo",
        titleAr: "أساسيات الذكاء الاصطناعي", titleEn: "AI foundations",
        bodyAr: ["ما هو الذكاء الاصطناعي، كيف يتعلم، وأين نراه في حياتنا اليومية."], bodyEn: ["What AI is, how it learns, and where you meet it every day."] } },
    { id: "sk-py", ar: "البرمجة بلغة بايثون", en: "Programming with Python", icon: "code", level: "beginner", modules: 1,
      descAr: "من أول سطر كود إلى بناء برامج صغيرة تحل مشكلات حقيقية.", descEn: "From your first line of code to small programs that solve real problems.",
      video: { id: "ij6qQQlGKtE", embed: "https://www.youtube.com/embed/ij6qQQlGKtE", watch: "https://www.youtube.com/watch?v=ij6qQQlGKtE",
        titleAr: "البرمجة بلغة بايثون", titleEn: "Programming with Python",
        bodyAr: ["من أول سطر كود إلى بناء برامج صغيرة تحل مشكلات حقيقية."], bodyEn: ["From your first line of code to small programs that solve real problems."] } },
    { id: "sk-web", ar: "تطوير الويب", en: "Web development", icon: "globe", level: "intermediate", modules: 1,
      descAr: "HTML وCSS وJavaScript لبناء صفحات تعمل فعليًا في المتصفح.", descEn: "HTML, CSS and JavaScript to build pages that really run in a browser.",
      video: { id: "Pwatx1n1Ws0", embed: "https://www.youtube.com/embed/Pwatx1n1Ws0", watch: "https://www.youtube.com/watch?v=Pwatx1n1Ws0",
        titleAr: "تطوير الويب", titleEn: "Web development",
        bodyAr: ["HTML وCSS وJavaScript لبناء صفحات تعمل فعليًا في المتصفح."], bodyEn: ["HTML, CSS and JavaScript to build pages that really run in a browser."] } },
    { id: "sk-design", ar: "التصميم الجرافيكي", en: "Graphic design", icon: "palette", level: "beginner", modules: 1,
      descAr: "الألوان والخطوط والتكوين، وكيف تبني هوية بصرية واضحة.", descEn: "Colour, type and composition, and how to build a clear visual identity.",
      video: { id: "EagQcM3t7-8", embed: "https://www.youtube.com/embed/EagQcM3t7-8", watch: "https://www.youtube.com/watch?v=EagQcM3t7-8",
        titleAr: "التصميم الجرافيكي", titleEn: "Graphic design",
        bodyAr: ["الألوان والخطوط والتكوين، وكيف تبني هوية بصرية واضحة."], bodyEn: ["Colour, type and composition, and how to build a clear visual identity."] } },
    { id: "sk-critical", ar: "التفكير النقدي", en: "Critical thinking", icon: "brain", level: "intermediate", modules: 1,
      descAr: "كيف تقرأ حجة، تكتشف المغالطة، وتصل إلى قرار مبني على دليل.", descEn: "How to read an argument, spot a fallacy and reach an evidence-based decision.",
      video: { id: "Sjon7gPozVM", embed: "https://www.youtube.com/embed/Sjon7gPozVM", watch: "https://www.youtube.com/watch?v=Sjon7gPozVM",
        titleAr: "التفكير النقدي", titleEn: "Critical thinking",
        bodyAr: ["كيف تقرأ حجة، تكتشف المغالطة، وتصل إلى قرار مبني على دليل."], bodyEn: ["How to read an argument, spot a fallacy and reach an evidence-based decision."] } },
    { id: "sk-content", ar: "صناعة المحتوى", en: "Content creation", icon: "video", level: "intermediate", modules: 1,
      descAr: "الكتابة للجمهور، السرد، والنشر بمسؤولية.", descEn: "Writing for an audience, storytelling and publishing responsibly.",
      video: { id: "Hl7sozxmC3M", embed: "https://www.youtube.com/embed/Hl7sozxmC3M", watch: "https://www.youtube.com/watch?v=Hl7sozxmC3M",
        titleAr: "صناعة المحتوى", titleEn: "Content creation",
        bodyAr: ["الكتابة للجمهور، السرد، والنشر بمسؤولية."], bodyEn: ["Writing for an audience, storytelling and publishing responsibly."] } }
  ];


  /* ---- Academy courses (sample structure, clearly labelled) ---- */
  const COURSES = [
    {
      id: "co-algebra", grade: 10, subjectId: "math", sample: false, level: "beginner", hours: 3,
      ar: "أساسيات الجبر", en: "Algebra foundations",
      descAr: "مسار في جبر الصف الأول الثانوي: من فكرة المعادلة إلى حل معادلة الدرجة الثانية وتكوينها، بدروس نصية وفيديو.",
      descEn: "A first-year secondary algebra path: from the idea of an equation to solving and forming quadratic equations, with text and video lessons.",
      modules: [
        {
          ar: "الوحدة الأولى: حل معادلة الدرجة الثانية", en: "Module 1: Solving a quadratic equation",
          lessons: [
            {
              id: "co-algebra-1-1", type: "text", mins: 10,
              ar: "ما هي المعادلة؟", en: "What is an equation?",
              bodyAr: [
                       "المعادلة جملة رياضية تحتوي علامة يساوي، وتقول إن الطرفين متساويان في القيمة.",
                       "حل المعادلة يعني إيجاد قيمة المتغير التي تجعل العبارة صحيحة. في x + 3 = 7، القيمة x = 4 تجعل العبارة صحيحة.",
                       "بعد هذا الدرس يستطيع الطالب التمييز بين عبارة رياضية ومعادلة، والتحقق من صحة حل بالتعويض."
                     ],
              bodyEn: [
                       "An equation is a mathematical sentence with an equals sign; it states that both sides have the same value.",
                       "Solving an equation means finding the value of the variable that makes the sentence true. In x + 3 = 7, x = 4 makes it true.",
                       "After this lesson the student should be able to tell an expression from an equation and check a solution by substitution."
                     ]
            },
            {
              id: "co-algebra-1-2", type: "video", mins: 38, videoUrl: "https://www.youtube.com/watch?v=pnCcFp8fG1w",
              ar: "فيديو: حل معادلة الدرجة الثانية", en: "Video: isolating the variable",
              bodyAr: [
                       "هذا الفيديو هو الدرس الأول في جبر الصف الأول الثانوي، ويشرح حل معادلة من الدرجة الثانية في متغير واحد.",
                       "يبدأ بتحديد شكل المعادلة ثم ينتقل إلى خطوات الحل بالأمثلة.",
                       "بعد الفيديو يستطيع الطالب التعرف على المعادلة التربيعية وبدء حلها بالطريقة التي يعرضها.",
                       "الشرح الكامل في الفيديو أعلى الصفحة."
                     ],
              bodyEn: [
                       "This video is the first algebra lesson of the first-year secondary course and explains solving a quadratic equation in one variable.",
                       "It starts from the form of the equation and moves through the solution steps with worked examples.",
                       "After watching, the student should be able to recognise a quadratic equation and start solving it the way the video shows.",
                       "The full explanation is in the video at the top of the page."
                     ]
            }
          ]
        },
        {
          ar: "الوحدة الثانية: تكوين المعادلة التربيعية", en: "Module 2: Forming the quadratic equation",
          lessons: [
            {
              id: "co-algebra-2-1", type: "text", mins: 12,
              ar: "فك الأقواس والتبسيط", en: "Equations with brackets",
              bodyAr: [
                       "قبل حل معادلة فيها أقواس، فك الأقواس بضرب كل حد خارجها في كل حد داخلها.",
                       "مثال: 2(x + 3) = 14 ← 2x + 6 = 14 ← 2x = 8 ← x = 4.",
                       "بعد هذا الدرس يستطيع الطالب فك الأقواس وجمع الحدود المتشابهة قبل عزل المتغير."
                     ],
              bodyEn: [
                       "Before solving an equation with brackets, expand them by multiplying every term outside by every term inside.",
                       "Example: 2(x + 3) = 14 → 2x + 6 = 14 → 2x = 8 → x = 4.",
                       "After this lesson the student should be able to expand brackets and collect like terms before isolating the variable."
                     ]
            },
            {
              id: "co-algebra-2-2", type: "video", mins: 44, videoUrl: "https://www.youtube.com/watch?v=J9LKmEFjJac",
              ar: "فيديو: تكوين المعادلة التربيعية", en: "Video: solving word problems",
              bodyAr: [
                       "هذا الفيديو هو الدرس الرابع في جبر الصف الأول الثانوي، ويشرح تكوين المعادلة التربيعية من جذريها.",
                       "بعد الفيديو يستطيع الطالب تكوين معادلة من الدرجة الثانية إذا عرف جذريها كما في الأمثلة.",
                       "الشرح الكامل في الفيديو أعلى الصفحة."
                     ],
              bodyEn: [
                       "This video is the fourth algebra lesson of the first-year secondary course and explains forming a quadratic equation from its two roots.",
                       "After watching, the student should be able to build a quadratic equation from its roots as the worked examples show.",
                       "The full explanation is in the video at the top of the page."
                     ]
            }
          ]
        }
      ]
    },
    {
      id: "co-science", grade: 9, subjectId: "science", sample: false, level: "beginner", hours: 2,
      ar: "مدخل إلى علم الأحياء", en: "Introduction to biology",
      descAr: "الخلية، البناء الضوئي، وأساسيات الطاقة في الكائنات الحية.",
      descEn: "The cell, photosynthesis, and the basics of energy in living things.",
      modules: [
        {
          ar: "الوحدة الأولى: الخلية", en: "Module 1: The cell",
          lessons: [
            {
              id: "co-science-1-1", type: "text", mins: 9,
              ar: "الخلية وحدها", en: "The cell alone",
              bodyAr: [
                       "الخلية وحدة البناء والوظيفة في الكائن الحي. الخلية النباتية تختلف عن الحيوانية في الجدار الخلوي والبلاستيدات.",
                       "النواة تحمل المادة الوراثية، والميتوكوندريا تنتج الطاقة.",
                       "بعد هذا الدرس يستطيع الطالب ذكر الأجزاء الأساسية للخلية ووظيفة كل جزء، والفرق بين الخلية النباتية والحيوانية."
                     ],
              bodyEn: [
                       "The cell is the unit of structure and function in a living thing. Plant cells differ from animal cells in the cell wall and chloroplasts.",
                       "The nucleus carries the genetic material, and mitochondria release energy.",
                       "After this lesson the student should be able to name the main parts of the cell, what each does, and how plant and animal cells differ."
                     ]
            },
            {
              id: "co-science-1-2", type: "video", mins: 43, videoUrl: "https://www.youtube.com/watch?v=88Bjb0ZJT8g",
              ar: "فيديو: رحلة داخل الخلية", en: "Video: a tour inside the cell",
              bodyAr: [
                       "هذا الفيديو هو الدرس الأول من الوحدة الثالثة في منهج العلوم للصف الأول الإعدادي، ويعرض الخلايا والحياة.",
                       "بعد الفيديو يستطيع الطالب وصف الخلية ومكانها في بناء الكائن الحي كما يعرضه الشرح.",
                       "الشرح الكامل في الفيديو أعلى الصفحة."
                     ],
              bodyEn: [
                       "This video is the first lesson of unit three in the first-year preparatory science curriculum and presents cells and life.",
                       "After watching, the student should be able to describe the cell and its place in the structure of a living thing as the video shows.",
                       "The full explanation is in the video at the top of the page."
                     ]
            }
          ]
        },
        {
          ar: "الوحدة الثانية: البناء الضوئي", en: "Module 2: Photosynthesis",
          lessons: [
            {
              id: "co-science-2-1", type: "text", mins: 10,
              ar: "كيف تصنع النبتة غذاءها؟", en: "How a plant makes its food",
              bodyAr: [
                       "النبات يستخدم الماء وثاني أكسيد الكربون وضوء الشمس لصنع الجلوكوز، ويطلق الأكسجين.",
                       "الكلوروفيل هو الصباغ الذي يلتقط الضوء داخل البلاستيدات الخضراء.",
                       "بعد هذا الدرس يستطيع الطالب ترتيب خطوات البناء الضوئي وذكر ما يحتاجه النبات وما ينتجه."
                     ],
              bodyEn: [
                       "Plants use water, carbon dioxide and sunlight to make glucose, and release oxygen.",
                       "Chlorophyll is the pigment inside chloroplasts that captures light.",
                       "After this lesson the student should be able to order the steps of photosynthesis and say what the plant takes in and gives out."
                     ]
            }
          ]
        }
      ]
    },
    {
      id: "co-english", grade: 10, subjectId: "english", sample: false, level: "intermediate", hours: 2,
      ar: "الأزمنة في الإنجليزية", en: "English tenses",
      descAr: "المضارع البسيط والمستمر والماضي، مع تدريب على الاختيار الصحيح.",
      descEn: "Present simple, present continuous and past simple, with practice choosing the right one.",
      modules: [
        {
          ar: "Module 1: Present", en: "Module 1: Present",
          lessons: [
            {
              id: "co-english-1-1", type: "text", mins: 8,
              ar: "المضارع البسيط", en: "Present simple",
              bodyAr: [
                       "نستخدم المضارع البسيط للعادات والحقائق: He studies every day.",
                       "مع he/she/it نضيف s للفعل.",
                       "بعد هذا الدرس يستطيع الطالب تكوين جمل صحيحة في المضارع البسيط مع الضمائر المختلفة."
                     ],
              bodyEn: [
                       "We use the present simple for habits and facts: He studies every day.",
                       "With he/she/it we add s to the verb.",
                       "After this lesson the student should be able to form correct present simple sentences with different pronouns."
                     ]
            },
            {
              id: "co-english-1-2", type: "video", mins: 15, videoUrl: "https://www.youtube.com/watch?v=WlZa-z3iEcc",
              ar: "فيديو: البسيط أم المستمر؟", en: "Video: simple or continuous?",
              bodyAr: [
                       "هذا الفيديو يشرح الفرق بين المضارع البسيط والمضارع المستمر بالعربية وبأمثلة.",
                       "بعد الفيديو يستطيع الطالب اختيار الزمن المناسب للموقف كما في الأمثلة.",
                       "الشرح الكامل في الفيديو أعلى الصفحة."
                     ],
              bodyEn: [
                       "This video explains the difference between the present simple and the present continuous, with examples.",
                       "After watching, the student should be able to pick the right tense for a situation as the examples show.",
                       "The full explanation is in the video at the top of the page."
                     ]
            }
          ]
        }
      ]
    }
  ];

  const DAYS_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const DAYS_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  window.NEXORA_DATA = { STAGES, GRADES, SUBJECTS, TERMS, LESSONS, QUIZZES, SKILL_PATHS, COURSES, DAYS_AR, DAYS_EN };
})();
