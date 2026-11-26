export type Language = 'en' | 'ar';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ShowcaseItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  caption: string;
  stack: string;
  codeSnippet: string;
}

export interface FooterColumn {
  heading: string;
  links: Array<{
    id: string;
    label: string;
    summary: string;
  }>;
}

export interface TranslationContent {
  dir: 'ltr' | 'rtl';
  langLabel: string;
  switchToLabel: string;
  navLinks: {
    preview: string;
    showcase: string;
    creator: string;
  };
  developer: {
    roleLabel: string;
    nameEn: string;
    nameAr: string;
    primaryName: string;
    secondaryName: string;
    phone: string;
    phoneLabel: string;
    email: string;
    emailLabel: string;
    copyPhone: string;
    copiedPhone: string;
    copyEmail: string;
    copiedEmail: string;
    callAction: string;
    studioNote: string;
  };
  cta: {
    pill: string;
    headlineLine1: string;
    headlineLine2: string;
    description: string;
    button: string;
    editorAlt: string;
    offerHint: string;
    spotsLeftLabel: string;
  };
  offer: {
    title: string;
    subtitle: string;
    spotsRemainingText: string;
    spotsTotalText: string;
    claimButton: string;
    claimedButton: string;
    codeLabel: string;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subheading: string;
    inspectLabel: string;
    servicesHeading: string;
    services: ServiceItem[];
    items: ShowcaseItem[];
  };
  footer: {
    brandName: string;
    brandBlurbLine1: string;
    brandBlurbLine2: string;
    columns: {
      product: FooterColumn;
      resources: FooterColumn;
      company: FooterColumn;
    };
    newsletter: {
      title: string;
      placeholder: string;
      submitAria: string;
      note: string;
      successMessage: string;
    };
    bottom: {
      copyright: string;
      brand: string;
      tagline: string;
      leftHandAlt: string;
      rightHandAlt: string;
      wordmark: string;
    };
  };
  modal: {
    title: string;
    subtitle: string;
    platformLabel: string;
    platforms: string[];
    ideaLabel: string;
    ideaPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    launchButton: string;
    closeAria: string;
    launchedTitle: string;
    launchedBody: string;
    resetButton: string;
  };
}

export const DEVELOPER_PROFILE = {
  nameEn: 'Eng. Abdalrhmin Altamaky',
  nameAr: 'المهندس عبد الرحمن التمكي',
  phone: '0980496428',
  email: 'altamakyabood@gmail.com',
} as const;

export const SHOWCASE_IMAGES = {
  codeArchitecture: '/src/assets/images/prog_code_architecture_1795619234296.jpg',
  mobileDeployment: '/src/assets/images/prog_mobile_deployment_1795619235128.jpg',
  workspaceCraft: '/src/assets/images/prog_workspace_craft_1795619235035.jpg',
} as const;

export const MEDIA_URLS = {
  editorPanel:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5bc1d856-0342-40d4-b7ca-c490ac20624a.png',
  leftHand:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4c029f38-d0a0-46d1-9ebc-3edcdaa11fc1.png',
  rightHand:
    'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7eba3f06-a99e-44b8-bd46-7ccfaf6b2363.png',
} as const;

const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    dir: 'ltr',
    langLabel: 'English',
    switchToLabel: 'العربية',
    navLinks: {
      preview: 'Workspace',
      showcase: 'Engineering',
      creator: 'Developer',
    },
    developer: {
      roleLabel: 'Developer & Designer',
      nameEn: DEVELOPER_PROFILE.nameEn,
      nameAr: DEVELOPER_PROFILE.nameAr,
      primaryName: DEVELOPER_PROFILE.nameEn,
      secondaryName: DEVELOPER_PROFILE.nameAr,
      phone: DEVELOPER_PROFILE.phone,
      phoneLabel: 'Direct Contact',
      email: DEVELOPER_PROFILE.email,
      emailLabel: 'Email',
      copyPhone: 'Copy',
      copiedPhone: 'Copied',
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      callAction: 'Call',
      studioNote:
        'End-to-end engineering of professional websites and mobile apps crafted with bespoke visual architecture, bilingual RTL/LTR precision, and clean production code.',
    },
    cta: {
      pill: 'Ship Your Idea',
      headlineLine1: 'Your next app',
      headlineLine2: 'starts now.',
      description:
        'Describe it, shape it in the canvas or code, ship professional websites and apps to the App Store, Play Store, or web. No install, no credit card.',
      button: 'Get started now',
      editorAlt:
        'Shipcraft 3D perspective editor displaying Widget Tree with Home Screen selected and syntax-highlighted code',
      offerHint: '20% off for the first 10 subscribers',
      spotsLeftLabel: 'spots left',
    },
    offer: {
      title: '20% Launch Discount for the First 10 Subscribers',
      subtitle:
        'Applies automatically to custom professional websites, mobile apps, or newsletter early subscribers.',
      spotsRemainingText: 'remaining out of',
      spotsTotalText: '10',
      claimButton: 'Claim 20% Discount',
      claimedButton: '20% Discount Reserved',
      codeLabel: 'Offer code',
    },
    showcase: {
      eyebrow: 'Websites, Apps & Engineering Craft',
      heading: 'Built for professional websites, mobile apps, and production code.',
      subheading:
        'Every component stays synchronized across custom business websites, native mobile targets, and clean TypeScript output.',
      inspectLabel: 'Inspect view',
      servicesHeading: 'Core Services',
      services: [
        {
          id: 'pro-websites',
          number: '01.',
          title: 'Professional Websites',
          description:
            'Custom high-converting websites, company portfolios, SaaS landing pages, and web stores built with fast SEO and responsive RTL/LTR craft.',
          deliverables: 'Landing Pages · E-Commerce · Corporate Portals',
        },
        {
          id: 'mobile-apps',
          number: '02.',
          title: 'Mobile & Cross-Platform Apps',
          description:
            'Fluid iOS and Android applications engineered with unified state, offline resilience, and direct App Store and Play Store readiness.',
          deliverables: 'iOS · Android · Store Deployment',
        },
        {
          id: 'fullstack-systems',
          number: '03.',
          title: 'Full-Stack Dashboards & APIs',
          description:
            'Interactive control panels, authentication, and real-time cloud integrations connecting your website and mobile apps seamlessly.',
          deliverables: 'Admin Consoles · REST APIs · Cloud Sync',
        },
      ],
      items: [
        {
          id: 'code-arch',
          image: SHOWCASE_IMAGES.codeArchitecture,
          title: 'Typed Component Architecture',
          subtitle: 'TypeScript · Declarative UI',
          caption:
            'Strict, readable React and TypeScript interfaces generated directly alongside visual layout edits.',
          stack: 'TypeScript 5 · React 19 · Tailwind CSS',
          codeSnippet: `interface ScreenSurface {\n  route: 'HomeScreen';\n  theme: 'obsidian-amber';\n  targets: ('ios' | 'android' | 'web')[];\n}`,
        },
        {
          id: 'mobile-deploy',
          image: SHOWCASE_IMAGES.mobileDeployment,
          title: 'Unified Multi-Surface Preview',
          subtitle: 'App Store · Play Store · Web',
          caption:
            'Test responsive layouts and interactive state simultaneously across phone, tablet, and desktop canvases.',
          stack: 'iOS · Android · Progressive Web',
          codeSnippet: `shipcraft.publish({\n  bundleId: 'studio.shipcraft.app',\n  surfaces: ['app-store', 'play-store', 'web'],\n  syncTokens: true,\n});`,
        },
        {
          id: 'workspace-craft',
          image: SHOWCASE_IMAGES.workspaceCraft,
          title: 'Calm High-Contrast Studio',
          subtitle: 'Widget Tree · Live Code',
          caption:
            'An obsidian dark workspace lit with warm amber accents so typography, hierarchy, and logic stay effortless to read.',
          stack: 'Visual Tree · Instant Hot Preview',
          codeSnippet: `const workspace = createStudio({\n  canvas: '#0D0D0D',\n  accent: '#F0A24C',\n  bidirectionalSync: true,\n});`,
        },
      ],
    },
    footer: {
      brandName: 'shipcraft',
      brandBlurbLine1: 'Shipcraft keeps every surface in sync,',
      brandBlurbLine2: 'so you never rebuild from scratch.',
      columns: {
        product: {
          heading: 'Product',
          links: [
            {
              id: 'preview',
              label: 'Preview',
              summary: 'Interactive canvas and live device preview across mobile and web viewports.',
            },
            {
              id: 'features',
              label: 'Features',
              summary: 'Bidirectional widget tree, instant code export, and unified theme tokens.',
            },
            {
              id: 'how-it-works',
              label: 'How it works',
              summary: 'Describe your flow, refine visually or in code, and publish to every store.',
            },
            {
              id: 'developers',
              label: 'Developers',
              summary: 'Clean TypeScript output, modular components, and zero proprietary lock-in.',
            },
          ],
        },
        resources: {
          heading: 'Resources',
          links: [
            {
              id: 'blog',
              label: 'Blog',
              summary: 'Engineering essays on layout geometry, motion timing, and app architecture.',
            },
            {
              id: 'documentation',
              label: 'Documentation',
              summary: 'Guides covering widget trees, state bindings, and store deployment.',
            },
            {
              id: 'videos',
              label: 'Videos',
              summary: 'Walkthroughs showing canvas-to-production builds in under ten minutes.',
            },
            {
              id: 'community',
              label: 'Community',
              summary: 'Showcase of shipped apps, component patterns, and design systems.',
            },
          ],
        },
        company: {
          heading: 'Company',
          links: [
            {
              id: 'contact',
              label: 'Contact',
              summary: `Reach developer & designer ${DEVELOPER_PROFILE.nameEn} directly at ${DEVELOPER_PROFILE.phone} or ${DEVELOPER_PROFILE.email}.`,
            },
            {
              id: 'privacy',
              label: 'Privacy',
              summary: 'Your source code and project assets stay private under strict workspace ownership.',
            },
            {
              id: 'terms',
              label: 'Terms of Service',
              summary: 'Clear licensing terms with full commercial rights to every app you ship.',
            },
          ],
        },
      },
      newsletter: {
        title: 'Subscribe to our newsletter',
        placeholder: 'jane@shipcraft.example',
        submitAria: 'Subscribe to newsletter',
        note: 'Unsubscribe anytime',
        successMessage: 'Subscribed — release notes will arrive at',
      },
      bottom: {
        copyright: `©2026 ${DEVELOPER_PROFILE.nameEn}`,
        brand: 'Shipcraft',
        tagline: 'Build a real app, fast.',
        leftHandAlt: 'Polished white Carrara marble left hand with amber rim lighting',
        rightHandAlt: 'Polished white Carrara marble right hand with amber rim lighting',
        wordmark: 'Shipcraft',
      },
    },
    modal: {
      title: 'Start your Shipcraft project',
      subtitle: 'Pick your target surfaces and outline your idea to generate an initial workspace.',
      platformLabel: 'Target platforms',
      platforms: ['Professional Website', 'App Store', 'Play Store', 'Web App'],
      ideaLabel: 'What are you building?',
      ideaPlaceholder: 'A habit tracker with offline sync and warm dark theme...',
      emailLabel: 'Workspace email',
      emailPlaceholder: 'founder@shipcraft.example',
      launchButton: 'Initialize workspace',
      closeAria: 'Close modal',
      launchedTitle: 'Workspace ready · 20% Discount Applied',
      launchedBody: 'Your 20% launch discount and project scaffold have been reserved for',
      resetButton: 'Start another project',
    },
  },
  ar: {
    dir: 'rtl',
    langLabel: 'العربية',
    switchToLabel: 'English',
    navLinks: {
      preview: 'بيئة العمل',
      showcase: 'الصور البرمجية',
      creator: 'المطور والمصمم',
    },
    developer: {
      roleLabel: 'المطور والمصمم',
      nameEn: DEVELOPER_PROFILE.nameEn,
      nameAr: DEVELOPER_PROFILE.nameAr,
      primaryName: DEVELOPER_PROFILE.nameAr,
      secondaryName: DEVELOPER_PROFILE.nameEn,
      phone: DEVELOPER_PROFILE.phone,
      phoneLabel: 'رقم التواصل المباشر',
      email: DEVELOPER_PROFILE.email,
      emailLabel: 'البريد الإلكتروني',
      copyPhone: 'نسخ',
      copiedPhone: 'تم النسخ',
      copyEmail: 'نسخ',
      copiedEmail: 'تم النسخ',
      callAction: 'اتصال',
      studioNote:
        'تصميم وبرمجة المواقع الاحترافية والتطبيقات المتكاملة بهوية داكنة دافئة، دعم احترافي للغتين العربية والإنجليزية، وكود إنتاجي نظيف.',
    },
    cta: {
      pill: 'أطلق فكرتك الآن',
      headlineLine1: 'تطبيقك القادم',
      headlineLine2: 'يبدأ الآن.',
      description:
        'صف فكرتك، صمّمها في لوحة العمل أو عبر الكود، وأطلق مواقع إلكترونية احترافية وتطبيقات متكاملة على App Store وPlay Store والويب. بدون تثبيت وبدون بطاقة ائتمان.',
      button: 'ابدأ الآن',
      editorAlt:
        'محرر Shipcraft ثلاثي الأبعاد يعرض شجرة العناصر مع تحديد الشاشة الرئيسية وكود برمجي ملون',
      offerHint: 'خصم 20% لأول 10 مشتركين',
      spotsLeftLabel: 'مقاعد متاحة',
    },
    offer: {
      title: 'خصم 20% لأول 10 مشتركين',
      subtitle:
        'يشمل خصم الإطلاق خدمات بناء المواقع الاحترافية وتطوير التطبيقات أو الاشتراك المبكر في النشرة.',
      spotsRemainingText: 'متبقي من أصل',
      spotsTotalText: '10',
      claimButton: 'احجز خصم 20%',
      claimedButton: 'تم حجز خصم 20%',
      codeLabel: 'كود الخصم',
    },
    showcase: {
      eyebrow: 'بناء المواقع والتطبيقات',
      heading: 'بناء المواقع الاحترافية والتطبيقات بدقة الكود الإنتاجي.',
      subheading:
        'كل عنصر يبقى متزامناً بين المواقع الإلكترونية الاحترافية، وتطبيقات الهواتف، ومخرجات TypeScript النظيفة.',
      inspectLabel: 'عرض التفاصيل',
      servicesHeading: 'الخدمات الأساسية',
      services: [
        {
          id: 'pro-websites',
          number: '01.',
          title: 'بناء المواقع الاحترافية',
          description:
            'تصميم وبرمجة مواقع الشركات، المتاجر الإلكترونية، وصفحات الهبوط السريعة المتوافقة مع محركات البحث والهواتف.',
          deliverables: 'مواقع الشركات · المتاجر الإلكترونية · صفحات الهبوط',
        },
        {
          id: 'mobile-apps',
          number: '02.',
          title: 'تطوير تطبيقات الهواتف',
          description:
            'تطبيقات iOS وAndroid عالية الأداء متصلة بنفس نظام التصميم وجاهزة للنشر المباشر على App Store وPlay Store.',
          deliverables: 'تطبيقات iOS · Android · النشر على المتاجر',
        },
        {
          id: 'fullstack-systems',
          number: '03.',
          title: 'لوحات التحكم والربط البرمجي',
          description:
            'أنظمة إدارة متكاملة وواجهات برمجة آمنة تربط موقعك الإلكتروني وتطبيقاتك السحابية بسلاسة تامة.',
          deliverables: 'لوحات الإدارة · واجهات API · المزامنة السحابية',
        },
      ],
      items: [
        {
          id: 'code-arch',
          image: SHOWCASE_IMAGES.codeArchitecture,
          title: 'هيكلة مكونات برمجية دقيقة',
          subtitle: 'TypeScript · واجهات تفاعلية',
          caption:
            'واجهات React وTypeScript منظمة وسهلة القراءة تتولد بالتوازي مع تعديلات التصميم البصرية.',
          stack: 'TypeScript 5 · React 19 · Tailwind CSS',
          codeSnippet: `interface ScreenSurface {\n  route: 'HomeScreen';\n  theme: 'obsidian-amber';\n  targets: ('ios' | 'android' | 'web')[];\n}`,
        },
        {
          id: 'mobile-deploy',
          image: SHOWCASE_IMAGES.mobileDeployment,
          title: 'معاينة موحدة لجميع المنصات',
          subtitle: 'App Store · Play Store · الويب',
          caption:
            'اختبر استجابة الواجهات وحالات التفاعل في وقت واحد عبر الهاتف واللوحي وسطح المكتب.',
          stack: 'iOS · Android · الويب التفاعلي',
          codeSnippet: `shipcraft.publish({\n  bundleId: 'studio.shipcraft.app',\n  surfaces: ['app-store', 'play-store', 'web'],\n  syncTokens: true,\n});`,
        },
        {
          id: 'workspace-craft',
          image: SHOWCASE_IMAGES.workspaceCraft,
          title: 'استوديو برمجي هادئ وعالي التباين',
          subtitle: 'شجرة العناصر · كود فوري',
          caption:
            'بيئة عمل داكنة بإضاءة كهرمانية دافئة تبرز التدرج البصري والمنطق البرمجي بوضوح تام.',
          stack: 'شجرة بصرية · معاينة فورية',
          codeSnippet: `const workspace = createStudio({\n  canvas: '#0D0D0D',\n  accent: '#F0A24C',\n  bidirectionalSync: true,\n});`,
        },
      ],
    },
    footer: {
      brandName: 'shipcraft',
      brandBlurbLine1: 'يحافظ Shipcraft على تزامن كل واجهة،',
      brandBlurbLine2: 'حتى لا تعيد البناء من الصفر أبداً.',
      columns: {
        product: {
          heading: 'المنتج',
          links: [
            {
              id: 'preview',
              label: 'المعاينة',
              summary: 'لوحة تصميم تفاعلية ومعاينة فورية على شاشات الهاتف والويب.',
            },
            {
              id: 'features',
              label: 'المميزات',
              summary: 'شجرة عناصر ثنائية الاتجاه، تصدير كود فوري، وأنظمة ألوان موحدة.',
            },
            {
              id: 'how-it-works',
              label: 'كيف يعمل',
              summary: 'صف فكرتك، طوّرها بصرياً أو برمجياً، وانشرها على جميع المتاجر.',
            },
            {
              id: 'developers',
              label: 'للمطورين',
              summary: 'كود TypeScript نظيف ومكونات معيارية قابلة للتوسيع بحرية كاملة.',
            },
          ],
        },
        resources: {
          heading: 'المصادر',
          links: [
            {
              id: 'blog',
              label: 'المدونة',
              summary: 'مقالات هندسية حول تنسيق الواجهات والحركة وهيكلة التطبيقات.',
            },
            {
              id: 'documentation',
              label: 'التوثيق',
              summary: 'أدلة شاملة لشجرة العناصر وربط البيانات والنشر على المتاجر.',
            },
            {
              id: 'videos',
              label: 'الفيديوهات',
              summary: 'شروحات عملية لبناء تطبيق متكامل من الفكرة حتى الإطلاق.',
            },
            {
              id: 'community',
              label: 'المجتمع',
              summary: 'معرض التطبيقات المنشورة وأنماط المكونات الجاهزة.',
            },
          ],
        },
        company: {
          heading: 'الشركة',
          links: [
            {
              id: 'contact',
              label: 'تواصل معنا',
              summary: `تواصل مباشرة مع المطور والمصمم ${DEVELOPER_PROFILE.nameAr} على الرقم ${DEVELOPER_PROFILE.phone} أو البريد الإلكتروني ${DEVELOPER_PROFILE.email}.`,
            },
            {
              id: 'privacy',
              label: 'الخصوصية',
              summary: 'جميع أكوادك وملفات مشروعك محفوظة بخصوصية وملكية كاملة لك.',
            },
            {
              id: 'terms',
              label: 'شروط الخدمة',
              summary: 'شروط استخدام واضحة مع حقوق تجارية كاملة لكل تطبيق تطلقه.',
            },
          ],
        },
      },
      newsletter: {
        title: 'اشترك في نشرتنا البريدية',
        placeholder: 'jane@shipcraft.example',
        submitAria: 'اشترك في النشرة البريدية',
        note: 'يمكنك إلغاء الاشتراك في أي وقت',
        successMessage: 'تم الاشتراك بنجاح — ستصل التحديثات إلى',
      },
      bottom: {
        copyright: `©2026 ${DEVELOPER_PROFILE.nameAr} · ${DEVELOPER_PROFILE.nameEn}`,
        brand: 'Shipcraft',
        tagline: 'ابنِ تطبيقاً حقيقياً بسرعة.',
        leftHandAlt: 'يد رخامية بيضاء يسرى بإضاءة كهرمانية دافئة',
        rightHandAlt: 'يد رخامية بيضاء يمنى بإضاءة كهرمانية دافئة',
        wordmark: 'Shipcraft',
      },
    },
    modal: {
      title: 'ابدأ مشروعك على Shipcraft',
      subtitle: 'اختر المنصات المستهدفة واكتب وصفاً مختصراً لفكرة تطبيقك.',
      platformLabel: 'المنصات المستهدفة',
      platforms: ['موقع إلكتروني احترافي', 'App Store', 'Play Store', 'تطبيق ويب'],
      ideaLabel: 'ماذا تريد أن تبني؟',
      ideaPlaceholder: 'تطبيق لمتابعة المهام مع مزامنة فورية وواجهة داكنة أنيقة...',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'founder@shipcraft.example',
      launchButton: 'تهيئة مساحة العمل',
      closeAria: 'إغلاق النافذة',
      launchedTitle: 'مساحة العمل جاهزة · تم تفعيل خصم 20%',
      launchedBody: 'تم حجز خصم 20% وتجهيز هيكل المشروع الأولي للبريد',
      resetButton: 'بدء مشروع جديد',
    },
  },
};

export function getTranslation(lang: Language): TranslationContent {
  return TRANSLATIONS[lang];
}

export function toggleLanguage(current: Language): Language {
  return current === 'en' ? 'ar' : 'en';
}
