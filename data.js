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
      id: "l-math-s2-linear", grade: 10, subjectId: "math", term: 1, unit: 1, mins: 46, videoUrl: "https://www.youtube.com/watch?v=SFrZ-xuTZdM", sample: true,
      ar: "حل المعادلة من الدرجة الثانية في متغير واحد",
      en: "Solving a quadratic equation in one variable",
      bodyAr: [
        "المعادلة الخطية في متغير واحد هي معادلة على الصورة ax + b = c، حيث a لا يساوي صفرًا.",
        "الهدف من الحل هو عزل المتغير x في طرف واحد. نستخدم عمليات متكافئة: نجمع أو نطرح نفس العدد من الطرفين، ثم نقسم على معامل x.",
        "خطوات الحل: 1) بسّط كل طرف. 2) اجمع حدود x في طرف والأعداد في الطرف الآخر. 3) اقسم على معامل x. 4) تحقق بالتعويض في المعادلة الأصلية."
      ],
      bulletsAr: [
        "المعادلة المتكافئة تحافظ على نفس مجموعة الحل.",
        "القسمة على صفر غير معرّفة، لذلك نتحقق أن معامل x ≠ 0.",
        "التحقق بالتعويض خطوة أساسية لا تُهمل."
      ],
      bodyEn: [
        "A linear equation in one variable has the form ax + b = c, where a is not zero.",
        "The goal is to isolate x on one side using equivalent operations: add or subtract the same number on both sides, then divide by the coefficient of x.",
        "Steps: 1) simplify each side; 2) gather x-terms on one side and numbers on the other; 3) divide by the coefficient of x; 4) check by substituting back."
      ],
      bulletsEn: [
        "Equivalent equations keep the same solution set.",
        "Division by zero is undefined, so the coefficient of x must not be zero.",
        "Substituting back to check is a required step."
      ]
    },
    {
      id: "l-sci-p3-photo", grade: 8, subjectId: "science", term: 1, unit: 2, mins: 32, videoUrl: "https://www.youtube.com/watch?v=XrJKSIj7CYw", sample: true,
      ar: "البناء الضوئي في النبات",
      en: "Photosynthesis in plants",
      bodyAr: [
        "البناء الضوئي عملية تصنع فيها النباتات الغذاء من ثاني أكسيد الكربون والماء باستخدام ضوء الشمس.",
        "يحدث داخل البلاستيدات الخضراء التي تحتوي على الكلوروفيل، وهو الصباغ الذي يمتص الضوء.",
        "النواتج: الجلوكوز (غذاء النبات) والأكسجين الذي يُطلق في الهواء."
      ],
      bulletsAr: [
        "المعادلة العامة: ماء + ثاني أكسيد كربون + ضوء ← جلوكوز + أكسجين.",
        "الكلوروفيل يمتص الضوء الأخضر أقل من غيره، لذلك تبدو النباتات خضراء.",
        "البناء الضوئي يحوّل الطاقة الضوئية إلى طاقة كيميائية."
      ],
      bodyEn: [
        "Photosynthesis is how plants make food from carbon dioxide and water using sunlight.",
        "It happens inside chloroplasts, which contain chlorophyll, the pigment that absorbs light.",
        "Products: glucose (plant food) and oxygen, released into the air."
      ],
      bulletsEn: [
        "Overall: water + carbon dioxide + light → glucose + oxygen.",
        "Chlorophyll absorbs green light least, which is why leaves look green.",
        "Photosynthesis converts light energy into chemical energy."
      ]
    },
    {
      id: "l-ar-p1-grammar", grade: 7, subjectId: "arabic", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=RiUQ7-s-tm8", sample: true,
      ar: "الجملة الاسمية والفعلية",
      en: "Nominal and verbal sentences",
      bodyAr: [
        "الجملة في العربية نوعان: جملة اسمية تبدأ باسم، وجملة فعلية تبدأ بفعل.",
        "الجملة الاسمية تتكون من مبتدأ وخبر، مثل: العلمُ نورٌ.",
        "الجملة الفعلية تتكون من فعل وفاعل ومفعول به أحيانًا، مثل: كتبَ الطالبُ الدرسَ."
      ],
      bulletsAr: [
        "المبتدأ مرفوع والخبر مرفوع.",
        "الفاعل مرفوع دائمًا.",
        "المفعول به منصوب."
      ],
      bodyEn: [
        "Arabic sentences are either nominal (starting with a noun) or verbal (starting with a verb).",
        "A nominal sentence is subject (mubtada) + predicate (khabar), e.g. العلمُ نورٌ.",
        "A verbal sentence is verb + doer + optional object, e.g. كتبَ الطالبُ الدرسَ."
      ],
      bulletsEn: [
        "Mubtada and khabar are both in the nominative case.",
        "The doer (fa'il) is always nominative.",
        "The object (maf'ul bihi) is accusative."
      ]
    },
    {
      id: "l-eng-s2-tenses", grade: 10, subjectId: "english", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=7IpIX0lx3tM", sample: true,
      ar: "الأزمنة: المضارع البسيط والمضارع المستمر",
      en: "Present simple vs present continuous",
      bodyAr: [
        "المضارع البسيط يُستخدم للعادات والحقائق: He studies every day.",
        "المضارع المستمر يُستخدم لأمر يحدث الآن أو ترتيب مؤكد: He is studying now.",
        "كلمات مثل every day, usually ترشدك للمضارع البسيط، و now, at the moment للمستمر."
      ],
      bulletsAr: ["أضف s للفعل مع he/she/it في المضارع البسيط.", "المضارع المستمر: am/is/are + فعل + ing.", "أفعال الحالة مثل know لا تُستخدم عادة في المستمر."],
      bodyEn: [
        "Present simple is for habits and facts: He studies every day.",
        "Present continuous is for actions happening now or fixed arrangements: He is studying now.",
        "Time markers like every day and usually point to simple; now and at the moment point to continuous."
      ],
      bulletsEn: ["Add s to the verb with he/she/it in present simple.", "Present continuous = am/is/are + verb-ing.", "State verbs like know are rarely used in continuous."]
    },
    {
      id: "l-chem-s3-bond", grade: 7, subjectId: "science", term: 1, unit: 3, mins: 70, videoUrl: "https://www.youtube.com/watch?v=JrO70584yj0", sample: true,
      ar: "الروابط الكيميائية: الأيونية والتساهمية",
      en: "Chemical bonds: ionic and covalent",
      bodyAr: [
        "الرابطة الأيونية تنشأ من انتقال إلكترونات بين فلز ولا فلز، فيتكوّن أيون موجب وأيون سالب يتجاذبان.",
        "الرابطة التساهمية تنشأ من مشاركة زوج إلكترونات بين ذرتين لافلزيتين.",
        "المركبات الأيونية تذوب في الماء وتوصل الكهرباء، بينما معظم التساهمية لا تفعل ذلك."
      ],
      bulletsAr: ["الفلزات تفقد إلكترونات (كاتيون).", "اللافلزات تكسب إلكترونات (أنيون).", "الرابطة التساهمية قد تكون قطبية أو غير قطبية."],
      bodyEn: [
        "Ionic bonds form when electrons transfer between a metal and a non-metal, creating oppositely charged ions that attract.",
        "Covalent bonds form when two non-metal atoms share an electron pair.",
        "Ionic compounds dissolve in water and conduct electricity; most covalent ones do not."
      ],
      bulletsEn: ["Metals lose electrons (cations).", "Non-metals gain electrons (anions).", "Covalent bonds can be polar or non-polar."]
    },
    {
      id: "l-soc-p2-geo", grade: 8, subjectId: "social", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=FhYBN3E9DmI", sample: true,
      ar: "موقع ومظاهر سطح قارتي آسيا وأوروبا",
      en: "Location and landforms of Asia and Europe",
      bodyAr: [
        "تقع مصر في الركن الشمالي الشرقي من قارة أفريقيا، ويحدها البحر المتوسط شمالًا والبحر الأحمر شرقًا.",
        "موقع مصر جعلها جسرًا بين أفريقيا وآسيا وأوروبا، وهو ما أثر في التجارة والثقافة عبر التاريخ.",
        "قناة السويس مثال حديث على أهمية الموقع في التجارة العالمية."
      ],
      bulletsAr: ["الموقع الفلكي بين خطي عرض 22 و31 شمالًا.", "المناخ معتدل شتاءً حار جاف صيفًا.", "الموقع جعل مصر مركزًا للتجارة العالمية."],
      bodyEn: [
        "Egypt sits in the north-east corner of Africa, bordered by the Mediterranean to the north and the Red Sea to the east.",
        "Its position made it a bridge between Africa, Asia and Europe, shaping trade and culture through history.",
        "The Suez Canal is a modern example of how much that position matters to global trade."
      ],
      bulletsEn: ["Astronomically between 22° and 31° north.", "Mild winters, hot dry summers.", "The position made Egypt a hub of world trade."]
    },
    {
      id: "l-ict-p1-computer", grade: 7, subjectId: "ict", term: 1, unit: 1, mins: 41, videoUrl: "https://www.youtube.com/watch?v=EmVOTuGMBp0", sample: true,
      ar: "التكنولوجيا الخضراء",
      en: "Green technology",
      bodyAr: [
        "يتكون الحاسب من مكونات مادية (Hardware) وبرمجية (Software).",
        "وحدة المعالجة المركزية CPU هي عقل الحاسب، والذاكرة العشوائية RAM ذاكرة مؤقتة تفقد محتواها عند إغلاق الجهاز.",
        "التخزين الدائم مثل القرص الصلب يحتفظ بالبيانات بعد الإغلاق."
      ],
      bulletsAr: ["RAM ذاكرة مؤقتة.", "CPU تنفذ التعليمات.", "نظام التشغيل برنامج يدير العتاد والبرامج."],
      bodyEn: [
        "A computer has hardware and software.",
        "The CPU is the brain; RAM is temporary memory that loses its contents when the device shuts down.",
        "Permanent storage such as a hard disk keeps data after shutdown."
      ],
      bulletsEn: ["RAM is volatile.", "The CPU executes instructions.", "The operating system manages hardware and programs."]
    },
    {
      id: "l-phys-s3-newton", grade: 10, subjectId: "physics", term: 1, unit: 2, mins: 49, videoUrl: "https://www.youtube.com/watch?v=kx8H2LUpykw", sample: true,
      ar: "قوانين نيوتن للحركة",
      en: "Newton's laws of motion",
      bodyAr: [
        "القانون الأول: الجسم الساكن يبقى ساكنًا، والمتحرك بسرعة ثابتة يبقى كذلك، ما لم تؤثر عليه قوة محصلة.",
        "القانون الثاني: القوة المحصلة تساوي الكتلة مضروبة في العجلة (F = ma).",
        "القانون الثالث: لكل فعل رد فعل مساوٍ له في المقدار ومضاد له في الاتجاه."
      ],
      bulletsAr: ["القوة كمية متجهة.", "الوحدة نيوتن.", "الكتلة ثابتة، والوزن يتغير بتغير الجاذبية."],
      bodyEn: [
        "First law: an object at rest stays at rest and one in motion keeps moving at constant velocity unless a net force acts.",
        "Second law: net force equals mass times acceleration (F = ma).",
        "Third law: every action has an equal and opposite reaction."
      ],
      bulletsEn: ["Force is a vector.", "The unit is the newton.", "Mass is constant; weight changes with gravity."]
    },
    {
      id: "l-bio-p3-cell", grade: 7, subjectId: "science", term: 1, unit: 1, mins: 43, videoUrl: "https://www.youtube.com/watch?v=88Bjb0ZJT8g", sample: true,
      ar: "الخلية: وحدة بناء الكائن الحي",
      en: "The cell: unit of life",
      bodyAr: [
        "الخلية هي أصغر وحدة تركيبية ووظيفية في الكائن الحي.",
        "الخلية النباتية تحتوي على جدار خلوي وبلاستيدات خضراء، أما الخلية الحيوانية فلا تحتوي عليهما.",
        "النواة تحتوي على المادة الوراثية DNA وتنظم نشاط الخلية."
      ],
      bulletsAr: ["الميتوكوندريا مركز الطاقة.", "الغشاء البلازمي ينظم دخول وخروج المواد.", "الرايبوسومات تبني البروتين."],
      bodyEn: [
        "The cell is the smallest structural and functional unit of a living organism.",
        "Plant cells have a cell wall and chloroplasts; animal cells do not.",
        "The nucleus holds DNA and controls cell activity."
      ],
      bulletsEn: ["Mitochondria are the power house.", "The plasma membrane controls what enters and leaves.", "Ribosomes build proteins."]
    },
    {
      id: "l-math-p2-fractions", grade: 8, subjectId: "math", term: 1, unit: 2, mins: 37, videoUrl: "https://www.youtube.com/watch?v=BFmXcH3ctu8", sample: true,
      ar: "جمع وطرح الكسور",
      en: "Adding and subtracting fractions",
      bodyAr: [
        "لجمع كسرين بمقامين مختلفين، نوحّد المقام أولًا بإيجاد المضاعف المشترك الأصغر.",
        "مثال: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.",
        "بعد الجمع، بسّط الكسر إن أمكن."
      ],
      bulletsAr: ["لا تجمع المقامات.", "وحّد المقامات أولًا.", "بسّط الناتج دائمًا."],
      bodyEn: [
        "To add fractions with different denominators, first find the lowest common multiple and convert.",
        "Example: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.",
        "Simplify the result when possible."
      ],
      bulletsEn: ["Never add the denominators.", "Unify denominators first.", "Always simplify the answer."]
    },
    {
      id: "l-ar-s2-rhetoric", grade: 10, subjectId: "arabic", term: 1, unit: 2, mins: 42, videoUrl: "https://www.youtube.com/watch?v=13EWls3Jf58", sample: true,
      ar: "التشبيه والاستعارة",
      en: "Simile and metaphor",
      bodyAr: [
        "التشبيه عقد مقارنة بين شيئين يشتركان في صفة باستخدام أداة تشبيه: كالأسد في الشجاعة.",
        "الاستعارة تشبيه حُذف أحد طرفيه: رأيت أسدًا يخطب.",
        "البلاغة تعتمد على نقل المعنى من الحسي إلى المجرد."
      ],
      bulletsAr: ["أركان التشبيه: المشبه، المشبه به، أداة التشبيه، وجه الشبه.", "الاستعارة قد تكون تصريحية أو مكنية.", "الاستعارة أقوى تأثيرًا من التشبيه المباشر."],
      bodyEn: [
        "A simile compares two things sharing a quality using a comparison word: brave as a lion.",
        "A metaphor drops one side of the comparison: I saw a lion speaking.",
        "Rhetoric moves meaning from the concrete to the abstract."
      ],
      bulletsEn: ["A simile has four parts.", "Metaphor can be explicit or implied.", "Metaphor usually lands harder than a plain simile."]
    },
    {
      id: "l-phil-s3-logic", grade: 12, subjectId: "philosophy", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=aBTEdSNnIko", sample: true,
      ar: "مبادئ المنطق: القياس",
      en: "Logic basics: the syllogism",
      bodyAr: [
        "القياس استدلال يتكوّن من مقدمتين ونتيجة تلزم عنهما.",
        "مثال: كل إنسان فانٍ، سقراط إنسان، إذن سقراط فانٍ.",
        "صحة القياس تعتمد على صحة المقدمات وصحة الشكل المنطقي معًا."
      ],
      bulletsAr: ["المقدمة الكبرى تحتوي الحد الأكبر.", "المقدمة الصغرى تحتوي الحد الأصغر.", "النتيجة تربط بينهما."],
      bodyEn: [
        "A syllogism is an argument with two premises and a conclusion that follows from them.",
        "Example: all humans are mortal; Socrates is human; therefore Socrates is mortal.",
        "A sound argument needs true premises and a valid form."
      ],
      bulletsEn: ["The major premise holds the major term.", "The minor premise holds the minor term.", "The conclusion links them."]
    }
,
    {
      id: "l-g1-arabic", grade: 1, subjectId: "arabic", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=gb_-8cRO3Qs", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g1-english", grade: 1, subjectId: "english", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=OfMmXNrrp-g", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g1-math", grade: 1, subjectId: "math", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=a6nNM_neRUU", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g1-science", grade: 1, subjectId: "science", term: 1, unit: 1, mins: 10, videoUrl: "https://www.youtube.com/watch?v=FrZk0jkLAcA", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g1-religion", grade: 1, subjectId: "religion", term: 1, unit: 1, mins: 12, videoUrl: "https://www.youtube.com/watch?v=beVKMLIR1N8", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g1-ict", grade: 1, subjectId: "ict", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=YD6K5WORNTs", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-arabic", grade: 2, subjectId: "arabic", term: 1, unit: 1, mins: 18, videoUrl: "https://www.youtube.com/watch?v=rTIcQ1oKqH4", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-english", grade: 2, subjectId: "english", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=6RyUCDeITf0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-math", grade: 2, subjectId: "math", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=TcZxPaAwxB4", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-science", grade: 2, subjectId: "science", term: 1, unit: 1, mins: 11, videoUrl: "https://www.youtube.com/watch?v=HRZV8WfXqZU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-religion", grade: 2, subjectId: "religion", term: 1, unit: 1, mins: 9, videoUrl: "https://www.youtube.com/watch?v=13WQmssJf5A", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g2-ict", grade: 2, subjectId: "ict", term: 1, unit: 1, mins: 14, videoUrl: "https://www.youtube.com/watch?v=KpF72yqmU3M", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-arabic", grade: 3, subjectId: "arabic", term: 1, unit: 1, mins: 10, videoUrl: "https://www.youtube.com/watch?v=MhKntqxNsds", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-english", grade: 3, subjectId: "english", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=Ui4qE4ZgUj0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-math", grade: 3, subjectId: "math", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=c9Mb6rXJ-dI", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-science", grade: 3, subjectId: "science", term: 1, unit: 1, mins: 11, videoUrl: "https://www.youtube.com/watch?v=cuA64GKbgOU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-religion", grade: 3, subjectId: "religion", term: 1, unit: 1, mins: 14, videoUrl: "https://www.youtube.com/watch?v=YoC25xwe-dg", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g3-ict", grade: 3, subjectId: "ict", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=7_Tddt69HYs", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-arabic", grade: 4, subjectId: "arabic", term: 1, unit: 1, mins: 16, videoUrl: "https://www.youtube.com/watch?v=2jMvv8WX4JA", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-english", grade: 4, subjectId: "english", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=jYP-TgarhAw", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-math", grade: 4, subjectId: "math", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=P_6E-jU-4xM", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-science", grade: 4, subjectId: "science", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=X7O5u7DDUrc", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-religion", grade: 4, subjectId: "religion", term: 1, unit: 1, mins: 21, videoUrl: "https://www.youtube.com/watch?v=U6quRdTvp5g", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-ict", grade: 4, subjectId: "ict", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=24O7o1skqyA", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g4-social", grade: 4, subjectId: "social", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=RH4khMjcIds", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-arabic", grade: 5, subjectId: "arabic", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=Z9OHQ9o9lWU", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-english", grade: 5, subjectId: "english", term: 1, unit: 1, mins: 22, videoUrl: "https://www.youtube.com/watch?v=CG_6bGaofbA", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-math", grade: 5, subjectId: "math", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=ZvZ3IF3Z6_k", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-science", grade: 5, subjectId: "science", term: 1, unit: 1, mins: 17, videoUrl: "https://www.youtube.com/watch?v=6hbYKrmg1Pg", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-religion", grade: 5, subjectId: "religion", term: 1, unit: 1, mins: 15, videoUrl: "https://www.youtube.com/watch?v=lwJNi2Ts8tY", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-ict", grade: 5, subjectId: "ict", term: 1, unit: 1, mins: 27, videoUrl: "https://www.youtube.com/watch?v=05HA-0Hr-BA", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g5-social", grade: 5, subjectId: "social", term: 1, unit: 1, mins: 27, videoUrl: "https://www.youtube.com/watch?v=rswr-XtQnd4", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-arabic", grade: 6, subjectId: "arabic", term: 1, unit: 1, mins: 20, videoUrl: "https://www.youtube.com/watch?v=SaDoymMhWuQ", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-english", grade: 6, subjectId: "english", term: 1, unit: 1, mins: 34, videoUrl: "https://www.youtube.com/watch?v=I_G_C7jP_yg", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-math", grade: 6, subjectId: "math", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=Js70YXwH2wE", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-science", grade: 6, subjectId: "science", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=Y6wcZf1NA8Q", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-religion", grade: 6, subjectId: "religion", term: 1, unit: 1, mins: 13, videoUrl: "https://www.youtube.com/watch?v=RAmoBtrqyns", sample: false, videoSlot: true,
      ar: "التربية الدينية",
      en: "Religious Education",
      bodyAr: ["هذا الدرس مخصص لمادة التربية الدينية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Religious Education. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-ict", grade: 6, subjectId: "ict", term: 1, unit: 1, mins: 23, videoUrl: "https://www.youtube.com/watch?v=gpb72QBL8NM", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g6-social", grade: 6, subjectId: "social", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=H7vxUjTpCIg", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g7-english", grade: 7, subjectId: "english", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=vb6dIGY1fr8", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g7-math", grade: 7, subjectId: "math", term: 1, unit: 1, mins: 43, videoUrl: "https://www.youtube.com/watch?v=kWdcwoeJhHU", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g7-science", grade: 7, subjectId: "science", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=3O_KOnB80nQ", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g7-social", grade: 7, subjectId: "social", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=pQs5aEc8k_Y", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g8-arabic", grade: 8, subjectId: "arabic", term: 1, unit: 1, mins: 17, videoUrl: "https://www.youtube.com/watch?v=q7Z2GtiEJfU", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g8-english", grade: 8, subjectId: "english", term: 1, unit: 1, mins: 41, videoUrl: "https://www.youtube.com/watch?v=Fn5V3mwxPck", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g8-science", grade: 8, subjectId: "science", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=4pOTpt16cGY", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g8-ict", grade: 8, subjectId: "ict", term: 1, unit: 1, mins: 37, videoUrl: "https://www.youtube.com/watch?v=MZ1-_kfbops", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g9-arabic", grade: 9, subjectId: "arabic", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=MIAiz7uIOwE", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g9-english", grade: 9, subjectId: "english", term: 1, unit: 1, mins: 30, videoUrl: "https://www.youtube.com/watch?v=ExevJ90r4fU", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g9-math", grade: 9, subjectId: "math", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=d8Cz2o4rW6Y", sample: false, videoSlot: true,
      ar: "الرياضيات",
      en: "Mathematics",
      bodyAr: ["هذا الدرس مخصص لمادة الرياضيات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Mathematics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g9-social", grade: 9, subjectId: "social", term: 1, unit: 1, mins: 19, videoUrl: "https://www.youtube.com/watch?v=Yy_zozI7bRc", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g9-ict", grade: 9, subjectId: "ict", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=G3mdOShXFws", sample: false, videoSlot: true,
      ar: "تكنولوجيا المعلومات",
      en: "ICT",
      bodyAr: ["هذا الدرس مخصص لمادة تكنولوجيا المعلومات. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for ICT. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g10-science", grade: 10, subjectId: "science", term: 1, unit: 1, mins: 33, videoUrl: "https://www.youtube.com/watch?v=oxK1GE0fswU", sample: false, videoSlot: true,
      ar: "العلوم",
      en: "Science",
      bodyAr: ["هذا الدرس مخصص لمادة العلوم. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Science. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g10-social", grade: 10, subjectId: "social", term: 1, unit: 1, mins: 25, videoUrl: "https://www.youtube.com/watch?v=Tqgy4pCmCcg", sample: false, videoSlot: true,
      ar: "الدراسات الاجتماعية",
      en: "Social Studies",
      bodyAr: ["هذا الدرس مخصص لمادة الدراسات الاجتماعية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Social Studies. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g10-philosophy", grade: 10, subjectId: "philosophy", term: 1, unit: 1, mins: 33, videoUrl: "https://www.youtube.com/watch?v=ARlJaZvq-Sw", sample: false, videoSlot: true,
      ar: "الفلسفة والمنطق",
      en: "Philosophy & Logic",
      bodyAr: ["هذا الدرس مخصص لمادة الفلسفة والمنطق. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Philosophy & Logic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-arabic", grade: 11, subjectId: "arabic", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=jjxPWrsnj5Q", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-english", grade: 11, subjectId: "english", term: 1, unit: 1, mins: 31, videoUrl: "https://www.youtube.com/watch?v=-W1jrpTAI_0", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-physics", grade: 11, subjectId: "physics", term: 1, unit: 1, mins: 51, videoUrl: "https://www.youtube.com/watch?v=tFIzzOTM0Fo", sample: false, videoSlot: true,
      ar: "الفيزياء",
      en: "Physics",
      bodyAr: ["هذا الدرس مخصص لمادة الفيزياء. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Physics. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-chemistry", grade: 11, subjectId: "chemistry", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=4ESVxeIeJ_w", sample: false, videoSlot: true,
      ar: "الكيمياء",
      en: "Chemistry",
      bodyAr: ["هذا الدرس مخصص لمادة الكيمياء. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Chemistry. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-biology", grade: 11, subjectId: "biology", term: 1, unit: 1, mins: 28, videoUrl: "https://www.youtube.com/watch?v=nSsAD-KVxDs", sample: false, videoSlot: true,
      ar: "الأحياء",
      en: "Biology",
      bodyAr: ["هذا الدرس مخصص لمادة الأحياء. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Biology. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-history", grade: 11, subjectId: "history", term: 1, unit: 1, mins: 30, videoUrl: "https://www.youtube.com/watch?v=4vdfTe5LT34", sample: false, videoSlot: true,
      ar: "التاريخ",
      en: "History",
      bodyAr: ["هذا الدرس مخصص لمادة التاريخ. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for History. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-geography", grade: 11, subjectId: "geography", term: 1, unit: 1, mins: 36, videoUrl: "https://www.youtube.com/watch?v=nEd-XH1enC8", sample: false, videoSlot: true,
      ar: "الجغرافيا",
      en: "Geography",
      bodyAr: ["هذا الدرس مخصص لمادة الجغرافيا. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Geography. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g11-philosophy", grade: 11, subjectId: "philosophy", term: 1, unit: 1, mins: 39, videoUrl: "https://www.youtube.com/watch?v=ndVaElu9ZeQ", sample: false, videoSlot: true,
      ar: "الفلسفة والمنطق",
      en: "Philosophy & Logic",
      bodyAr: ["هذا الدرس مخصص لمادة الفلسفة والمنطق. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Philosophy & Logic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g12-arabic", grade: 12, subjectId: "arabic", term: 1, unit: 1, mins: 45, videoUrl: "https://www.youtube.com/watch?v=1I8l3bEWIy4", sample: false, videoSlot: true,
      ar: "اللغة العربية",
      en: "Arabic",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة العربية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Arabic. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g12-english", grade: 12, subjectId: "english", term: 1, unit: 1, mins: 42, videoUrl: "https://www.youtube.com/watch?v=w_TA9pTZFJA", sample: false, videoSlot: true,
      ar: "اللغة الإنجليزية",
      en: "English",
      bodyAr: ["هذا الدرس مخصص لمادة اللغة الإنجليزية. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for English. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g12-biology", grade: 12, subjectId: "biology", term: 1, unit: 1, mins: 24, videoUrl: "https://www.youtube.com/watch?v=H931POabkCE", sample: false, videoSlot: true,
      ar: "الأحياء",
      en: "Biology",
      bodyAr: ["هذا الدرس مخصص لمادة الأحياء. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Biology. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g12-history", grade: 12, subjectId: "history", term: 1, unit: 1, mins: 35, videoUrl: "https://www.youtube.com/watch?v=V_a096O3nJU", sample: false, videoSlot: true,
      ar: "التاريخ",
      en: "History",
      bodyAr: ["هذا الدرس مخصص لمادة التاريخ. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for History. No video link has been added yet; the player appears here as soon as the link is added."]
    },
    {
      id: "l-g12-geography", grade: 12, subjectId: "geography", term: 1, unit: 1, mins: 32, videoUrl: "https://www.youtube.com/watch?v=wjomc05hi5g", sample: false, videoSlot: true,
      ar: "الجغرافيا",
      en: "Geography",
      bodyAr: ["هذا الدرس مخصص لمادة الجغرافيا. لم يُضف رابط الفيديو بعد، وسيظهر المشغّل هنا بمجرد إضافة الرابط."],
      bodyEn: ["This lesson slot is for Geography. No video link has been added yet; the player appears here as soon as the link is added."]
    }
  ];

  /* ---- Sample quizzes ---- */
  function q(id, ar, en, optsAr, optsEn, correct, expAr, expEn) {
    return { id, ar, en, optsAr, optsEn, correct, expAr, expEn };
  }

  const QUIZZES = [
    {
      id: "q-math-linear", grade: 10, subjectId: "math", mins: 8, sample: true,
      ar: "المعادلات الخطية — اختبار تجريبي",
      en: "Linear equations — sample quiz",
      questions: [
        q("1", "حل المعادلة: 2x + 6 = 14", "Solve: 2x + 6 = 14", ["x = 4", "x = 10", "x = 8", "x = 2"], ["x = 4", "x = 10", "x = 8", "x = 2"], 0, "اطرح 6 من الطرفين: 2x = 8، ثم اقسم على 2: x = 4.", "Subtract 6: 2x = 8, then divide by 2: x = 4."),
        q("2", "ما قيمة x في 3x − 9 = 0؟", "What is x in 3x − 9 = 0?", ["3", "−3", "9", "0"], ["3", "−3", "9", "0"], 0, "3x = 9 إذن x = 3.", "3x = 9 so x = 3."),
        q("3", "أي معادلة تكافئ 5x = 20؟", "Which equation is equivalent to 5x = 20?", ["x = 4", "x = 25", "x = 15", "x = 100"], ["x = 4", "x = 25", "x = 15", "x = 100"], 0, "اقسم الطرفين على 5.", "Divide both sides by 5."),
        q("4", "حل: x/2 + 3 = 7", "Solve: x/2 + 3 = 7", ["x = 8", "x = 5", "x = 20", "x = 2"], ["x = 8", "x = 5", "x = 20", "x = 2"], 0, "x/2 = 4 إذن x = 8.", "x/2 = 4 so x = 8."),
        q("5", "معادلة ليس لها حل في الأعداد الحقيقية:", "An equation with no real solution:", ["0x = 5", "x + 0 = x", "2x = 0", "x = −x"], ["0x = 5", "x + 0 = x", "2x = 0", "x = −x"], 0, "0x = 5 تناقض لأن 0 ≠ 5.", "0x = 5 is a contradiction since 0 ≠ 5.")
      ]
    },
    {
      id: "q-sci-photo", grade: 9, subjectId: "science", mins: 6, sample: true,
      ar: "البناء الضوئي — اختبار تجريبي",
      en: "Photosynthesis — sample quiz",
      questions: [
        q("1", "أين يحدث البناء الضوئي؟", "Where does photosynthesis happen?", ["البلاستيدات الخضراء", "النواة", "الميتوكوندريا", "الفجوة"], ["Chloroplasts", "Nucleus", "Mitochondria", "Vacuole"], 0, "البلاستيدات تحتوي الكلوروفيل الذي يمتص الضوء.", "Chloroplasts contain the chlorophyll that absorbs light."),
        q("2", "ما الغاز الذي ينتج عن البناء الضوئي؟", "Which gas is produced?", ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"], ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 0, "النبات يطلق الأكسجين.", "Plants release oxygen."),
        q("3", "الصباغ المسؤول عن امتصاص الضوء:", "The pigment that absorbs light:", ["الكلوروفيل", "الكاروتين", "الميلانين", "الهيموجلوبين"], ["Chlorophyll", "Carotene", "Melanin", "Haemoglobin"], 0, "الكلوروفيل هو صباغ البناء الضوئي.", "Chlorophyll is the photosynthetic pigment."),
        q("4", "المواد المتفاعلة في البناء الضوئي:", "The reactants are:", ["ماء وثاني أكسيد كربون", "أكسجين وجلوكوز", "ماء وأكسجين", "جلوكوز وماء"], ["Water and carbon dioxide", "Oxygen and glucose", "Water and oxygen", "Glucose and water"], 0, "النبات يحتاج الماء وCO2 والضوء.", "Plants need water, CO2 and light."),
        q("5", "البناء الضوئي يحوّل:", "Photosynthesis converts:", ["طاقة ضوئية إلى كيميائية", "كيميائية إلى حرارية", "حرارية إلى ضوئية", "كهربية إلى ضوئية"], ["Light energy to chemical energy", "Chemical to heat", "Heat to light", "Electrical to light"], 0, "الطاقة الضوئية تُخزن في الجلوكوز.", "Light energy is stored in glucose.")
      ]
    },
    {
      id: "q-eng-tenses", grade: 10, subjectId: "english", mins: 6, sample: true,
      ar: "الأزمنة — اختبار تجريبي",
      en: "Tenses — sample quiz",
      questions: [
        q("1", "She ___ to school every day.", "She ___ to school every day.", ["goes", "go", "going", "is go"], ["goes", "go", "going", "is go"], 0, "Present simple with she adds -s.", "Present simple with she adds -s."),
        q("2", "Look! It ___ now.", "Look! It ___ now.", ["is raining", "rains", "rain", "rained"], ["is raining", "rains", "rain", "rained"], 0, "'now' signals present continuous.", "'now' signals present continuous."),
        q("3", "They ___ football yesterday.", "They ___ football yesterday.", ["played", "play", "are playing", "plays"], ["played", "play", "are playing", "plays"], 0, "'yesterday' signals past simple.", "'yesterday' signals past simple."),
        q("4", "I ___ this book before.", "I ___ this book before.", ["have read", "read", "am reading", "reads"], ["have read", "read", "am reading", "reads"], 0, "Present perfect for experience before now.", "Present perfect for experience before now."),
        q("5", "Which is a state verb?", "Which is a state verb?", ["know", "run", "write", "walk"], ["know", "run", "write", "walk"], 0, "'know' describes a state, not an action.", "'know' describes a state, not an action.")
      ]
    },
    {
      id: "q-phys-newton", grade: 12, subjectId: "physics", mins: 7, sample: true,
      ar: "قوانين نيوتن — اختبار تجريبي",
      en: "Newton's laws — sample quiz",
      questions: [
        q("1", "قوة مقدارها 10 نيوتن تؤثر على كتلة 2 كجم. العجلة =", "A 10 N force acts on 2 kg. Acceleration =", ["5 م/ث²", "20 م/ث²", "0.2 م/ث²", "12 م/ث²"], ["5 m/s²", "20 m/s²", "0.2 m/s²", "12 m/s²"], 0, "a = F/m = 10/2 = 5.", "a = F/m = 10/2 = 5."),
        q("2", "وحدة القوة هي:", "The unit of force is:", ["النيوتن", "الجول", "الواط", "الباسكال"], ["Newton", "Joule", "Watt", "Pascal"], 0, "النيوتن = كجم·م/ث².", "Newton = kg·m/s²."),
        q("3", "القانون الأول لنيوتن يعبّر عن:", "Newton's first law describes:", ["القصور الذاتي", "حفظ الطاقة", "الجذب المتبادل", "الاحتكاك"], ["Inertia", "Conservation of energy", "Mutual attraction", "Friction"], 0, "الجسم يقاوم تغير حالته الحركية.", "A body resists change in motion."),
        q("4", "لكل فعل رد فعل مساوٍ في المقدار ومضاد في:", "Every action has an equal and opposite:", ["الاتجاه", "الكتلة", "الزمن", "المسافة"], ["Direction", "Mass", "Time", "Distance"], 0, "هذا نص القانون الثالث.", "That is the third law."),
        q("5", "الوزن يختلف عن الكتلة لأنه:", "Weight differs from mass because:", ["يعتمد على الجاذبية", "ثابت دائمًا", "لا يُقاس", "وحدة قياسه كجم"], ["It depends on gravity", "It is always constant", "It cannot be measured", "Its unit is kg"], 0, "W = mg، لذا يتغير بتغير g.", "W = mg, so it changes with g.")
      ]
    },
    {
      id: "q-ict-basics", grade: 7, subjectId: "ict", mins: 5, sample: true,
      ar: "أساسيات الحاسب — اختبار تجريبي",
      en: "Computer basics — sample quiz",
      questions: [
        q("1", "أي مما يلي ذاكرة مؤقتة؟", "Which of these is temporary memory?", ["RAM", "القرص الصلب", "USB", "CD"], ["RAM", "Hard disk", "USB", "CD"], 0, "RAM تفقد بياناتها عند إغلاق الجهاز.", "RAM loses its data on shutdown."),
        q("2", "وحدة المعالجة المركزية هي:", "The CPU is:", ["عقل الحاسب", "شاشة العرض", "ذاكرة دائمة", "نظام تشغيل"], ["The computer's brain", "A display", "Permanent storage", "An operating system"], 0, "CPU تنفذ التعليمات.", "The CPU executes instructions."),
        q("3", "أي مما يلي برنامج؟", "Which of these is software?", ["نظام التشغيل", "لوحة المفاتيح", "الماوس", "الشاشة"], ["Operating system", "Keyboard", "Mouse", "Monitor"], 0, "نظام التشغيل برنامج.", "An operating system is software."),
        q("4", "1 كيلوبايت =", "1 kilobyte =", ["1024 بايت", "100 بايت", "1000 ميجا", "10 بايت"], ["1024 bytes", "100 bytes", "1000 MB", "10 bytes"], 0, "في الحوسبة 1KB = 1024 بايت.", "In computing 1KB = 1024 bytes."),
        q("5", "أفضل ممارسة أمنية:", "A good security practice:", ["كلمة مرور قوية وفريدة", "مشاركة كلمة المرور", "استخدام نفس كلمة المرور دائمًا", "كتابة كلمة المرور على الجهاز"], ["A strong unique password", "Sharing your password", "Reusing one password", "Writing it on the device"], 0, "كلمة مرور قوية وفريدة لكل حساب.", "A strong unique password per account.")
      ]
    },
    {
      id: "q-ar-grammar", grade: 7, subjectId: "arabic", mins: 5, sample: true,
      ar: "الجملة الاسمية والفعلية — اختبار تجريبي",
      en: "Nominal & verbal sentences — sample quiz",
      questions: [
        q("1", "«العلمُ نورٌ» جملة:", "\"العلمُ نورٌ\" is a:", ["اسمية", "فعلية", "شرطية", "استفهامية"], ["Nominal", "Verbal", "Conditional", "Interrogative"], 0, "تبدأ باسم، فهي اسمية.", "It starts with a noun, so it is nominal."),
        q("2", "«كتبَ الطالبُ الدرسَ» الفاعل هو:", "In \"كتبَ الطالبُ الدرسَ\" the doer is:", ["الطالبُ", "كتبَ", "الدرسَ", "لا يوجد"], ["الطالبُ", "كتبَ", "الدرسَ", "None"], 0, "الطالب هو من قام بالفعل.", "The student performed the action."),
        q("3", "المفعول به يكون:", "The object is in the case:", ["منصوبًا", "مرفوعًا", "مجرورًا", "ساكنًا"], ["Accusative", "Nominative", "Genitive", "Invariable"], 0, "المفعول به منصوب.", "The object is accusative."),
        q("4", "المبتدأ حكمه الإعرابي:", "The subject of a nominal sentence is:", ["مرفوع", "منصوب", "مجرور", "مجزوم"], ["Nominative", "Accusative", "Genitive", "Jussive"], 0, "المبتدأ مرفوع.", "The mubtada is nominative."),
        q("5", "الجملة الفعلية تبدأ بـ:", "A verbal sentence starts with:", ["فعل", "اسم", "حرف", "ضمير"], ["A verb", "A noun", "A particle", "A pronoun"], 0, "تبدأ بفعل.", "It starts with a verb.")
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
      id: "co-algebra", grade: 10, subjectId: "math", sample: true, level: "beginner", hours: 3,
      ar: "أساسيات الجبر", en: "Algebra foundations",
      descAr: "مسار متدرج من المعادلات البسيطة إلى المعادلات متعددة الخطوات، بدروس نصية وفيديو.",
      descEn: "A step-by-step path from simple equations to multi-step equations, with text and video lessons.",
      modules: [
        {
          ar: "الوحدة الأولى: المعادلات البسيطة", en: "Module 1: Simple equations",
          lessons: [
            {
              id: "co-algebra-1-1", type: "text", mins: 10,
              ar: "ما هي المعادلة؟", en: "What is an equation?",
              bodyAr: ["المعادلة جملة رياضية تحتوي علامة يساوي، وتقول إن الطرفين متساويان في القيمة.",
                       "حل المعادلة يعني إيجاد قيمة المتغير التي تجعل العبارة صحيحة. مثلاً في x + 3 = 7، القيمة x = 4 تجعل العبارة صحيحة."],
              bodyEn: ["An equation is a mathematical sentence with an equals sign; it states that both sides have the same value.",
                       "Solving an equation means finding the value of the variable that makes the sentence true. In x + 3 = 7, x = 4 makes it true."]
            },
            {
              id: "co-algebra-1-2", type: "video", mins: 38, videoUrl: "https://www.youtube.com/watch?v=pnCcFp8fG1w",
              ar: "فيديو: خطوات عزل المتغير", en: "Video: isolating the variable",
              bodyAr: ["الفيديو يشرح الخطوات الأربع لعزل المتغير: التبسيط، ثم نقل الحدود، ثم القسمة على المعامل، ثم التحقق بالتعويض."],
              bodyEn: ["The video walks through the four steps of isolating a variable: simplify, move terms, divide by the coefficient, then check by substitution."]
            }
          ]
        },
        {
          ar: "الوحدة الثانية: معادلات متعددة الخطوات", en: "Module 2: Multi-step equations",
          lessons: [
            {
              id: "co-algebra-2-1", type: "text", mins: 12,
              ar: "المعادلات ذات الأقواس", en: "Equations with brackets",
              bodyAr: ["ابدأ بفك الأقواس باستخدام خاصية التوزيع، ثم اجمع الحدود المتشابهة، وبعدها اعزل المتغير.",
                       "مثال: 2(x + 3) = 14 ← 2x + 6 = 14 ← 2x = 8 ← x = 4."],
              bodyEn: ["Start by expanding the brackets with the distributive property, collect like terms, then isolate the variable.",
                       "Example: 2(x + 3) = 14 → 2x + 6 = 14 → 2x = 8 → x = 4."]
            },
            {
              id: "co-algebra-2-2", type: "video", mins: 44, videoUrl: "https://www.youtube.com/watch?v=J9LKmEFjJac",
              ar: "فيديو: حل مسائل كلامية", en: "Video: solving word problems",
              bodyAr: ["تحويل المسألة الكلامية إلى معادلة: حدد المجهول، اكتب العلاقة، حل، ثم تحقق من منطقية الناتج."],
              bodyEn: ["Turning a word problem into an equation: name the unknown, write the relationship, solve, then check that the answer makes sense."]
            }
          ]
        }
      ]
    },
    {
      id: "co-science", grade: 9, subjectId: "science", sample: true, level: "beginner", hours: 2,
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
              bodyAr: ["الخلية وحدة البناء والوظيفة في الكائن الحي. الخلية النباتية تختلف عن الحيوانية في الجدار الخلوي والبلاستيدات.",
                       "النواة تحمل المادة الوراثية، والميتوكوندريا تنتج الطاقة."],
              bodyEn: ["The cell is the unit of structure and function in a living thing. Plant cells differ from animal cells in the cell wall and chloroplasts.",
                       "The nucleus carries the genetic material, and mitochondria release energy."]
            },
            {
              id: "co-science-1-2", type: "video", mins: 43, videoUrl: "https://www.youtube.com/watch?v=88Bjb0ZJT8g",
              ar: "فيديو: رحلة داخل الخلية", en: "Video: a tour inside the cell",
              bodyAr: ["جولة مرئية في مكونات الخلية ووظيفة كل جزء."],
              bodyEn: ["A visual tour of the cell's parts and what each one does."]
            }
          ]
        },
        {
          ar: "الوحدة الثانية: البناء الضوئي", en: "Module 2: Photosynthesis",
          lessons: [
            {
              id: "co-science-2-1", type: "text", mins: 10,
              ar: "كيف تصنع النبتة غذاءها؟", en: "How a plant makes its food",
              bodyAr: ["النبات يستخدم الماء وثاني أكسيد الكربون وضوء الشمس لصنع الجلوكوز، ويطلق الأكسجين.",
                       "الكلوروفيل هو الصباغ الذي يلتقط الضوء داخل البلاستيدات الخضراء."],
              bodyEn: ["Plants use water, carbon dioxide and sunlight to make glucose, and release oxygen.",
                       "Chlorophyll is the pigment inside chloroplasts that captures light."]
            }
          ]
        }
      ]
    },
    {
      id: "co-english", grade: 10, subjectId: "english", sample: true, level: "intermediate", hours: 2,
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
              bodyAr: ["نستخدم المضارع البسيط للعادات والحقائق: He studies every day.",
                       "مع he/she/it نضيف s للفعل."],
              bodyEn: ["We use the present simple for habits and facts: He studies every day.",
                       "With he/she/it we add s to the verb."]
            },
            {
              id: "co-english-1-2", type: "video", mins: 15, videoUrl: "https://www.youtube.com/watch?v=WlZa-z3iEcc",
              ar: "فيديو: البسيط أم المستمر؟", en: "Video: simple or continuous?",
              bodyAr: ["متى نستخدم كل زمن، وأهم الكلمات الدالة عليه."],
              bodyEn: ["When to use each tense, and the time markers that signal them."]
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
