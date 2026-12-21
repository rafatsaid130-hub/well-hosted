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
    tagline: "أكاديمية تدريب الضيافة", examLbl: "اختبار المعايير", profSum: "ملخص الإنجازات", modsDone: "الموديولات المكتملة", skillsDone: "المهارات المكتملة", examBest: "أفضل نتيجة في اختبار المعايير", prefDept: "القسم المفضّل", prefSkills: "المهارات المفضّلة", none: "غير محدد", clrPrefs: "حذف التفضيلات", clrAsk: "حذف القسم والمهارات المفضّلة؟ تقدّمك لن يتأثر.", backup: "النسخة الاحتياطية", backupNote: "انقل تقدّمك إلى جهاز آخر عبر ملف نسخة احتياطية.", exportP: "تصدير التقدّم", importP: "استيراد التقدّم", impOk: "تم استيراد التقدّم.", impBad: "الملف غير صالح.", impAsk: "سيستبدل الاستيراد تقدّمك الحالي. هل تريد المتابعة؟", lvlLbl: "مستوى الخبرة", lvlPh: "اختر مستوى خبرتك", lvlReq: "من فضلك اختر مستوى خبرتك للمتابعة.", warnDept: "من فضلك اختر قسماً للمتابعة، أو اضغط تخطي.", warnSkills: "من فضلك اختر مهارة واحدة على الأقل للمتابعة، أو اضغط تخطي.", start: "ابدأ", cont: "متابعة", skip: "تخطي", namePh: "اكتب اسمك هنا",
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
    tagline: "Hospitality Training Academy", examLbl: "Standards exam", profSum: "Achievements", modsDone: "Modules completed", skillsDone: "Skills completed", examBest: "Best standards exam score", prefDept: "Preferred department", prefSkills: "Preferred skills", none: "Not set", clrPrefs: "Clear preferences", clrAsk: "Clear your preferred department and skills? Your progress won't be affected.", backup: "Backup", backupNote: "Move your progress to another device with a backup file.", exportP: "Export progress", importP: "Import progress", impOk: "Progress imported.", impBad: "Invalid file.", impAsk: "Importing will replace your current progress. Continue?", lvlLbl: "Experience level", lvlPh: "Select your experience level", lvlReq: "Please select your experience level to continue.", warnDept: "Please select a department to continue, or press Skip.", warnSkills: "Please select at least one skill to continue, or press Skip.", start: "Start", cont: "Continue", skip: "Skip", namePh: "Enter your name",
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
  { id: "active-listening", durationMinutes: 6, title: { ar: "الاستماع الفعّال", en: "Active Listening" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "conflict-resolution", durationMinutes: 6, title: { ar: "احتواء الغضب وحل الخلافات", en: "Conflict Resolution & De-escalation" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "problem-solving", durationMinutes: 6, title: { ar: "حل المشكلات واتخاذ القرار", en: "Problem Solving & Decision Making" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "time-management", durationMinutes: 6, title: { ar: "إدارة الوقت وتحديد الأولويات", en: "Time Management & Prioritization" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "teamwork-communication", durationMinutes: 6, title: { ar: "العمل الجماعي والتواصل بين الأقسام", en: "Teamwork & Inter-departmental Communication" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "adaptability-composure", durationMinutes: 6, title: { ar: "المرونة والهدوء تحت الضغط", en: "Adaptability & Composure Under Pressure" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "clear-communication", durationMinutes: 5, title: { ar: "التواصل الواضح والمنظّم", en: "Clear & Structured Communication" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "cultural-awareness", durationMinutes: 6, title: { ar: "الوعي الثقافي واحترام التنوع", en: "Cultural Awareness & Respect" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "ownership-accountability", durationMinutes: 6, title: { ar: "تحمّل المسؤولية والمتابعة", en: "Ownership & Accountability" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } },
  { id: "negotiation-expectations", durationMinutes: 6, title: { ar: "التفاوض وضبط التوقعات", en: "Negotiation & Expectation Setting" }, content: { ar: "", en: "" }, quiz: { passThreshold: 0.6, questions: [] } }
];

export const LUXURY_STANDARDS = [
  { id: "graciousness", durationMinutes: 4, title: { ar: "اللباقة والإتيكيت والانطباع الأول", en: "Graciousness & Courtesy" }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  {
    id: "personalization",
    durationMinutes: 5,
    title: { ar: "التخصيص والتوقّع", en: "Personalization & Anticipation" },
    note: { ar: "تشمل تجاوز توقعات الضيف (Exceed Guest Expectations).", en: "Includes exceeding guest expectations." },
    reading: { ar: "", en: "" },
    scenarios: [],
    examples: []
  },
  { id: "efficiency", durationMinutes: 4, title: { ar: "الكفاءة وسلاسة الخدمة", en: "Efficiency & Seamlessness" }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "appearance", durationMinutes: 3, title: { ar: "المظهر والحضور", en: "Staff Appearance & Presence" }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  { id: "product-detail", durationMinutes: 4, title: { ar: "جودة المكان والنظافة والانتباه للتفاصيل", en: "Product, Cleanliness & Attention to Detail" }, reading: { ar: "", en: "" }, scenarios: [], examples: [] },
  {
    id: "warmth-discretion",
    durationMinutes: 5,
    title: { ar: "الدفء العاطفي والخصوصية", en: "Emotional Warmth & Discretion" },
    note: { ar: "تشمل الذكاء العاطفي والتعاطف.", en: "Includes Emotional Intelligence and Empathy." },
    reading: { ar: "", en: "" },
    scenarios: [],
    examples: []
  }
];

// اختبار معايير الفخامة: 20 سؤال مجمّعين من الستة، النجاح 80% أو أكثر. أضف الأسئلة هنا (نفس شكل أسئلة الموديولات).
export const LUXURY_EXAM = { passThreshold: 0.8, questionCount: 20, questions: [] };

// المستوى المتقدم (كارت بورجندي): يُفتح بعد النجاح في اختبار المعايير. بالداخل كارتين: فوربس و LQA.
export const BEYOND_LUXURY = {
  id: "beyond-luxury",
  title: { ar: "ما بعد الفخامة", en: "Beyond Luxury" },
  sub: { ar: "المستوى المتقدم", en: "Advanced level" },
  items: [
    { id: "forbes", icon: "star", title: { ar: "معايير فوربس", en: "Forbes Standards" }, reading: { ar: "", en: "" } },
    { id: "lqa", icon: "shield", title: { ar: "معايير LQA", en: "LQA Standards" }, reading: { ar: "", en: "" } }
  ]
};
