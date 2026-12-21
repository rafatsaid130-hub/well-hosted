// content.js — Well Hosted
// ===== دليل الكتابة / Writing guide =====
// - لا تغيّر أي id بعد النشر: تقدم المتدربين محفوظ بالـ id. العناوين (title) غيّرها براحتك.
// - سؤال: { q:{ar,en}, options:[{ar,en},...], answer:0, feedback:{ar,en} }  (answer = رقم الإجابة الصحيحة يبدأ من 0)
// - Tab: { title:{ar,en}, body:{ar,en} }   Flip card: { front:{ar,en}, back:{ar,en} }
// - الموديول: explanation, tabs[], flipCards[], quiz.questions[] (5 أسئلة). الاختبار النهائي: لو finalExam.questions فاضية تُسحب 10 أسئلة مخلوطة من الموديولات.
// - المهارة: content + quiz.questions[].  معيار الفخامة: reading + scenarios[{ar,en}] + examples[{ar,en}].
// - أي نص ناقص بلغة يظهر بالإنجليزي. لإضافة لغة: أضفها في LANGS ثم في UI والمحتوى.

export const LANGS = [
  { code: "ar", label: "عربي", dir: "rtl" },
  { code: "en", label: "EN", dir: "ltr" }
];

export const APP_META = {
  appName: "Well Hosted",
  footer: {
    ar: { a: "مطوّر ومدرّب: رأفت شنودة سعيد", b: "مشرف تجربة الضيوف – شيراتون وسانت ريجيس الكويت" },
    en: { a: "Developer & Instructor: Raafat Shenouda Said", b: "Guest Experience Supervisor – Sheraton & The St. Regis Kuwait" }
  },
  welcome: {
    ar: { pre: "أهلًا بك يا", post: "نرحب بك في منصتنا لاحتراف الضيافة. هنا تصقل مهاراتك وتخطو بثقة نحو تطورك المهني. يسعدنا انضمامك. هيا نصنع معاً تجربة استثنائية لكل ضيف." },
    en: { pre: "Welcome,", post: "Your platform for mastering the art of hospitality, built to refine your craft and elevate your career. We're glad you're here. Let's make every guest experience exceptional." }
  },
  passThreshold: 0.6,
  locksEnabled: false, // false = كل شيء مفتوح للمعاينة. غيّرها إلى true قبل النشر لتفعيل قفل الاختبار والمستوى المتقدم
  storageKey: "well_hosted_state_v1"
};

export const UI = {
  ar: {
    tagline: "أكاديمية تدريب الضيافة", aboutLink: "عن المنصة", beyondNote: "كل المعلومات الموجودة داخل هذين القسمين منسوبة إلى Forbes وLQA، وليست اجتهاداً شخصياً من منشئ المحتوى، فهو ناقل لما ورد عنهما فقط. هذه المنصة غير تابعة لأي منهما أو معتمدة منهما.", examLbl: "اختبار المعايير", profSum: "ملخص الإنجازات", modsDone: "الموديولات المكتملة", skillsDone: "المهارات المكتملة", examBest: "أفضل نتيجة في اختبار المعايير", prefDept: "القسم المفضّل", prefSkills: "المهارات المفضّلة", none: "غير محدد", clrPrefs: "حذف التفضيلات", clrAsk: "حذف القسم والمهارات المفضّلة؟ تقدّمك لن يتأثر.", backup: "النسخة الاحتياطية", backupNote: "انقل تقدّمك إلى جهاز آخر عبر ملف نسخة احتياطية.", exportP: "تصدير التقدّم", importP: "استيراد التقدّم", impOk: "تم استيراد التقدّم.", impBad: "الملف غير صالح.", impAsk: "سيستبدل الاستيراد تقدّمك الحالي. هل تريد المتابعة؟", lvlLbl: "مستوى الخبرة", lvlPh: "اختر مستوى خبرتك", lvlReq: "من فضلك اختر مستوى خبرتك للمتابعة.", warnDept: "من فضلك اختر قسماً للمتابعة، أو اضغط تخطي.", warnSkills: "من فضلك اختر مهارة واحدة على الأقل للمتابعة، أو اضغط تخطي.", start: "ابدأ", cont: "متابعة", skip: "تخطي", namePh: "اكتب اسمك هنا",
    nameReq: "من فضلك أدخل اسمك للمتابعة.", hi: "مرحباً،",
    onbDept: "أي قسم تحب أن تتعلم عنه؟", onbSkills: "اختر المهارات التي تهمك (اختيار متعدد)",
    pDept: "الأقسام الفرعية للمكتب الأمامي", pSkills: "المهارات الناعمة", pLux: "معايير الفخامة",
    uDept: "أقسام", uSkill: "مهارات", uStd: "معايير", uMod: "موديولات",
    navHome: "الرئيسية", navDash: "لوحتي", navProfile: "حسابي",
    soon: "المحتوى قيد الإضافة.", modQuiz: "اختبار الموديول", skillQuiz: "اختبار المهارة",
    recap: "ملخص المسار", final: "الاختبار النهائي", finalInfo: "اختبار مختلط من أسئلة القسم. حد النجاح 60%.", startExam: "ابدأ الاختبار",
    pass: "ناجح ({n}% أو أكثر)", fail: "يلزم {n}% للنجاح. حاول مرة أخرى.", markDone: "تم الإكمال", retake: "إعادة الاختبار", best: "أفضل نتيجة", luxExam: "اختبر معلوماتك في المعايير الستة", luxExamSub: "{q} سؤال · حد النجاح {p}% أو أكثر", lockExam: "من فضلك أكمل المعايير الستة قبل البدء في الاختبار.", lockAdv: "يُفتح المستوى المتقدم بعد النجاح في اختبار المعايير بنسبة 80% أو أكثر.", retry: "إعادة الاختبار", exit: "خروج", review: "راجع أخطاءك",
    right: "إجابة صحيحة.", wrong: "إجابة خاطئة.", next: "التالي", finish: "إنهاء",
    done: "مكتمل", read: "تمت القراءة", rec: "مقترح لك", min: "دقائق", open: "فتح", scen: "مواقف", ex: "أمثلة",
    dash: "لوحتي", overall: "إنجازك الكلي", resume: "كمّل من حيث توقفت", recFor: "مقترح لك",
    noRec: "لم تحدد تفضيلات بعد. اخترها من «حسابي».", myProg: "تقدمي", nothing: "لا شيء بعد",
    nameLbl: "الاسم", save: "حفظ", saved: "تم الحفظ", prefs: "التفضيلات", chDept: "تغيير القسم", chSkills: "تغيير المهارات",
    reset: "مسح تقدمي", resetAsk: "سيتم مسح كل بياناتك وتقدمك، وستبدأ من جديد. هل أنت متأكد؟", exitQ: "هل تريد الخروج من الاختبار؟ سيضيع تقدمك فيه.", yes: "نعم، امسح", no: "إلغاء",
    dataNote: "بياناتك محفوظة على هذا الجهاز فقط، ولا يوجد حساب أو تسجيل دخول."
  },
  en: {
    tagline: "Hospitality Training Academy", aboutLink: "About", beyondNote: "All information in these two sections is credited to Forbes and LQA and is not the content creator's personal interpretation. The creator only relays what they have published. This platform is not affiliated with or endorsed by either organization.", examLbl: "Standards exam", profSum: "Achievements", modsDone: "Modules completed", skillsDone: "Skills completed", examBest: "Best standards exam score", prefDept: "Preferred department", prefSkills: "Preferred skills", none: "Not set", clrPrefs: "Clear preferences", clrAsk: "Clear your preferred department and skills? Your progress won't be affected.", backup: "Backup", backupNote: "Move your progress to another device with a backup file.", exportP: "Export progress", importP: "Import progress", impOk: "Progress imported.", impBad: "Invalid file.", impAsk: "Importing will replace your current progress. Continue?", lvlLbl: "Experience level", lvlPh: "Select your experience level", lvlReq: "Please select your experience level to continue.", warnDept: "Please select a department to continue, or press Skip.", warnSkills: "Please select at least one skill to continue, or press Skip.", start: "Start", cont: "Continue", skip: "Skip", namePh: "Enter your name",
    nameReq: "Please enter your name to continue.", hi: "Welcome,",
    onbDept: "Which department would you like to learn about?", onbSkills: "Select the skills you care about (multiple)",
    pDept: "Front Office Sub-departments", pSkills: "Soft Skills", pLux: "Luxury Standards",
    uDept: "departments", uSkill: "skills", uStd: "standards", uMod: "modules",
    navHome: "Home", navDash: "Dashboard", navProfile: "Profile",
    soon: "Content coming soon.", modQuiz: "Module quiz", skillQuiz: "Skill quiz",
    recap: "Recap", final: "Final Exam", finalInfo: "A mixed exam from this department's questions. Pass mark 60%.", startExam: "Start exam",
    pass: "Passed ({n}% or more)", fail: "You need {n}% to pass. Try again.", markDone: "Mark as Complete", retake: "Retake Test", best: "Best score", luxExam: "Test your knowledge of the six standards", luxExamSub: "{q} questions · pass mark {p}% or more", lockExam: "Please complete the six standards before starting the exam.", lockAdv: "The advanced level unlocks after passing the standards exam with 80% or more.", retry: "Retry", exit: "Exit", review: "Review your mistakes",
    right: "Correct.", wrong: "Incorrect.", next: "Next", finish: "Finish",
    done: "Completed", read: "Read", rec: "Recommended for you", min: "min", open: "Open", scen: "Scenarios", ex: "Examples",
    dash: "Dashboard", overall: "Overall progress", resume: "Continue where you left off", recFor: "Recommended for you",
    noRec: "No preferences yet. Choose them in Profile.", myProg: "My progress", nothing: "Nothing yet",
    nameLbl: "Name", save: "Save", saved: "Saved", prefs: "Preferences", chDept: "Change department", chSkills: "Change skills",
    reset: "Reset my progress", resetAsk: "All your data and progress will be erased and you'll start over. Are you sure?", exitQ: "Exit the quiz? Your progress in it will be lost.", yes: "Yes, erase", no: "Cancel",
    dataNote: "Your data is stored on this device only. There is no account or login."
  }
};

export const EXP_LEVELS = [
  { id: "beginner", title: { ar: "مبتدئ", en: "Beginner" } },
  { id: "intermediate", title: { ar: "متوسط", en: "Intermediate" } },
  { id: "advanced", title: { ar: "متقدّم", en: "Advanced" } },
  { id: "expert", title: { ar: "خبير", en: "Expert" } },
  { id: "not-in-hospitality", title: { ar: "لا أعمل في مجال الضيافة", en: "Not in hospitality" } }
];

const makeModule = (id, order, titleAr, titleEn) => ({
  id,
  order,
  title: { ar: titleAr, en: titleEn },
  explanation: { ar: "", en: "" },
  tabs: [],
  flipCards: [],
  quiz: { passThreshold: 0.6, questions: [] }
});

export const FRONT_OFFICE_DEPARTMENTS = [
  {
    id: "reception",
    title: { ar: "مكتب الاستقبال", en: "Reception / Front Desk" },
    modules: [
      makeModule("rec-1", 1, "الموديول 1", "Module 1"),
      makeModule("rec-2", 2, "الموديول 2", "Module 2"),
      makeModule("rec-3", 3, "الموديول 3", "Module 3")
    ],
    recap: { ar: "", en: "" },
    finalExam: { passThreshold: 0.6, questionCount: 10, questions: [] }
  },
  {
    id: "operator-gsc",
    title: { ar: "مشغّل الهاتف / مركز خدمة الضيوف", en: "Telephone Operator / Guest Service Center" },
    modules: [
      makeModule("op-1", 1, "الموديول 1", "Module 1"),
      makeModule("op-2", 2, "الموديول 2", "Module 2"),
      makeModule("op-3", 3, "الموديول 3", "Module 3")
    ],
    recap: { ar: "", en: "" },
    finalExam: { passThreshold: 0.6, questionCount: 10, questions: [] }
  },
  {
    id: "concierge",
    title: { ar: "مكتب الكونسيرج", en: "Concierge Desk" },
    modules: [
      makeModule("con-1", 1, "الموديول 1", "Module 1"),
      makeModule("con-2", 2, "الموديول 2", "Module 2"),
      makeModule("con-3", 3, "الموديول 3", "Module 3")
    ],
    recap: { ar: "", en: "" },
    finalExam: { passThreshold: 0.6, questionCount: 10, questions: [] }
  },
  {
    id: "gro",
    title: { ar: "علاقات الضيوف (GRO)", en: "Guest Relations - GRO" },
    modules: [
      makeModule("gro-1", 1, "الموديول 1", "Module 1"),
      makeModule("gro-2", 2, "الموديول 2", "Module 2"),
      makeModule("gro-3", 3, "الموديول 3", "Module 3")
    ],
    recap: { ar: "", en: "" },
    finalExam: { passThreshold: 0.6, questionCount: 10, questions: [] }
  },
  {
    id: "butler-services",
    title: { ar: "خدمة الباتلر", en: "Butler Service" },
    modules: [
      makeModule("but-1", 1, "الموديول 1", "Module 1"),
      makeModule("but-2", 2, "الموديول 2", "Module 2"),
      makeModule("but-3", 3, "الموديول 3", "Module 3")
    ],
    recap: { ar: "", en: "" },
    finalExam: { passThreshold: 0.6, questionCount: 10, questions: [] }
  }
];

export const SOFT_SKILLS = [
  { id: "effective-communication", durationMinutes: 6, icon: "chat", title: { ar: "التواصل الفعّال والاستماع النشط", en: "Effective Communication & Active Listening" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "reliability-discipline", durationMinutes: 6, icon: "clock", title: { ar: "الاعتمادية والانضباط الذاتي", en: "Reliability & Self-Discipline" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "emotional-intelligence", durationMinutes: 6, icon: "heart", title: { ar: "الذكاء العاطفي والتعاطف", en: "Emotional Intelligence & Empathy" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "teamwork-initiative", durationMinutes: 6, icon: "team", title: { ar: "العمل الجماعي والتعاون والمبادرة", en: "Teamwork, Collaboration & Initiative" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "problem-solving-thinking", durationMinutes: 6, icon: "bulb", title: { ar: "حل المشكلات والتفكير النقدي", en: "Problem Solving & Critical Thinking" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "decision-accountability", durationMinutes: 6, icon: "scales", title: { ar: "اتخاذ القرار وتحمّل المسؤولية", en: "Decision Making & Accountability" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "adaptability-change", durationMinutes: 6, icon: "cycle", title: { ar: "المرونة والتكيّف مع التغيير", en: "Adaptability & Embracing Change" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "resilience-pressure", durationMinutes: 6, icon: "shield", title: { ar: "الصمود والعمل تحت الضغط", en: "Resilience & Performance Under Pressure" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "creativity-learning", durationMinutes: 6, icon: "bookspark", title: { ar: "الإبداع والفضول والتعلّم المستمر", en: "Creativity, Curiosity & Continuous Learning" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "cultural-awareness", durationMinutes: 6, icon: "globe", title: { ar: "الوعي الثقافي وتقبّل التنوع", en: "Cultural Awareness & Embracing Diversity" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } }
];

export const LUXURY_STANDARDS = [
  { id: "personalization-anticipation", durationMinutes: 4, icon: "personstar", title: { ar: "التخصيص وتوقّع الاحتياجات", en: "Personalization & Anticipating Needs" }, desc: { ar: "معرفة الضيف كفرد، وتذكّر تفضيلاته، والاستعداد لطلباته قبل أن ينطق بها.", en: "Knowing each guest as an individual, remembering their preferences, and being ready for their requests before they voice them." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "detail-excellence", durationMinutes: 4, icon: "lens", title: { ar: "الاهتمام بالتفاصيل والتميّز في التنفيذ", en: "Attention to Detail & Excellence in Execution" }, desc: { ar: "الدقة في كل نقطة تماس، والمعرفة الفنية، والجودة الثابتة (النظافة والترتيب الدائم للمكان).", en: "Precision at every touchpoint, technical knowledge, and consistent quality (constant cleanliness and order of the space)." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "privacy-discretion", durationMinutes: 4, icon: "lock", title: { ar: "الخصوصية والتكتّم والاحترافية", en: "Privacy, Discretion & Professionalism" }, desc: { ar: "السرّية، واحترام خصوصية الضيف، والثقة والتصرّف المتزن.", en: "Confidentiality, respect for guest privacy, trust, and composed conduct." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "authenticity-warmth", durationMinutes: 4, icon: "smile", title: { ar: "الأصالة والدفء الحقيقي", en: "Authenticity & Genuine Warmth" }, desc: { ar: "خدمة صادقة غير محفوظة، ولطف واهتمام حقيقي بالضيف.", en: "Sincere, unscripted service, with genuine kindness and care for the guest." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "elegance-etiquette-attitude", durationMinutes: 4, icon: "crown", title: { ar: "الأناقة والإتيكيت وأسلوب الفخامة", en: "Elegance, Etiquette & Luxury Attitude" }, desc: { ar: "المظهر، وآداب التعامل الراقية، ولغة الفخامة وأسلوبها، والتقديم الفاخر.", en: "Appearance, refined manners, the language and attitude of luxury, and a polished presentation." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "destination-experiences", durationMinutes: 4, icon: "pinstar", title: { ar: "التجارب الاستثنائية المرتبطة بالوجهة", en: "Exceptional Destination-Linked Experiences" }, desc: { ar: "لحظات لا تُنسى، وتجارب مميّزة، وروابط أصيلة بالمكان، والانطباع الأول (الاستقبال) والانطباع الأخير (الوداع).", en: "Unforgettable moments, distinctive experiences, authentic ties to the place, the first impression (welcome) and the last impression (farewell)." }, reading: { ar: "", en: "" }, scenarios: [], examples: [] }
];

// اختبار معايير الفخامة: 20 سؤال مجمّعين من الستة، النجاح 80% أو أكثر. أضف الأسئلة هنا (نفس شكل أسئلة الموديولات).
export const LUXURY_EXAM = { passThreshold: 0.8, questionCount: 20, questions: [] };

// المستوى المتقدم (كارت بورجندي): يُفتح بعد النجاح في اختبار المعايير. بالداخل كارتين: فوربس و LQA.
export const BEYOND_LUXURY = {
  id: "beyond-luxury",
  title: { ar: "ما بعد الفخامة", en: "Beyond Luxury" },
  sub: { ar: "المستوى المتقدم", en: "Advanced level" },
  items: [
    { id: "forbes", logo: "./images/forbes-stars.png", title: { ar: "تميّز فوربس", en: "Forbes Excellence" }, reading: { ar: "", en: "" } },
    { id: "lqa", logo: "./images/lqa.png", title: { ar: "معيار قياس LQA", en: "LQA Benchmark" }, reading: { ar: "", en: "" } }
  ]
};

// صفحة "عن المنصة"
export const ABOUT = {
  intro: { title: { ar: "عن المنصة", en: "About" }, body: { ar: "Well Hosted أكاديمية تدريب للضيافة، هدفها صقل مهاراتك وتطوير مسارك المهني.", en: "Well Hosted is a hospitality training academy built to refine your craft and elevate your career." } },
  inside: { title: { ar: "ماذا ستجد فيها", en: "What's inside" }, items: {
    ar: ["الأقسام الفرعية للمكتب الأمامي.", "المهارات الناعمة.", "معايير الفخامة، ومستوى متقدم: ما بعد الفخامة."],
    en: ["Front Office Sub-departments.", "Soft Skills.", "Luxury Standards, plus an advanced level: Beyond Luxury."] } },
  creator: { title: { ar: "المنشئ", en: "Creator" }, body: { ar: "رأفت شنودة سعيد، مشرف تجربة الضيوف في شيراتون وسانت ريجيس الكويت.", en: "Raafat Shenouda Said, Guest Experience Supervisor at Sheraton & The St. Regis Kuwait." } },
  disclaimer: { title: { ar: "تنبيه", en: "Disclaimer" }, body: { ar: "المحتوى المنسوب إلى Forbes وLQA يعود لأصحابه، والمنصة غير تابعة لهما أو معتمدة منهما. المحتوى للأغراض التدريبية فقط.", en: "Content credited to Forbes and LQA belongs to its owners. This platform is not affiliated with or endorsed by either. Content is for training purposes only." } },
  versionLabel: { ar: "الإصدار", en: "Version" },
  version: "1.0"
};
