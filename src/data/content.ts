export type Locale = 'en' | 'ar';
export type ThemeMode = 'light' | 'dark';
export type RadarFilter = 'all' | 'high-match' | 'remote' | 'mena';
export type StudioMode = 'fact-only' | 'balanced' | 'ats-boost';
export type BulletDecision = 'pending' | 'accepted' | 'kept';
export type PdfTemplate = 'swiss' | 'executive' | 'modern';

export interface RadarJob {
  id: string;
  title: { en: string; ar: string };
  company: string;
  logoMark: 'meta' | 'google' | 'microsoft' | 'linear' | 'paymob' | 'careem';
  location: { en: string; ar: string };
  salary: string;
  source: string;
  postedAgo: { en: string; ar: string };
  match: number;
  isRemote: boolean;
  isMena: boolean;
  isTopSignal?: boolean;
  defaultSaved?: boolean;
}

export interface StudioBulletVariant {
  tailoredPrefix: { en: string; ar: string };
  highlightOne: { en: string; ar: string };
  tailoredMiddle: { en: string; ar: string };
  highlightTwo: { en: string; ar: string };
  tailoredSuffix: { en: string; ar: string };
  annotationNote: { en: string; ar: string };
  matchDelta: number;
}

export interface StudioBullet {
  id: string;
  roleTitle: { en: string; ar: string };
  period: { en: string; ar: string };
  original: { en: string; ar: string };
  variants: Record<StudioMode, StudioBulletVariant>;
}

export interface MissingSkillChip {
  id: string;
  label: string;
  skillsBoost: number;
  roleFitBoost: number;
}

export interface VoiceCueItem {
  id: string;
  label: { en: string; ar: string };
  quote: { en: string; ar: string };
  appliedNote: { en: string; ar: string };
}

export interface PipelineStageItem {
  id: 'saved' | 'applied' | 'interview' | 'offer';
  label: { en: string; ar: string };
  role: { en: string; ar: string };
  company: string;
  timestamp: { en: string; ar: string };
  detail: { en: string; ar: string };
  telegramMatch?: number;
  telegramContext: { en: string; ar: string };
  telegramBody: { en: string; ar: string };
  telegramTime: string;
}

export interface JobSourceChannel {
  name: string;
  region: 'global' | 'mena';
  status: 'live' | 'planned';
}

export const JOB_SOURCES: JobSourceChannel[] = [
  { name: 'Greenhouse', region: 'global', status: 'live' },
  { name: 'Lever', region: 'global', status: 'live' },
  { name: 'RemoteOK', region: 'global', status: 'live' },
  { name: 'Remotive', region: 'global', status: 'live' },
  { name: 'Arbeitnow', region: 'global', status: 'live' },
  { name: 'Wuzzuf', region: 'mena', status: 'planned' },
  { name: 'Bayt', region: 'mena', status: 'planned' },
  { name: 'NaukriGulf', region: 'mena', status: 'planned' },
  { name: 'GulfTalent', region: 'mena', status: 'planned' },
  { name: 'Reed', region: 'mena', status: 'planned' },
  { name: 'Dubizzle', region: 'mena', status: 'planned' },
  { name: 'LinkedIn', region: 'global', status: 'planned' },
  { name: 'Indeed', region: 'global', status: 'planned' },
  { name: 'Glassdoor', region: 'global', status: 'planned' },
];

export const RADAR_JOBS: RadarJob[] = [
  {
    id: 'meta-fe',
    title: { en: 'Senior Frontend Engineer', ar: 'مهندس واجهات أمامية أول' },
    company: 'Meta',
    logoMark: 'meta',
    location: { en: 'Remote', ar: 'عن بعد' },
    salary: '$180k–$220k',
    source: 'Greenhouse',
    postedAgo: { en: '2m ago', ar: 'منذ دقيقتين' },
    match: 98,
    isRemote: true,
    isMena: false,
    isTopSignal: true,
    defaultSaved: true,
  },
  {
    id: 'google-swe',
    title: { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    company: 'Google',
    logoMark: 'google',
    location: { en: 'Remote', ar: 'عن بعد' },
    salary: '$150k–$180k',
    source: 'LinkedIn',
    postedAgo: { en: '3h ago', ar: 'منذ 3 ساعات' },
    match: 94,
    isRemote: true,
    isMena: false,
    defaultSaved: true,
  },
  {
    id: 'msft-principal',
    title: { en: 'Principal Software Engineer', ar: 'مهندس برمجيات رئيسي' },
    company: 'Microsoft',
    logoMark: 'microsoft',
    location: { en: 'Cairo · Hybrid', ar: 'القاهرة · هجين' },
    salary: '$170k–$210k',
    source: 'Indeed',
    postedAgo: { en: '4h ago', ar: 'منذ 4 ساعات' },
    match: 91,
    isRemote: false,
    isMena: true,
    defaultSaved: false,
  },
  {
    id: 'linear-staff',
    title: { en: 'Staff Product Engineer', ar: 'مهندس منتجات أول' },
    company: 'Linear',
    logoMark: 'linear',
    location: { en: 'Remote', ar: 'عن بعد' },
    salary: '$165k–$195k',
    source: 'RemoteOK',
    postedAgo: { en: '5h ago', ar: 'منذ 5 ساعات' },
    match: 95,
    isRemote: true,
    isMena: false,
    defaultSaved: false,
  },
  {
    id: 'paymob-lead',
    title: { en: 'Principal Frontend Lead', ar: 'قائد هندسة الواجهات الأمامية' },
    company: 'Paymob',
    logoMark: 'paymob',
    location: { en: 'Cairo · Hybrid', ar: 'القاهرة · هجين' },
    salary: '$75k–$95k',
    source: 'Wuzzuf',
    postedAgo: { en: '6h ago', ar: 'منذ 6 ساعات' },
    match: 88,
    isRemote: false,
    isMena: true,
    defaultSaved: false,
  },
  {
    id: 'careem-staff',
    title: { en: 'Staff Design Systems Engineer', ar: 'مهندس أنظمة تصميم أول' },
    company: 'Careem',
    logoMark: 'careem',
    location: { en: 'Dubai · Remote MENA', ar: 'دبي · عن بعد (الخليج)' },
    salary: '$125k–$150k',
    source: 'GulfTalent',
    postedAgo: { en: '8h ago', ar: 'منذ 8 ساعات' },
    match: 93,
    isRemote: true,
    isMena: true,
    defaultSaved: false,
  },
];

export const STUDIO_BULLETS: StudioBullet[] = [
  {
    id: 'nilepay',
    roleTitle: {
      en: 'Lead Frontend Engineer · NilePay Fintech',
      ar: 'قائد هندسة الواجهات الأمامية · نايل باي للتقنية المالية',
    },
    period: { en: '2022–Present', ar: '2022–الآن' },
    original: {
      en: 'Built React checkout dashboards and fixed REST API bugs',
      ar: 'بناء لوحات دفع بـ React وإصلاح أخطاء واجهات REST API',
    },
    variants: {
      'fact-only': {
        tailoredPrefix: {
          en: 'Maintained and refactored ',
          ar: 'طورت وأعدت هيكلة ',
        },
        highlightOne: {
          en: 'React & TypeScript',
          ar: 'React و TypeScript',
        },
        tailoredMiddle: {
          en: ' checkout dashboards and resolved ',
          ar: ' للوحات الدفع وعالجت استقرار ',
        },
        highlightTwo: {
          en: 'REST API caching',
          ar: 'تخزين REST API المؤقت',
        },
        tailoredSuffix: {
          en: ' reliability issues across production payment flows.',
          ar: ' عبر تدفقات الدفع الإنتاجية.',
        },
        annotationNote: {
          en: 'Tightened engineering verbs without adding new metrics',
          ar: 'صياغة هندسية أدق دون إضافة أرقام جديدة',
        },
        matchDelta: 7,
      },
      balanced: {
        tailoredPrefix: {
          en: 'Architected ',
          ar: 'صممت معمارية ',
        },
        highlightOne: {
          en: 'React & TypeScript',
          ar: 'React و TypeScript',
        },
        tailoredMiddle: {
          en: ' checkout flows with ',
          ar: ' لتدفقات الدفع مع ',
        },
        highlightTwo: {
          en: 'GraphQL caching',
          ar: 'تخزين GraphQL المؤقت',
        },
        tailoredSuffix: {
          en: ' and strict accessibility, cutting P95 latency by 38% across 180k MAU.',
          ar: ' ومعايير إتاحة صارمة، مما خفض زمن استجابة P95 بنسبة 38% لأكثر من 180 ألف مستخدم نشط.',
        },
        annotationNote: {
          en: 'Quantified checkout impact from verified baseline',
          ar: 'إبراز أثر الدفع الرقمي من سجل خبرتك الموثق',
        },
        matchDelta: 14,
      },
      'ats-boost': {
        tailoredPrefix: {
          en: 'Led end-to-end ',
          ar: 'قدت تطوير ',
        },
        highlightOne: {
          en: 'React, TypeScript & GraphQL',
          ar: 'React و TypeScript و GraphQL',
        },
        tailoredMiddle: {
          en: ' checkout architecture with ',
          ar: ' لمعمارية الدفع مع ',
        },
        highlightTwo: {
          en: 'WCAG AA & P95 telemetry',
          ar: 'معايير WCAG AA وقياس P95',
        },
        tailoredSuffix: {
          en: ', cutting checkout latency by 38% across 180k monthly active fintech users.',
          ar: '، مما قلص زمن الاستجابة بنسبة 38% لأكثر من 180 ألف مستخدم شهري للتقنية المالية.',
        },
        annotationNote: {
          en: 'Exact ATS keyword alignment for Meta Frontend rubric',
          ar: 'مواءمة دقيقة لكلمات ATS المفتاحية لدور Meta',
        },
        matchDelta: 16,
      },
    },
  },
  {
    id: 'qalam',
    roleTitle: {
      en: 'Senior Frontend Engineer · Qalam Workspace',
      ar: 'مهندس واجهات أمامية أول · قلم وورك سبيس',
    },
    period: { en: '2020–2022', ar: '2020–2022' },
    original: {
      en: 'Maintained frontend release pipelines and component styles',
      ar: 'صيانة مسارات إطلاق الواجهات الأمامية وأنماط المكونات',
    },
    variants: {
      'fact-only': {
        tailoredPrefix: {
          en: 'Maintained ',
          ar: 'أدرت ',
        },
        highlightOne: {
          en: 'CI/CD release pipelines',
          ar: 'مسارات إطلاق CI/CD',
        },
        tailoredMiddle: {
          en: ' and standardized shared ',
          ar: 'ووحدت ',
        },
        highlightTwo: {
          en: 'bilingual UI tokens',
          ar: 'رموز الواجهة ثنائية اللغة',
        },
        tailoredSuffix: {
          en: ' for RTL Arabic and LTR English web products.',
          ar: ' لمنتجات الويب باللغتين العربية والإنجليزية.',
        },
        annotationNote: {
          en: 'Clarified RTL/LTR ownership from your baseline',
          ar: 'توضيح ملكية دعم العربية والإنجليزية من سيرتك الأساسية',
        },
        matchDelta: 5,
      },
      balanced: {
        tailoredPrefix: {
          en: 'Automated ',
          ar: 'أتمتت ',
        },
        highlightOne: {
          en: 'CI/CD visual checks',
          ar: 'فحوصات CI/CD البصرية',
        },
        tailoredMiddle: {
          en: ' and built a unified ',
          ar: 'وبنيت ',
        },
        highlightTwo: {
          en: 'bilingual design token kit',
          ar: 'حزمة رموز تصميم ثنائية اللغة',
        },
        tailoredSuffix: {
          en: ', cutting production JS bundle weight by 29%.',
          ar: '، مما خفض حجم حزمة JavaScript الإنتاجية بنسبة 29%.',
        },
        annotationNote: {
          en: 'Added design system & bundle metrics',
          ar: 'إضافة مؤشرات نظام التصميم وتقليص الحزمة',
        },
        matchDelta: 9,
      },
      'ats-boost': {
        tailoredPrefix: {
          en: 'Engineered ',
          ar: 'هندست ',
        },
        highlightOne: {
          en: 'CI/CD visual regression & Design Systems',
          ar: 'اختبارات CI/CD البصرية وأنظمة التصميم',
        },
        tailoredMiddle: {
          en: ' with RTL/LTR ',
          ar: 'مع ',
        },
        highlightTwo: {
          en: 'Design Tokens & Tree-Shaking',
          ar: 'رموز التصميم وتحسين الحزم',
        },
        tailoredSuffix: {
          en: ', cutting JS bundle weight by 29% and onboarding time across 4 squads.',
          ar: '، مما خفض وزن الحزمة 29% وسرع دمج 4 فرق هندسية.',
        },
        annotationNote: {
          en: 'Surfaced Design Systems & bundle optimization keywords',
          ar: 'إبراز مصطلحات أنظمة التصميم وتحسين الأداء لـ ATS',
        },
        matchDelta: 11,
      },
    },
  },
];

export const MISSING_SKILLS: MissingSkillChip[] = [
  { id: 'graphql-fed', label: 'GraphQL Federation', skillsBoost: 1, roleFitBoost: 1 },
  { id: 'design-sys', label: 'Design Systems', skillsBoost: 1, roleFitBoost: 0 },
  { id: 'web-vitals', label: 'Core Web Vitals', skillsBoost: 0, roleFitBoost: 1 },
];

export const VOICE_CUES: VoiceCueItem[] = [
  {
    id: 'quantify',
    label: { en: 'Quantify impact', ar: 'أبرز الأثر الرقمي' },
    quote: {
      en: '“Quantify checkout latency across 180k monthly active users and tighten executive phrasing.”',
      ar: '«أبرز تحسن زمن استجابة الدفع لأكثر من 180 ألف مستخدم شهريا، واجعل الصياغة أكثر إيجازا.»',
    },
    appliedNote: {
      en: 'Applied to NilePay bullet · P95 latency metric verified from baseline',
      ar: 'تم التطبيق على فقرة نايل باي · تم التحقق من مؤشر P95 من سيرتك الأساسية',
    },
  },
  {
    id: 'tighten',
    label: { en: 'Tighten phrasing', ar: 'اختصر الصياغة' },
    quote: {
      en: '“Cut filler adjectives from my Qalam Workspace role and keep it under two crisp lines.”',
      ar: '«احذف العبارات الإنشائية من خبرتي في قلم وورك سبيس، واجعلها في سطرين محكمين.»',
    },
    appliedNote: {
      en: 'Condensed 34 words to 19 words · Zero facts altered',
      ar: 'تم تقليص 34 كلمة إلى 19 كلمة · دون تعديل أي حقيقة',
    },
  },
  {
    id: 'architecture',
    label: { en: 'Highlight architecture', ar: 'ركز على المعمارية' },
    quote: {
      en: '“Emphasize GraphQL caching and component token architecture for the Meta frontend rubric.”',
      ar: '«سلط الضوء على التخزين المؤقت بـ GraphQL ومعمارية رموز المكونات لملاءمة دور Meta.»',
    },
    appliedNote: {
      en: 'Elevated architecture keywords · ATS rubric match +4%',
      ar: 'تم إبراز مصطلحات المعمارية · زيادة تطابق ATS بمقدار 4%',
    },
  },
  {
    id: 'offline',
    label: { en: 'Emphasize offline sync', ar: 'أبرز المزامنة المحلية' },
    quote: {
      en: '“Note our resilient local queue and bilingual RTL layout support for Cairo fintech terminals.”',
      ar: '«أضف إشارة إلى طابور المزامنة المحلي ودعم واجهات RTL لتطبيقات التقنية المالية بالقاهرة.»',
    },
    appliedNote: {
      en: 'Added verified offline-queue context from 2023 project archive',
      ar: 'تمت إضافة سياق المزامنة المحلية الموثق من أرشيف مشاريع 2023',
    },
  },
];

export const COVER_LETTER_TONES: {
  id: string;
  en: string;
  ar: string;
  sampleEn: string;
  sampleAr: string;
}[] = [
  {
    id: 'classic',
    en: 'Classic',
    ar: 'كلاسيكي',
    sampleEn:
      'Over four years leading React and TypeScript checkout systems at NilePay, I reduced P95 latency by 38% across 180k MAU while uniting bilingual design tokens.',
    sampleAr:
      'خلال أربع سنوات في قيادة أنظمة الدفع بـ React و TypeScript في نايل باي، خفضت زمن استجابة P95 بنسبة 38% لأكثر من 180 ألف مستخدم مع توحيد رموز التصميم.',
  },
  {
    id: 'concise',
    en: 'Concise',
    ar: 'موجز',
    sampleEn:
      'Senior Product Engineer (React, TypeScript, GraphQL). Cut P95 latency 38% at 180k MAU and bundle size 29%. Ready to contribute remotely.',
    sampleAr:
      'مهندس برمجيات أول (React و TypeScript و GraphQL). خفضت زمن P95 بنسبة 38% وحجم الحزمة 29%. جاهز للانضمام عن بعد.',
  },
  {
    id: 'bullet',
    en: 'Bullet',
    ar: 'نقاط مركزة',
    sampleEn:
      '• Checkout latency cut 38% across 180k MAU via GraphQL caching. • Production JS bundle trimmed 29% across 4 bilingual product squads.',
    sampleAr:
      '• خفض زمن الدفع 38% لأكثر من 180 ألف مستخدم عبر GraphQL. • تقليص حزمة JavaScript الإنتاجية بنسبة 29% عبر 4 فرق ثنائية اللغة.',
  },
  {
    id: 'impact',
    en: 'Impact',
    ar: 'تأثير وإنجاز',
    sampleEn:
      'By instrumenting P95 checkout telemetry and GraphQL normalized caching, our squad improved conversion stability across 180k active monthly accounts.',
    sampleAr:
      'من خلال قياس P95 ومعدلات التخزين المؤقت في GraphQL، رفع فريقنا استقرار إتمام الدفع عبر أكثر من 180 ألف حساب شهري نشط.',
  },
  {
    id: 'leadership',
    en: 'Leadership',
    ar: 'قيادي',
    sampleEn:
      'I partner with product and design leads to establish shared token systems and visual CI checks—accelerating onboarding across 4 frontend squads.',
    sampleAr:
      'أعمل مع قيادات المنتج والتصميم لترسيخ أنظمة رموز موحدة وفحوصات CI بصرية، مما سرع دمج 4 فرق هندسية.',
  },
  {
    id: 'tech',
    en: 'Tech',
    ar: 'تقني',
    sampleEn:
      'My engineering focus centers on GraphQL cache invalidation, strict TypeScript architectures, WCAG AA compliance, and deterministic bundle tree-shaking.',
    sampleAr:
      'يرتكز عملي الهندسي على التخزين المؤقت في GraphQL ومعمارية TypeScript الصارمة ومعايير WCAG AA وتقليص حزم JS.',
  },
  {
    id: 'warm',
    en: 'Warm',
    ar: 'ودي',
    sampleEn:
      'I have admired Meta’s frontend craft for years and would love to bring my bilingual design systems and checkout performance experience to the team.',
    sampleAr:
      'أتابع بإعجاب دقة هندسة الواجهات في Meta، ويسعدني نقل خبرتي في أنظمة التصميم ثنائية اللغة وأداء الدفع إلى فريقكم.',
  },
];

export const PIPELINE_STAGES: PipelineStageItem[] = [
  {
    id: 'saved',
    label: { en: 'Saved', ar: 'محفوظ' },
    role: { en: 'Staff Product Engineer', ar: 'مهندس منتجات أول' },
    company: 'Linear',
    timestamp: { en: 'Today · 09:14', ar: 'اليوم · 09:14' },
    detail: { en: '95% Match · Tailored CV queued', ar: 'تطابق 95% · السيرة المخصصة جاهزة' },
    telegramMatch: 95,
    telegramContext: { en: 'RemoteOK', ar: 'RemoteOK' },
    telegramBody: {
      en: 'Staff Product Engineer at Linear (Remote · $165k–$195k) saved to your morning brief.',
      ar: 'تم حفظ وظيفة Staff Product Engineer لدى Linear (عن بعد · $165k–$195k) في موجزك الصباحي.',
    },
    telegramTime: '09:14',
  },
  {
    id: 'applied',
    label: { en: 'Applied', ar: 'تم التقديم' },
    role: { en: 'Senior Frontend Engineer', ar: 'مهندس واجهات أمامية أول' },
    company: 'Meta',
    timestamp: { en: 'Yesterday · 18:40', ar: 'أمس · 18:40' },
    detail: { en: '96% ATS PDF exported · Greenhouse', ar: 'تم تصدير PDF بنسبة 96% ATS · Greenhouse' },
    telegramMatch: 98,
    telegramContext: { en: 'Greenhouse', ar: 'Greenhouse' },
    telegramBody: {
      en: 'Senior Frontend Engineer at Meta (Remote · $180k–$220k) cleared your 90% threshold.',
      ar: 'وظيفة Senior Frontend Engineer لدى Meta (عن بعد · $180k–$220k) تجاوزت عتبة 90%.',
    },
    telegramTime: '09:02',
  },
  {
    id: 'interview',
    label: { en: 'Interview', ar: 'مقابلة' },
    role: { en: 'Staff Design Systems Engineer', ar: 'مهندس أنظمة تصميم أول' },
    company: 'Careem',
    timestamp: { en: 'Tue · 14:00 EET', ar: 'الثلاثاء · 14:00 بتوقيت القاهرة' },
    detail: { en: 'Round 2 · Architecture deep-dive', ar: 'الجولة الثانية · نقاش المعمارية' },
    telegramMatch: 93,
    telegramContext: { en: 'Interview Prep', ar: 'تحضير المقابلة' },
    telegramBody: {
      en: 'Careem Round 2 starts tomorrow at 14:00 EET. Verified architecture talking points ready.',
      ar: 'تبدأ الجولة الثانية مع Careem غدا الساعة 14:00 بتوقيت القاهرة. نقاط المعمارية الموثقة جاهزة.',
    },
    telegramTime: '14:00',
  },
  {
    id: 'offer',
    label: { en: 'Offer', ar: 'عرض عمل' },
    role: { en: 'Principal Frontend Lead', ar: 'قائد هندسة الواجهات الأمامية' },
    company: 'Paymob',
    timestamp: { en: 'Last week', ar: 'الأسبوع الماضي' },
    detail: { en: 'Base + Equity breakdown archived', ar: 'تم حفظ تفاصيل الراتب والحصص' },
    telegramContext: { en: 'Offer Logged · Cairo Hybrid', ar: 'عرض موثق · القاهرة هجين' },
    telegramBody: {
      en: 'Paymob Principal Frontend Lead offer archived privately in your local career ledger.',
      ar: 'تم حفظ تفاصيل عرض Principal Frontend Lead من Paymob بخصوصية في سجلك المحلي.',
    },
    telegramTime: '17:25',
  },
];

export const UI_COPY = {
  en: {
    brandSubtitle: 'Career Intelligence',
    nav: {
      radar: 'Radar',
      studio: 'CV Studio',
      voicePdf: 'Features',
      privacy: 'Privacy',
    },
    header: {
      downloadAndroid: 'Android Release',
      switchThemeLight: 'Switch to Warm Charcoal',
      switchThemeDark: 'Switch to Warm Ivory',
      switchLang: 'Switch language to Arabic',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      latestReleasePrefix: 'Release Track:',
      headline: 'Signal, Not Noise. Your daily career dispatch.',
      headlineLines: ['Signal, Not Noise.', 'Your daily career dispatch.'],
      subcopy:
        '5 live ATS & remote feeds updated every 6 hours plus planned MENA adapters, on-device PDF/DOCX Master CV parsing, Gemini Flash tailoring with zero fabrication, and private A4 ATS PDF export.',
      primaryCta: 'Android Release Status',
      secondaryCta: 'Try Interactive Desk',
      trustItems: ['Free to start', 'Zero Ads', 'Android · iOS Coming Soon'],
      radarGreetingPrefix: 'Good Morning,',
      radarUser: 'Omar',
      radarMeta: 'matched roles · Updated 2m ago',
      sourcesCount: '5 Live + MENA Roadmap',
      filters: {
        all: 'All',
        'high-match': '90%+ Match',
        remote: 'Remote',
        mena: 'Egypt & MENA',
      },
      topSignal: 'Top Signal',
      viaPrefix: 'via',
      matchLabel: 'Match',
      tailorCv: 'Tailor CV',
      savedLabel: 'Saved',
      saveLabel: 'Save',
      latestOpportunities: 'Latest Opportunities',
      listMode: 'List',
      deckMode: 'Deck',
      emptyFilter: 'No roles match this filter.',
      bottomNav: {
        radar: 'Radar',
        studio: 'Studio',
        pipeline: 'Pipeline',
        profile: 'Profile',
      },
    },
    sources: {
      kicker: '5 Live ATS & Remote Feeds · Planned MENA Adapters',
      caption: 'Live sync every 6 hours across Greenhouse, Lever, RemoteOK, Remotive & Arbeitnow. MENA adapters planned next.',
      plannedBadge: 'Planned',
      liveBadge: 'Live',
    },
    studio: {
      kicker: '01 · Interactive Editing Desk',
      title: 'Tailor every bullet without inventing a single fact.',
      subtitle:
        'Test Rovak’s inline manuscript desk live. Powered by Gemini Flash and your on-device PDF/DOCX Master CV parser—switch tuning intensity, inspect verified diffs, and accept or revert each revision while your ATS score recalculates.',
      roleHeader: 'Senior Frontend Engineer',
      companyHeader: 'Meta',
      exportPdf: 'Export A4 PDF',
      modes: {
        'fact-only': 'Fact-Only',
        balanced: 'Balanced',
        'ats-boost': 'ATS Boost',
      },
      modeHints: {
        'fact-only': 'Preserves exact scope & verbs with zero added metrics.',
        balanced: 'Surfaces verified impact numbers from your career baseline.',
        'ats-boost': 'Maximizes exact ATS rubric phrasing without fabrication.',
      },
      acceptAll: 'Accept All',
      resetDesk: 'Reset',
      candidateName: 'Omar Mansour',
      candidateRole: 'Senior Product Engineer · Cairo · Remote',
      acceptedCounter: 'Accepted',
      experienceHeading: 'Experience',
      keepOriginal: 'Keep Original',
      accept: 'Accept',
      acceptedState: 'Accepted',
      keptState: 'Kept Original',
      revert: 'Revert',
      restore: 'Restore',
      atsLabel: 'ATS',
      matchWord: 'Match',
    },
    features: {
      kicker: 'High-Utility Craft',
      title: 'Four instruments designed for calm focus.',
      f1: {
        index: '01',
        title: 'Transparent 3-Pillar Match Intelligence',
        desc: 'Every role is scored live against your parsed PDF/DOCX Master CV across Skills, Experience, and Role Fit. Missing a keyword you genuinely own? Add it from your verified history—never fabricated.',
        skills: 'Skills',
        experience: 'Experience',
        roleFit: 'Role Fit',
        overall: 'Overall Match',
        missingPrompt: 'Add verified skill from your history:',
        zeroFabNote: 'Zero-Fabrication Rule: only confirmed skills enter your CV.',
      },
      f2: {
        index: '02',
        title: 'Thumb-Zone Voice Refine',
        desc: 'Speak one-handed editorial instructions while commuting. On-device speech recognition captures your cue and applies surgical prose edits via Gemini Flash or locally.',
        listening: 'Listening…',
        paused: 'Tap mic to resume',
        cuesLabel: 'Editorial Cues',
        applyLabel: 'Applied live to manuscript',
      },
      f3: {
        index: '03',
        title: 'On-Device A4 ATS PDF Studio & 7-Tone Cover Letters',
        desc: 'Compile crisp single-column A4 PDFs with selectable text right on your phone—paired with tailored cover letters across seven editorial tones in English or Arabic.',
        templates: {
          swiss: 'Swiss Minimal',
          executive: 'Executive Clean',
          modern: 'Modern Tech',
        },
        toneLabel: 'Cover Letter Tone (7)',
        docLangToggle: 'Preview Language',
        previewExport: 'Preview Export',
        exporting: 'Compiling A4…',
        exportReady: 'A4 ATS PDF Ready',
      },
      f4: {
        index: '04',
        title: 'Chronological Career Pipeline & Free Telegram Alerts',
        desc: 'Track every application from first signal to signed offer in one calm vertical ledger, with free instant Telegram alerts when a 90%+ role lands.',
        telegramSender: 'Rovak Dispatch Bot',
        telegramTime: '09:02',
        telegramMatchWord: 'Match',
        telegramAction: 'Open in CV Studio',
      },
    },
    manifesto: {
      kicker: 'The Rovak Standard',
      title: 'Built for engineers who refuse resume inflation.',
      pillars: [
        {
          index: '01',
          title: 'Zero Fabrication',
          body: 'Rovak never invents companies, inflated metrics, or skills you do not own. Gemini Flash tuning and every suggested edit cite a verified fact from your Master CV.',
        },
        {
          index: '02',
          title: 'On-Device Control',
          body: 'PDF/DOCX Master CV parsing, live speech input, and deterministic A4 ATS PDF rendering run privately on your phone—instant, offline-capable, and free of cloud bloat.',
        },
        {
          index: '03',
          title: 'Isolated by Design',
          body: 'HTTPS-only transport, Android allowBackup=false protection, and strict Supabase PostgreSQL Row-Level Security keep your career graph strictly yours—never sold, never shared.',
        },
      ],
    },
    cta: {
      title: 'Calm your job search.',
      subtitle: 'Built for Android across Cairo, Dubai, Riyadh, and Global Remote. iOS is coming soon.',
      latestReleasePrefix: 'Release Status:',
      preparingBadge: 'Signed Production Release v1.1.0 Preparing — Available Shortly',
      downloadPrimary: 'Download Rovak',
      downloadMetaSuffix: 'ARM64 · Android 7.0+',
      downloadOptions: 'All Architectures & Checksums',
      releasePanelTitle: 'Platform Availability',
      androidLabel: 'Android',
      androidPreparing: 'Signed Production Release v1.1.0 Preparing — Available Shortly',
      androidReady: 'Signed release available for direct install',
      iosLabel: 'iOS',
      iosComingSoon: 'Coming Soon',
      viewReleasesBtn: 'View Release Status & Checksums',
    },
    footer: {
      tagline: 'Editorial career intelligence for Egypt, MENA, and Global Remote.',
      links: {
        features: 'Features',
        privacy: 'Privacy Policy',
        deleteAccount: 'Delete Account',
        github: 'GitHub Releases',
        contact: 'Contact',
      },
      bilingualReminder: 'Also available in',
      copyright: '© 2026 Rovak. Crafted with restraint.',
      cities: 'Cairo · Dubai · Riyadh · Global Remote',
    },
    modal: {
      title: 'Rovak for Android & Platform Status',
      subtitle: 'Only properly signed production Android builds are published here. No unsigned or debug binaries are distributed.',
      preparingTitle: 'Signed Production Release v1.1.0 Preparing — Available Shortly',
      preparingBody:
        'We temporarily removed earlier un-signed preview artifacts while finalizing our dedicated release keystore and multi-user cloud cutover. Check GitHub Releases or revisit shortly for signed v1.1.0 APKs and SHA-256 checksums.',
      iosBadge: 'iOS App: Coming Soon',
      primaryCtaPrefix: 'Download Rovak',
      primaryCtaSuffix: '(.apk)',
      arm64Badge: 'Recommended · ARM64',
      fallbackLinkLabel: 'Older 32-bit Android device (ARMv7)',
      checksumsLinkLabel: 'View SHA256SUMS.txt',
      releasesPageLabel: 'Open GitHub Releases',
      copyShaLabel: 'Copy SHA-256',
      shaCopiedToast: 'SHA-256 checksum copied to clipboard.',
      publishedLabel: 'Published',
      installTitle: '3-Step Android Install',
      installSteps: [
        'Download the signed .apk release package once v1.1.0 is published.',
        'Allow installation from your browser if Android prompts once.',
        'Open Rovak, import your PDF or DOCX Master CV locally, and sync.',
      ],
      trustLine: 'HTTPS-Only · Verified Release Signing · Free to Start',
      close: 'Close release status modal',
    },
    legal: {
      backHome: 'Back to Rovak Home',
      effectiveDate: 'Last updated: December 13, 2026',
      privacy: {
        kicker: 'Legal · Privacy Policy',
        title: 'Privacy Policy',
        intro:
          'Rovak is built for engineers who want calm career tools without surveillance, data brokers, or resume fabrication. This policy explains exactly what data Rovak processes, where it lives, and how you can erase it at any time.',
        sections: [
          {
            heading: '1. Account & Cloud Data (Supabase)',
            body: 'When you create an account, Rovak uses Supabase Auth and PostgreSQL (hosted in eu-central-1) protected by Row-Level Security (RLS) so only your authenticated session can access your rows. Cloud tables store your profile preferences, Master CV fields you save, tailored CV revisions, cover letter drafts, pipeline stages/notes, smart filter rules, notification preferences, and daily AI usage quota counts.',
          },
          {
            heading: '2. AI Tailoring via Google Gemini (Explicit Actions Only)',
            body: 'Rovak never sends your CV to AI models automatically in the background. Google Gemini Flash (gemini-4-hydrogen / gemini-3.5-flash-lite) is invoked solely when you explicitly tap Tailor CV, Voice Refine, or Generate Cover Letter. Requests route through authenticated Supabase Edge Functions with stateless execution (store: false) and strict zero-fabrication boundaries.',
          },
          {
            heading: '3. Local On-Device Processing',
            body: 'PDF and DOCX Master CV parsing, deterministic job scoring, speech-to-text capture, and A4 ATS PDF export happen locally on your Android device. Rovak disables Android cloud backup (allowBackup=false) and enforces HTTPS-only network transport.',
          },
          {
            heading: '4. Optional Telegram Notifications',
            body: 'If you choose to connect Telegram alerts, linking requires a verified one-time /start token sent directly from your Telegram account to @RovakAlertsBot. Only your verified chat ID, match threshold, and matched job digest summaries are used for delivery. Send /unlink in Telegram or disconnect in Profile at any time.',
          },
          {
            heading: '5. Zero Data Sale & No Ad Tracking',
            body: 'Rovak contains zero advertisements, zero third-party ad SDKs, and zero behavioral tracking pixels. We never sell, rent, or broker your CV, job searches, or contact details.',
          },
          {
            heading: '6. Your Deletion & Privacy Rights',
            body: 'You can permanently delete your account and all associated cloud data directly inside the app or via our external deletion instructions page, or email hello@rovak.app.',
          },
        ],
        deleteLinkLabel: 'View Account Deletion Instructions',
      },
      deleteAccount: {
        kicker: 'Google Play Compliance · Account & Data Deletion',
        title: 'Delete Your Rovak Account',
        intro:
          'You remain in full control of your Rovak account and career records. Deleting your account permanently removes your authentication identity and cascades across every cloud record.',
        inAppTitle: 'Option 1 — Instant In-App Deletion (Recommended)',
        inAppSteps: [
          'Open the Rovak Android app and sign in to your account.',
          'Navigate to Profile -> Privacy & Local Data.',
          'Tap Delete Account, type DELETE to confirm, and submit.',
          'Rovak invokes the authenticated delete-account Edge Function, permanently removing your auth.users record and cascading deletion across all database tables, while clearing local device caches.',
        ],
        webFallbackTitle: 'Option 2 — Request Deletion Without the App',
        webFallbackBody:
          'If you have already uninstalled Rovak or can no longer access your device, send an email from your registered account address to hello@rovak.app with the subject "Account Deletion Request". Once ownership is verified, all cloud records are permanently deleted within 7 days.',
        dataScopeTitle: 'Data Permanently Deleted vs. Retained',
        deletedItems: [
          'Authentication identity and session tokens (auth.users)',
          'Profile settings, smart filter rules, and source preferences',
          'Saved Master CV, tailored CV revisions, and cover letter drafts',
          'Career pipeline entries, notes, and notification preferences (including Telegram link tokens and digest logs)',
          'Daily AI quota counters (ai_usage_quotas)',
        ],
        retentionNote:
          'Zero personal career data, CVs, or application history are retained after deletion completes.',
        privacyLinkLabel: 'Read Full Privacy Policy',
      },
    },
    toasts: {
      pdfExported: 'Sample A4 ATS PDF spec previewed (96% ATS · Swiss Minimal).',
      downloadStarted: 'Downloading Rovak Android release…',
      contactInfo: 'Direct editorial desk: hello@rovak.app',
    },
  },
  ar: {
    brandSubtitle: 'الذكاء المهني',
    nav: {
      radar: 'الرادار',
      studio: 'الاستوديو',
      voicePdf: 'المزايا',
      privacy: 'الخصوصية',
    },
    header: {
      downloadAndroid: 'إصدار أندرويد',
      switchThemeLight: 'التبديل إلى الفحمي الدافئ',
      switchThemeDark: 'التبديل إلى العاجي الدافئ',
      switchLang: 'Switch language to English',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      latestReleasePrefix: 'مسار الإصدار:',
      headline: 'إشارات دقيقة، بلا ضوضاء.',
      headlineLines: ['إشارات دقيقة،', 'بلا ضوضاء.'],
      subcopy:
        'تجميع حي من 5 مصادر ATS والعمل عن بعد تحدث كل 6 ساعات مع خطة لمنصات مصر والخليج، وقراءة ملفات PDF و DOCX على جهازك، وتخصيص عبر Gemini Flash بلا اختلاق، مع تصدير A4 ATS PDF محليا.',
      primaryCta: 'حالة إصدار أندرويد',
      secondaryCta: 'جرب طاولة التحرير التفاعلية',
      trustItems: ['مجاني للبداية', 'بلا إعلانات', 'أندرويد · iOS قريبا'],
      radarGreetingPrefix: 'صباح الخير،',
      radarUser: 'عمر',
      radarMeta: 'فرص متوافقة · محدث منذ دقيقتين',
      sourcesCount: '5 مصادر حية + خطة الخليج',
      filters: {
        all: 'الكل',
        'high-match': 'تطابق +90%',
        remote: 'عن بعد',
        mena: 'مصر والخليج',
      },
      topSignal: 'أبرز فرصة',
      viaPrefix: 'عبر',
      matchLabel: 'تطابق',
      tailorCv: 'تخصيص السيرة',
      savedLabel: 'محفوظة',
      saveLabel: 'حفظ',
      latestOpportunities: 'أحدث الفرص',
      listMode: 'القائمة',
      deckMode: 'البطاقات',
      emptyFilter: 'لا توجد فرص تطابق هذا التصنيف حاليا.',
      bottomNav: {
        radar: 'الرادار',
        studio: 'الاستوديو',
        pipeline: 'المتابعة',
        profile: 'الملف',
      },
    },
    sources: {
      kicker: '5 مصادر حية للعمل عن بعد ومنصات ATS · وموصلات مصر والخليج قريبا',
      caption: 'مزامنة حية كل 6 ساعات عبر Greenhouse و Lever و RemoteOK و Remotive و Arbeitnow، مع موصلات عربية مخطط لها لاحقا.',
      plannedBadge: 'قريبا',
      liveBadge: 'حي',
    },
    studio: {
      kicker: '01 · طاولة التحرير التفاعلية',
      title: 'خصص كل سطر في سيرتك دون اختلاق حقيقة واحدة.',
      subtitle:
        'اختبر طاولة تحرير روفاك مباشرة من المتصفح. بدّل شدة الضبط المدعوم بـ Gemini Flash وقارئ السيرة المرجعية PDF و DOCX، واعتمد أو تراجع عن كل تعديل بينما يعاد حساب مؤشر ATS فورا.',
      roleHeader: 'مهندس واجهات أمامية أول',
      companyHeader: 'Meta',
      exportPdf: 'تصدير PDF',
      modes: {
        'fact-only': 'حقائق فقط',
        balanced: 'متوازن',
        'ats-boost': 'تعزيز ATS',
      },
      modeHints: {
        'fact-only': 'يحافظ على نطاقك وأفعالك الدقيقة دون إضافة مؤشرات جديدة.',
        balanced: 'يبرز أرقام الأثر الموثقة من سجل خبرتك الأساسي.',
        'ats-boost': 'يعظم تطابق كلمات ATS المفتاحية دون أي اختلاق.',
      },
      acceptAll: 'اعتماد الكل',
      resetDesk: 'إعادة ضبط',
      candidateName: 'عمر منصور',
      candidateRole: 'مهندس برمجيات أول · القاهرة · عمل عن بعد',
      acceptedCounter: 'معتمدة',
      experienceHeading: 'الخبرات العملية',
      keepOriginal: 'إبقاء الأصل',
      accept: 'اعتماد',
      acceptedState: 'معتمدة',
      keptState: 'بقي الأصل',
      revert: 'تراجع',
      restore: 'استعادة المقترح',
      atsLabel: 'ATS',
      matchWord: 'تطابق',
    },
    features: {
      kicker: 'أدوات عملية رفيعة',
      title: 'أربع أدوات صممت لهدوء التركيز.',
      f1: {
        index: '01',
        title: 'تحليل تطابق شفاف من 3 ركائز',
        desc: 'تقيم كل فرصة مباشرة مقابل سيرتك المرجعية (PDF أو DOCX) عبر المهارات والخبرة وملاءمة الدور. تملك مهارة ناقصة في النص؟ أضفها من سجلك الموثق بلا أي اختلاق.',
        skills: 'المهارات',
        experience: 'الخبرة',
        roleFit: 'ملاءمة الدور',
        overall: 'التطابق الإجمالي',
        missingPrompt: 'أضف مهارة موثقة من سجلك:',
        zeroFabNote: 'قاعدة بلا اختلاق: المهارات المؤكدة فقط تدخل سيرتك.',
      },
      f2: {
        index: '02',
        title: 'تعديل صوتي في متناول الإبهام',
        desc: 'أمل توجيهاتك التحريرية بيد واحدة أثناء التنقل. يلتقط التعرف الصوتي على جهازك توجيهاتك ويصقل الصياغة بدقة عبر Gemini Flash أو محليا.',
        listening: 'جار الاستماع…',
        paused: 'اضغط الميكروفون للمتابعة',
        cuesLabel: 'إشارات تحريرية سريعة',
        applyLabel: 'تم التطبيق مباشرة على المسودة',
      },
      f3: {
        index: '03',
        title: 'استوديو A4 ATS PDF على الجهاز و 7 نبرات لخطابات التقديم',
        desc: 'أنشئ ملفات A4 PDF أحادية العمود بقوالب سويسري بسيط وتنفيذي أنيق وتقني حديث مباشرة على هاتفك — مقرونة بخطابات تقديم بسبع نبرات بالعربية أو الإنجليزية.',
        templates: {
          swiss: 'سويسري بسيط',
          executive: 'تنفيذي أنيق',
          modern: 'تقني حديث',
        },
        toneLabel: 'نبرة خطاب التقديم (7)',
        docLangToggle: 'لغة المعاينة',
        previewExport: 'معاينة التصدير',
        exporting: 'جار تجهيز A4…',
        exportReady: 'ملف A4 ATS PDF جاهز',
      },
      f4: {
        index: '04',
        title: 'متابعة زمنية للفرص وتنبيهات تيليجرام مجانية وفورية',
        desc: 'تابع كل طلب من أول إشارة حتى عرض العمل في سجل زمني هادئ، مع تنبيهات تيليجرام فورية ومجانية فور ظهور فرصة بتطابق +90%.',
        telegramSender: 'بوت موجز روفاك',
        telegramTime: '09:02',
        telegramMatchWord: 'تطابق',
        telegramAction: 'افتح في الاستوديو',
      },
    },
    manifesto: {
      kicker: 'معيار روفاك',
      title: 'صمم للمهندسين الذين يرفضون تضخيم السير الذاتية.',
      pillars: [
        {
          index: '01',
          title: 'بلا اختلاق',
          body: 'لا يخترع روفاك أبدا شركات أو أرقاما مضخمة أو مهارات لا تملكها. كل تعديل عبر Gemini Flash يستند إلى حقيقة موثقة في سيرتك المرجعية.',
        },
        {
          index: '02',
          title: 'تحكم كامل على جهازك',
          body: 'قراءة ملفات PDF و DOCX والإملاء الصوتي وتوليد ملفات A4 ATS PDF تتم بخصوصية تامة على هاتفك — بسرعة فورية ودون تعقيد.',
        },
        {
          index: '03',
          title: 'عزل وأمان بالتصميم',
          body: 'اتصال HTTPS فقط، وحماية allowBackup=false على أندرويد، وعزل Supabase Row-Level Security لضمان بقاء سجل خبرتك ملكك وحدك.',
        },
      ],
    },
    cta: {
      title: 'اجعل بحثك عن عمل أهدأ وأدق.',
      subtitle: 'مصمم لأندرويد في القاهرة ودبي والرياض والعمل عن بعد عالميا. نسخة iOS قادمة قريبا.',
      latestReleasePrefix: 'حالة الإصدار:',
      preparingBadge: 'جار تجهيز الإصدار الإنتاجي الموقع v1.1.0 — سيتاح قريبا',
      downloadPrimary: 'تحميل روفاك',
      downloadMetaSuffix: 'ARM64 · أندرويد 7.0+',
      downloadOptions: 'جميع المعماريات وبصمات SHA-256',
      releasePanelTitle: 'توافر المنصات',
      androidLabel: 'أندرويد',
      androidPreparing: 'جار تجهيز الإصدار الإنتاجي الموقع v1.1.0 — سيتاح قريبا',
      androidReady: 'الإصدار الموقع جاهز للتثبيت المباشر',
      iosLabel: 'iOS',
      iosComingSoon: 'قريبا',
      viewReleasesBtn: 'عرض حالة الإصدار وبصمات التحقق',
    },
    footer: {
      tagline: 'ذكاء مهني تحريري لمصر والخليج والعمل عن بعد عالميا.',
      links: {
        features: 'المزايا',
        privacy: 'سياسة الخصوصية',
        deleteAccount: 'حذف الحساب',
        github: 'إصدارات GitHub',
        contact: 'تواصل معنا',
      },
      bilingualReminder: 'متاح أيضا باللغة',
      copyright: '© 2026 روفاك. صنع بتأن وإتقان.',
      cities: 'القاهرة · دبي · الرياض · العمل عن بعد عالميا',
    },
    modal: {
      title: 'نسخة أندرويد وحالة المنصات',
      subtitle: 'تنشر هنا فقط حزم أندرويد الإنتاجية الموقعة بمفتاح الإصدار المعتمد، ولا يتم توزيع أي نسخ تجريبية غير موقعة.',
      preparingTitle: 'جار تجهيز الإصدار الإنتاجي الموقع v1.1.0 — سيتاح قريبا',
      preparingBody:
        'أزلنا مؤقتا حزم المعاينة السابقة ريثما ننهي توقيع الإصدار بمفتاح الإنتاج المخصص وعزل حسابات المستخدمين. راجع صفحة إصدارات GitHub أو عد قريبا لتحميل v1.1.0 الموقع مع بصمة SHA-256.',
      iosBadge: 'تطبيق iOS: قريبا',
      primaryCtaPrefix: 'تحميل روفاك',
      primaryCtaSuffix: '(.apk)',
      arm64Badge: 'الموصى به · ARM64',
      fallbackLinkLabel: 'للأجهزة الأقدم 32-بت (ARMv7)',
      checksumsLinkLabel: 'عرض ملف SHA256SUMS.txt',
      releasesPageLabel: 'فتح إصدارات GitHub',
      copyShaLabel: 'نسخ بصمة SHA-256',
      shaCopiedToast: 'تم نسخ بصمة التحقق SHA-256.',
      publishedLabel: 'تاريخ الإصدار',
      installTitle: 'خطوات التثبيت على أندرويد (3 خطوات)',
      installSteps: [
        'حمل حزمة .apk الموقعة فور نشر الإصدار v1.1.0.',
        'اسمح بالتثبيت من المتصفح إذا طلب أندرويد ذلك لمرة واحدة.',
        'افتح روفاك، واستورد سيرتك PDF أو DOCX محليا، وابدأ المزامنة.',
      ],
      trustLine: 'اتصال HTTPS فقط · توقيع إنتاجي معتمد · مجاني للبداية',
      close: 'إغلاق نافذة حالة الإصدار',
    },
    legal: {
      backHome: 'العودة إلى الرئيسية',
      effectiveDate: 'آخر تحديث: 13 ديسمبر 2026',
      privacy: {
        kicker: 'قانوني · سياسة الخصوصية',
        title: 'سياسة الخصوصية',
        intro:
          'صُمم روفاك للمهندسين الذين يبحثون عن أدوات مهنية هادئة دون تتبع أو بيع بيانات أو اختلاق في السيرة الذاتية. توضح هذه السياسة البيانات التي يعالجها التطبيق ومكان حفظها وحقوقك الكاملة في الحذف.',
        sections: [
          {
            heading: '1. بيانات الحساب والسحابة (Supabase)',
            body: 'عند إنشاء حساب، يعتمد روفاك على Supabase Auth وقاعدة بيانات PostgreSQL (في منطقة eu-central-1) محمية بسياسات عزل الصفوف RLS بحيث لا يصل إلى بياناتك سوى جلستك المصادق عليها. تحفظ الجداول إعدادات الملف الشخصي، والسيرة المرجعية التي تحفظها، ومراجعات السيرة المخصصة، ومسودات خطابات التقديم، ومراحل المتابعة وملاحظاتها، وقواعد التصفية، وتفضيلات التنبيهات، وحد الاستخدام اليومي للذكاء الاصطناعي.',
          },
          {
            heading: '2. المعالجة عبر Google Gemini (عند طلبك الصريح فقط)',
            body: 'لا يرسل روفاك سيرتك الذاتية تلقائيا في الخلفية لأي نموذج ذكاء اصطناعي. يُستدعى Google Gemini Flash فقط عند ضغطك الصريح على تخصيص السيرة أو التعديل الصوتي أو إنشاء خطاب التقديم عبر دوال خادم موثقة (store: false) مع قواعد صارمة لمنع الاختلاق.',
          },
          {
            heading: '3. المعالجة المحلية على جهازك',
            body: 'قراءة ملفات PDF و DOCX، وحساب التطابق الحتمي، والتقاط الصوت، وتصدير ملفات A4 ATS PDF تتم محليا على هاتفك. يعطّل التطبيق النسخ الاحتياطي السحابي غير المشفر على أندرويد (allowBackup=false) ويفرض اتصال HTTPS فقط.',
          },
          {
            heading: '4. تنبيهات تيليجرام الاختيارية',
            body: 'يتطلب ربط تنبيهات تيليجرام التحقق المباشر عبر رمز /start صالح لمرة واحدة ترسله من حسابك إلى @RovakAlertsBot. نستخدم فقط معرف الدردشة المؤكد وعتبة التطابق لإرسال الموجز، ويمكنك إلغاء الربط في أي وقت بإرسال /unlink.',
          },
          {
            heading: '5. عدم بيع البيانات وغياب الإعلانات',
            body: 'يخلو روفاك تماما من الإعلانات وحزم التتبع التسويقية، ولن نبيع أو نشارك بيانات سيرتك أو بحثك الوظيفي مع أي طرف ثالث.',
          },
          {
            heading: '6. حقوقك وحذف البيانات',
            body: 'يمكنك حذف حسابك وجميع بياناتك السحابية فورا من داخل التطبيق أو عبر صفحة تعليمات حذف الحساب، أو بمراسلة hello@rovak.app.',
          },
        ],
        deleteLinkLabel: 'عرض تعليمات حذف الحساب',
      },
      deleteAccount: {
        kicker: 'توافق Google Play · حذف الحساب والبيانات',
        title: 'حذف حساب روفاك',
        intro:
          'تملك السيطرة الكاملة على حسابك وسجلك المهني. يؤدي حذف الحساب إلى إزالة هويتك نهائيا ومسح جميع سجلاتك المرتبطة في قاعدة البيانات.',
        inAppTitle: 'الخيار الأول — الحذف الفوري من داخل التطبيق (الموصى به)',
        inAppSteps: [
          'افتح تطبيق روفاك على أندرويد وسجّل الدخول إلى حسابك.',
          'انتقل إلى الملف الشخصي (Profile) -> الخصوصية والبيانات المحلية.',
          'اضغط حذف الحساب، واكتب DELETE للتأكيد ثم أرسل الطلب.',
          'يستدعي التطبيق دالة الخادم الموثقة delete-account لحذف حساب المصادقة auth.users نهائيا مع مسح تلقائي متسلسل لجميع الجداول وتنظيف التخزين المحلي.',
        ],
        webFallbackTitle: 'الخيار الثاني — طلب الحذف دون التطبيق',
        webFallbackBody:
          'إذا قمت بإزالة التطبيق أو تعذر وصولك إلى جهازك، أرسل رسالة من بريدك الإلكتروني المسجل إلى hello@rovak.app بعنوان «Account Deletion Request»، وسيتم حذف جميع بياناتك السحابية خلال 7 أيام بعد التحقق.',
        dataScopeTitle: 'البيانات التي تُحذف نهائيا',
        deletedItems: [
          'هوية المصادقة وجلسات الدخول (auth.users)',
          'إعدادات الملف الشخصي وقواعد التصفية وتفضيلات المصادر',
          'السيرة المرجعية المحفوظة ومراجعات السير المخصصة وخطابات التقديم',
          'سجل متابعة الفرص والملاحظات وتفضيلات التنبيهات ورموز ربط تيليجرام',
          'عدادات الاستخدام اليومي للذكاء الاصطناعي (ai_usage_quotas)',
        ],
        retentionNote:
          'لا يتم الاحتفاظ بأي سير ذاتية أو ملاحظات أو سجل وظيفي بعد اكتمال الحذف.',
        privacyLinkLabel: 'قراءة سياسة الخصوصية الكاملة',
      },
    },
    toasts: {
      pdfExported: 'تمت معاينة مواصفات A4 ATS PDF (تطابق 96% · قالب سويسري بسيط).',
      downloadStarted: 'جار بدء تحميل نسخة روفاك لأندرويد…',
      contactInfo: 'مكتب التحرير المباشر: hello@rovak.app',
    },
  },
} as const;
