/* ==========================================================================
   Bilingual Sample Data for FIXED Society (English + Arabic)
   ========================================================================== */

export const CLUB_DATA = {
  events: [
    {
      id: "web-bootcamp",
      title: "Modern Web Development Bootcamp",
      titleAr: "معسكر تطوير الويب الحديث",
      category: "Workshop",
      categoryAr: "ورشة عمل",
      date: "2026-12-22",
      time: "11:00 AM - 2:00 PM",
      timeAr: "11:00 صباحاً - 2:00 ظهراً",
      location: "IT Building - Lab 3",
      locationAr: "مبنى تكنولوجيا المعلومات - معمل 3",
      seats: 40,
      speaker: "Eng. Karim Hassan",
      speakerAr: "م. كريم حسن",
      summary: "Hands-on session covering responsive HTML5, CSS Grid, and interactive JavaScript.",
      summaryAr: "جلسة تطبيق عملي تغطي HTML5 المتجاوب وCSS Grid وتفاعل JavaScript.",
      description:
        "Learn how to structure semantic web pages, design responsive layouts that look great on both mobile and desktop, and validate forms cleanly using JavaScript and React.",
      descriptionAr:
        "تعلّم كيفية بناء صفحات ويب منظمة وتصميم تخطيطات متجاوبة للموبايل والكمبيوتر والتحقق من الفورمز باستخدام JavaScript وReact.",
      agenda: [
        "11:00 AM - Semantic HTML & Accessibility",
        "12:00 PM - Responsive CSS Flexbox & Grid",
        "01:00 PM - React Components & Form Validation",
        "01:45 PM - Mini Project Q&A"
      ],
      agendaAr: [
        "11:00 صباحاً - هيكلة HTML وإتاحة الاستخدام",
        "12:00 ظهراً - تصميم CSS Flexbox وGrid المتجاوب",
        "01:00 ظهراً - مكونات React والتحقق من الفورمز",
        "01:45 ظهراً - أسئلة ونقاش المشروع المصغر"
      ]
    },
    {
      id: "firebase-cloud-day",
      title: "Firebase & Cloud Databases Day",
      titleAr: "يوم Firebase وقواعد البيانات السحابية",
      category: "Workshop",
      categoryAr: "ورشة عمل",
      date: "2026-12-28",
      time: "12:00 PM - 3:00 PM",
      timeAr: "12:00 ظهراً - 3:00 عصراً",
      location: "Main Auditorium",
      locationAr: "المدرج الرئيسي",
      seats: 60,
      speaker: "Dr. Ashraf Abdelaziz & Club Mentors",
      speakerAr: "د. أشرف عبد العزيز ومرشدي المجتمع",
      summary: "Connect front-end websites to Cloud Firestore and add user login with Firebase Auth.",
      summaryAr: "اربط واجهات المواقع بقاعدة بيانات Cloud Firestore وأضف تسجيل الدخول.",
      description:
        "A practical introduction to serverless backends using Google Firebase. Students will build a real form connected to Cloud Firestore and implement authentication.",
      descriptionAr:
        "مقدمة عملية للخوادم السحابية باستخدام Google Firebase لبناء نماذج مربوطة بـ Cloud Firestore مع المصادقة.",
      agenda: [
        "12:00 PM - Intro to Serverless & Firebase",
        "01:00 PM - Storing Form Submissions in Firestore",
        "02:00 PM - Implementing Login with Firebase Auth"
      ],
      agendaAr: [
        "12:00 ظهراً - مقدمة عن Firebase وServerless",
        "01:00 ظهراً - حفظ بيانات الفورمز في Firestore",
        "02:00 ظهراً - تطبيق تسجيل الدخول بـ Firebase Auth"
      ]
    },
    {
      id: "batu-hackathon",
      title: "BATU Winter Innovation Hackathon",
      titleAr: "هاكاثون الابتكار الشتوي بالجامعة",
      category: "Hackathon",
      categoryAr: "هاكاثون",
      date: "2026-12-10",
      time: "9:00 AM - 6:00 PM",
      timeAr: "9:00 صباحاً - 6:00 مساءً",
      location: "Innovation Hall",
      locationAr: "قاعة الابتكار",
      seats: 80,
      speaker: "Faculty Judging Panel",
      speakerAr: "لجنة تحكيم الكلية",
      summary: "Team up in groups of 3-5 students to build practical campus tech solutions in one day.",
      summaryAr: "كوّن فريقاً من 3 إلى 5 طلاب لبناء حلول تقنية عملية للجامعة في يوم واحد.",
      description:
        "Our flagship annual hackathon! Compete with fellow IT students to design and prototype web applications that solve real challenges at Borg El Arab Technological University.",
      descriptionAr:
        "الهاكاثون السنوي الأبرز! تنافس مع زملائك في قسم تكنولوجيا المعلومات لتصميم وبناء تطبيقات ويب تحل مشكلات واقعية.",
      agenda: [
        "09:00 AM - Opening & Team Check-in",
        "10:00 AM - Coding Sprint Begins",
        "03:30 PM - Final Pitch Presentations",
        "05:30 PM - Awards & Certificates"
      ],
      agendaAr: [
        "09:00 صباحاً - الافتتاح وتسجيل الفرق",
        "10:00 صباحاً - انطلاق ماراثون البرمجة",
        "03:30 عصراً - العروض النهائية أمام اللجنة",
        "05:30 مساءً - توزيع الجوائز والشهادات"
      ]
    },
    {
      id: "cybersecurity-101",
      title: "Web Security & Safe Coding Seminar",
      titleAr: "ندوة أمن الويب والبرمجة الآمنة",
      category: "Seminar",
      categoryAr: "ندوة",
      date: "2027-01-18",
      time: "1:00 PM - 3:00 PM",
      timeAr: "1:00 ظهراً - 3:00 عصراً",
      location: "Lecture Hall B2",
      locationAr: "مدرج B2",
      seats: 50,
      speaker: "Eng. Salma Nabil",
      speakerAr: "م. سلمى نبيل",
      summary: "Discover common web vulnerabilities like XSS and learn how to validate user input safely.",
      summaryAr: "تعرّف على ثغرات الويب الشائعة مثل XSS وكيفية حماية مدخلات المستخدم.",
      description:
        "Understand how attackers target web forms and how developers protect applications using input sanitization, validation, and proper authentication rules.",
      descriptionAr:
        "افهم كيف تستهدف الهجمات نماذج الويب وكيف يحمي المطورون التطبيقات بالتحقق الآمن وقواعد الحماية.",
      agenda: [
        "01:00 PM - Common OWASP Risks",
        "02:00 PM - Secure Validation & Auth Practices",
        "02:40 PM - Live Demo & Q&A"
      ],
      agendaAr: [
        "01:00 ظهراً - أشهر مخاطر OWASP",
        "02:00 ظهراً - أفضل ممارسات التحقق والمصادقة",
        "02:40 ظهراً - تجربة عملية ونقاش"
      ]
    }
  ],

  members: [
    {
      name: "Omar Mahmoud",
      nameAr: "عمر محمود",
      initials: "OM",
      photo: "images/omar-mahmoud.jpeg",
      role: "Club Head",
      roleAr: "رئيس المجتمع (Head)",
      track: "Board",
      trackAr: "الإدارة",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Leads club strategy, coordinates technical workshops, and oversees project teams.",
      bioAr: "يقود استراتيجية المجتمع، وينسق الورش التقنية، ويشرف على فرق المشاريع."
    },
    {
      name: "Hanen Ahmed",
      nameAr: "حنين أحمد",
      initials: "HA",
      role: "Member",
      roleAr: "عضو",
      track: "Web",
      trackAr: "ويب",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Contributes to front-end design, HTML/CSS layouts, and responsive user interfaces.",
      bioAr: "تساهم في تصميم الواجهات الأمامية وتنسيقات HTML/CSS المتجاوبة."
    },
    {
      name: "Farida Essam",
      nameAr: "فريدة عصام",
      initials: "FE",
      role: "Member",
      roleAr: "عضو",
      track: "Web",
      trackAr: "ويب",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Works on React interactivity, form validation, and Firebase data integration.",
      bioAr: "تعمل على تفاعلية React والتحقق من الفورمز والربط مع Firebase."
    },
    {
      name: "Habiba Goda",
      nameAr: "حبيبة جودة",
      initials: "HG",
      role: "Member",
      roleAr: "عضو",
      track: "AI",
      trackAr: "ذكاء اصطناعي",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Participates in Python study jams, data workshops, and technical content prep.",
      bioAr: "تشارك في جلسات دراسة Python وورش البيانات وإعداد المحتوى التقني."
    },
    {
      name: "Kermena Hany",
      nameAr: "كيرمينا هاني",
      initials: "KH",
      role: "Member",
      roleAr: "عضو",
      track: "Security",
      trackAr: "أمن سيبراني",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Focuses on safe coding practices, input validation checks, and campus CTF events.",
      bioAr: "تركز على ممارسات البرمجة الآمنة وفحص المدخلات ومسابقات الأمن السيبراني."
    },
    {
      name: "Aya Roshdy",
      nameAr: "آية رشدي",
      initials: "AR",
      role: "Member",
      roleAr: "عضو",
      track: "Board",
      trackAr: "الإدارة",
      level: "Second Level - IT",
      levelAr: "الفرقة الثانية - IT",
      bio: "Coordinates event registrations, student outreach, and club activity documentation.",
      bioAr: "تنسق تسجيلات الفعاليات والتواصل مع الطلاب وتوثيق أنشطة المجتمع."
    }
  ],

  news: [
    {
      id: "news-1",
      title: "Registration Open for Winter Web Bootcamp",
      titleAr: "فتح باب التسجيل لمعسكر تطوير الويب الشتوي",
      category: "Announcement",
      categoryAr: "إعلان",
      date: "2026-12-12",
      summary: "Seats are now open for Second Level IT students to join our hands-on Web Development I prep bootcamp.",
      summaryAr: "المقاعد متاحة الآن لطلاب الفرقة الثانية للانضمام إلى معسكر تطوير الويب العملي.",
      content:
        "We are excited to announce our upcoming Modern Web Development Bootcamp in Lab 3. Participants will build a multi-page responsive React app and connect forms to Firebase.",
      contentAr:
        "يسعدنا الإعلان عن معسكر تطوير الويب القادم في معمل 3، حيث سيبني المشاركون تطبيق React متعدد الصفحات مربوطاً بـ Firebase."
    },
    {
      id: "news-2",
      title: "FIXED Society Wins 1st Place at Regional Tech Fair",
      titleAr: "فوز FIXED Society بالمركز الأول في المعرض التقني الإقليمي",
      category: "Achievement",
      categoryAr: "إنجاز",
      date: "2026-12-05",
      summary: "Our student web team presented a smart campus attendance portal and earned top honors.",
      summaryAr: "قدّم فريق الويب الطلابي بوابة حضور جامعية ذكية وحصد المركز الأول.",
      content:
        "Members of FIXED Society represented the Faculty of Industrial Technology and Energy and won 1st place for clean UI design and real-time cloud synchronization.",
      contentAr:
        "مثّل أعضاء FIXED Society كلية تكنولوجيا الصناعة والطاقة وفازوا بالمركز الأول لتصميم الواجهة والمزامنة السحابية الفورية."
    },
    {
      id: "news-3",
      title: "Recap: Git & GitHub Collaboration Workshop",
      titleAr: "ملخص: ورشة العمل الجماعي باستخدام Git وGitHub",
      category: "Recap",
      categoryAr: "ملخص",
      date: "2026-11-26",
      summary: "Over 55 students learned branching, pull requests, and team workflows for university projects.",
      summaryAr: "تعلّم أكثر من 55 طالباً الفروع وطلبات الدمج وإدارة مشاريع الفرق الجامعية.",
      content:
        "Thank you to everyone who attended our Git & GitHub session! Slides and cheat sheets have been shared with all registered club members.",
      contentAr:
        "شكراً لكل من حضر جلسة Git وGitHub! تم مشاركة العرض التقديمي والملخصات مع جميع الأعضاء المسجلين."
    },
    {
      id: "news-4",
      title: "Call for Volunteer Mentors for Spring Semester",
      titleAr: "دعوة للمتطوعين كمرشدين للفصل الدراسي القادم",
      category: "Announcement",
      categoryAr: "إعلان",
      date: "2026-11-18",
      summary: "Passionate about web design, UI/UX, or React? Apply to mentor incoming first-year students.",
      summaryAr: "شغوف بتصميم الويب أو React؟ قدّم للمساعدة في إرشاد طلاب الفرقة الأولى.",
      content:
        "Mentors help run weekly office hours and review student code. Reach out through our Contact page to volunteer.",
      contentAr:
        "يساعد المرشدون في الساعات المكتبية الأسبوعية ومراجعة أكواد الطلاب. تواصل معنا من صفحة التواصل للتطوع."
    }
  ],

  gallery: [
    {
      title: "Web Bootcamp Lab Session",
      titleAr: "جلسة معمل معسكر الويب",
      category: "Workshops",
      categoryAr: "ورش عمل",
      date: "November 2026",
      dateAr: "نوفمبر 2026",
      image: "images/gallery-bootcamp.svg",
      caption: "Students building responsive grid layouts during our Saturday lab workshop.",
      captionAr: "الطلاب يصممون تخطيطات شبكية متجاوبة خلال ورشة العمل الأسبوعية."
    },
    {
      title: "Hackathon Pitch Night",
      titleAr: "ليلة عروض الهاكاثون",
      category: "Competitions",
      categoryAr: "مسابقات",
      date: "October 2026",
      dateAr: "أكتوبر 2026",
      image: "images/gallery-hackathon.svg",
      caption: "Teams presenting live prototypes to faculty judges in Innovation Hall.",
      captionAr: "الفرق تقدم نماذج تطبيقية حية أمام لجنة تحكيم الكلية في قاعة الابتكار."
    },
    {
      title: "Club Orientation Day",
      titleAr: "يوم التوجيه التعريفي للمجتمع",
      category: "Community",
      categoryAr: "المجتمع",
      date: "September 2026",
      dateAr: "سبتمبر 2026",
      image: "images/gallery-orientation.svg",
      caption: "Welcoming new IT students at the Faculty of Industrial Technology and Energy.",
      captionAr: "استقبال طلاب تكنولوجيا المعلومات الجدد بكلية تكنولوجيا الصناعة والطاقة."
    },
    {
      title: "Firebase Study Jam",
      titleAr: "جلسة دراسة Firebase السحابية",
      category: "Workshops",
      categoryAr: "ورش عمل",
      date: "November 2026",
      dateAr: "نوفمبر 2026",
      image: "images/gallery-firebase.svg",
      caption: "Connecting web projects to Firestore and Firebase Authentication.",
      captionAr: "ربط مشاريع الويب بقاعدة بيانات Firestore ونظام مصادقة Firebase."
    },
    {
      title: "Regional Tech Fair Award",
      titleAr: "جائزة المعرض التقني الإقليمي",
      category: "Competitions",
      categoryAr: "مسابقات",
      date: "December 2026",
      dateAr: "ديسمبر 2026",
      image: "images/gallery-award.svg",
      caption: "Celebrating our club team winning first place in the student web showcase.",
      captionAr: "الاحتفال بفوز فريق المجتمع بالمركز الأول في عرض مشاريع الويب الطلابية."
    },
    {
      title: "Weekly Code Review Circle",
      titleAr: "حلقة مراجعة الأكواد الأسبوعية",
      category: "Community",
      categoryAr: "المجتمع",
      date: "December 2026",
      dateAr: "ديسمبر 2026",
      image: "images/gallery-codereview.svg",
      caption: "Peer-to-peer HTML, CSS, JavaScript, and React code reviews before final exams.",
      captionAr: "مراجعة جماعية لأكواد HTML وCSS وJavaScript وReact قبل الاختبارات النهائية."
    }
  ],

  faqs: [
    {
      q: "Who can join FIXED Society?",
      qAr: "مين يقدر ينضم لمجتمع FIXED Society؟",
      a: "All students at Borg El Arab Technological University, especially in the Information Technology Department, are welcome to join our events and tracks.",
      aAr: "جميع طلاب جامعة برج العرب التكنولوجية، وخصوصاً طلاب قسم تكنولوجيا المعلومات، مرحب بهم في كل الفعاليات والمسارات."
    },
    {
      q: "Is there any fee to attend workshops or hackathons?",
      qAr: "هل في أي رسوم لحضور الورش أو الهاكاثونات؟",
      a: "No! All club workshops, seminars, and campus hackathons are 100% free for university students.",
      aAr: "لا! جميع الورش والندوات وهاكاثونات الجامعة مجانية 100% لطلاب الجامعة."
    },
    {
      q: "How do I register for an upcoming event?",
      qAr: "إزاي أسجّل في فعالية قادمة؟",
      a: "Go to the Events page, choose the event you want, and click 'Register' — or go directly to the Registration page and submit your details.",
      aAr: "ادخل على صفحة الفعاليات، اختر الفعالية واضغط 'تسجيل' — أو ادخل مباشرة على صفحة التسجيل وأرسل بياناتك."
    },
    {
      q: "Do I need prior coding experience?",
      qAr: "هل أحتاج خبرة برمجية مسبقة؟",
      a: "Not at all. We offer beginner-friendly tracks starting from basic HTML & CSS up to JavaScript, React, and Firebase cloud apps.",
      aAr: "إطلاقاً. بنوفر مسارات مناسبة للمبتدئين بتبدأ من أساسيات HTML وCSS لحد JavaScript وReact وتطبيقات Firebase."
    },
    {
      q: "How is my form data stored?",
      qAr: "إزاي بتتحفظ بيانات التسجيل والرسائل؟",
      a: "Registrations and contact messages are saved in Google Cloud Firestore, and members sign in using their registered email and Student ID.",
      aAr: "يتم حفظ التسجيلات ورسائل التواصل في قاعدة بيانات Google Cloud Firestore، ويسجل الأعضاء الدخول بإيميلهم ورقم الطالب."
    }
  ]
};
