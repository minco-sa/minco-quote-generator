// All copy and data for the MINCO site. Text is taken from minco.sa (EN/AR);
// where the live site only had English, the Arabic is a direct translation.
import * as img from './images'

export type L = { en: string; ar: string }
export type Lang = 'en' | 'ar'

export const config = {
  // POST target for the RFQ form (n8n / Make / Odoo webhook). Leave empty to
  // fall back to a copy-ready message the visitor sends by WhatsApp or email.
  quoteWebhook: '',
  // Public URL of the MINCO Estimator app, shown in the menu when set.
  estimatorUrl: '',
  phone: '0554650461',
  phoneIntl: '+966554650461',
  whatsapp: 'https://wa.me/966554650461',
  email: 'info@minco.sa',
  rfqEmail: 'estimation@minco.sa',
  map: 'https://maps.app.goo.gl/2iQSyqjGvrMsuE8d6',
  directions: 'https://www.google.com/maps?cid=11349101862018565433',
  profilePdf: 'https://minco.sa/wp-content/uploads/2026/11/MINCO-Company-Profile-2025-2026.pdf',
  review: 'https://g.page/r/CTlFV20DHICdEBM/review',
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/mincoksa' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@mincoksa' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/mincoksa' },
  ],
}

export const pages = ['home', 'about', 'services', 'systems', 'projects', 'contact'] as const
export type Page = (typeof pages)[number]

export const nav: Record<Page, L> = {
  home: { en: 'Home', ar: 'الرئيسية' },
  about: { en: 'About', ar: 'من نحن' },
  services: { en: 'Services', ar: 'الخدمات' },
  systems: { en: 'Systems', ar: 'الأنظمة' },
  projects: { en: 'Projects', ar: 'المشاريع' },
  contact: { en: 'Contact', ar: 'تواصل معنا' },
}

export const ui = {
  tagline: { en: 'Aluminum & Glass Facades, Made in Riyadh', ar: 'واجهات الألمنيوم والزجاج، صُنعت في الرياض' },
  factory: { en: 'aluminum factory', ar: 'مصنع الألمنيوم' },
  readMore: { en: 'Read more', ar: 'اقرأ المزيد' },
  seeMore: { en: 'See more', ar: 'شاهد المزيد' },
  allSystems: { en: 'View all systems', ar: 'كل الأنظمة' },
  enquire: { en: 'Enquire', ar: 'استفسر' },
  requestQuote: { en: 'Request a quote', ar: 'اطلب عرض سعر' },
  companyProfile: { en: 'Company profile (PDF)', ar: 'الملف التعريفي (PDF)' },
  directions: { en: 'Get directions', ar: 'الاتجاهات إلى المصنع' },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  all: { en: 'All', ar: 'الكل' },
  estimator: { en: 'Quotation estimator', ar: 'حاسبة عروض الأسعار' },
  rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
  review: { en: 'Review us on Google', ar: 'قيّمنا على جوجل' },
  hours: { en: 'Saturday–Thursday, 7:00 AM – 4:30 PM', ar: 'من السبت إلى الخميس 7:00 ص – 4:30 م' },
  address: {
    en: '7647 Ahmad Ibn Abdul Samad St., Al Sulay, Riyadh 14275, Saudi Arabia',
    ar: '7647 شارع أحمد بن عبدالصمد، حي السلي، الرياض 14275، المملكة العربية السعودية',
  },
} satisfies Record<string, L>

export const heroWords: L[] = [
  { en: 'Design', ar: 'تصميم' },
  { en: 'Manufacture', ar: 'تصنيع' },
  { en: 'Supply', ar: 'توريد' },
  { en: 'Apply', ar: 'تركيب' },
]

export const statements: L[] = [
  {
    en: 'MINCO is a leading manufacturer of aluminum products for windows, doors, skylights, structures and curtain walls, with over 15 years of experience and expertise.',
    ar: 'مينكو مصنع رائد لمنتجات الألمنيوم للنوافذ والأبواب والسكاي لايت والهياكل والكرتن وول، بخبرة تتجاوز 15 عاماً.',
  },
  {
    en: 'From our factory in Al Sulay, Riyadh, we handle the full scope in-house: engineering and shop drawings, fabrication, installation by our own crews, and as-built drawings at handover.',
    ar: 'من مصنعنا في حي السلي بالرياض ننفّذ النطاق كاملاً داخلياً: الهندسة والمخططات التنفيذية، التصنيع، التركيب بفرقنا، ومخططات التنفيذ الفعلي عند التسليم.',
  },
]

export const stats: { value: string; label: L }[] = [
  { value: '2011', label: { en: 'Since', ar: 'منذ عام' } },
  { value: '4,620+', label: { en: 'Projects delivered', ar: 'مشروع منفّذ' } },
  { value: '750 m²', label: { en: 'Riyadh factory', ar: 'مصنع بالرياض' } },
  { value: '26', label: { en: 'MINCO systems', ar: 'نظام مينكو' } },
]

export const why = {
  title: { en: 'Why contractors and owners choose MINCO', ar: 'لماذا يختار المقاولون والملّاك مينكو' },
  items: [
    {
      h: { en: 'Accurate engineering', ar: 'هندسة دقيقة' },
      p: { en: 'Shop drawings before fabrication and as-built drawings after installation.', ar: 'مخططات تنفيذية قبل التصنيع ومخططات تنفيذ فعلي بعد التركيب.' },
    },
    {
      h: { en: 'Made in Riyadh', ar: 'صُنع في الرياض' },
      p: { en: 'Cutting and assembly in our Al Sulay factory for tighter quality and schedule control.', ar: 'القص والتجميع في مصنعنا بالسلي لضبط أدق للجودة والجدول الزمني.' },
    },
    {
      h: { en: 'Thermal & acoustic performance', ar: 'أداء حراري وصوتي' },
      p: { en: 'Approved double glazing and gaskets that keep out dust, heat and water.', ar: 'زجاج مزدوج معتمد وجوانات تمنع الغبار والحرارة والمياه.' },
    },
    {
      h: { en: 'Clear contracts', ar: 'عقود واضحة' },
      p: { en: 'Itemized BOQ and a schedule fixed in the contract once drawings are approved.', ar: 'جدول كميات مفصّل وجدول زمني يُثبت في العقد بعد اعتماد المخططات.' },
    },
  ],
}

export const projectsIntro = {
  title: { en: 'Our Projects', ar: 'مشاريعنا' },
  p: {
    en: 'We have completed more than 4,620 projects across Saudi Arabia since 2011, from private villas to commercial complexes and government projects in Riyadh, the Eastern Province, Jeddah, Abha and other regions.',
    ar: 'نفّذنا أكثر من 4,620 مشروعاً في أنحاء المملكة منذ عام 2011، من الفلل الخاصة إلى المجمعات التجارية والمشاريع الحكومية في الرياض والمنطقة الشرقية وجدة وأبها ومناطق أخرى.',
  },
}

// ---------------------------------------------------------------- Services
export const services = [
  {
    key: 'design',
    h: { en: 'Design', ar: 'التصميم' },
    p: {
      en: 'Our expert engineering team delivers precise shop drawings and advanced architectural visualizations for custom aluminum and glass facades. We ensure every structural glazing and curtain wall design meets Saudi building codes and your aesthetic vision before manufacturing begins.',
      ar: 'يقدّم فريقنا الهندسي مخططات تنفيذية دقيقة وتصورات معمارية متقدمة لواجهات الألمنيوم والزجاج حسب الطلب. نتأكد من مطابقة كل تصميم للزجاج الإنشائي والكرتن وول لكود البناء السعودي ولرؤيتك الجمالية قبل بدء التصنيع.',
    },
    steps: [
      { en: 'Shop drawing', ar: 'المخططات التنفيذية' },
      { en: 'Material index list', ar: 'قائمة فهرس المواد' },
      { en: 'Material submittal', ar: 'اعتماد المواد' },
    ],
  },
  {
    key: 'manufacture',
    h: { en: 'Manufacture', ar: 'التصنيع' },
    p: {
      en: "Operating from our advanced facility in Riyadh's Al-Sulay district, we fabricate premium architectural systems using high-quality profiles like Saraya, Royal, and Gutmann. Our precision machinery ensures structural integrity, durability, and strict adherence to project specifications.",
      ar: 'من منشأتنا المتقدمة في حي السلي بالرياض نصنّع أنظمة معمارية فاخرة بقطاعات عالية الجودة مثل سرايا ورويال وGutmann. تضمن معداتنا الدقيقة السلامة الإنشائية والمتانة والالتزام التام بمواصفات المشروع.',
    },
    steps: [
      { en: 'Execution schedule', ar: 'الجدول الزمني للتنفيذ' },
      { en: 'Procurement', ar: 'المشتريات' },
      { en: 'Site visits & mobilization', ar: 'زيارات الموقع والتجهيز' },
    ],
  },
  {
    key: 'supply',
    h: { en: 'Supply', ar: 'التوريد' },
    p: {
      en: 'We provide a robust supply chain for bulk aluminum and glass facade materials across Saudi Arabia. From standard window profiles to specialized SG-50 curtain wall components, we guarantee on-time delivery to keep your construction schedules firmly on track.',
      ar: 'نوفّر سلسلة إمداد قوية لمواد واجهات الألمنيوم والزجاج بالجملة في أنحاء المملكة. من قطاعات النوافذ القياسية إلى مكونات الكرتن وول SG-50 المتخصصة، نضمن التسليم في الموعد للحفاظ على جدول مشروعك.',
    },
    steps: [{ en: 'Site survey & measurement', ar: 'الرفع المساحي والقياسات' }],
  },
  {
    key: 'apply',
    h: { en: 'Apply', ar: 'التركيب' },
    p: {
      en: 'Our specialized installation teams execute complex facade applications with meticulous precision. Whether installing structural skylights or heavy-duty sliding doors, we deliver secure, weather-tight, and flawless installations backed by dedicated project management.',
      ar: 'تنفّذ فرق التركيب المتخصصة لدينا أعمال الواجهات المعقدة بدقة متناهية. سواء في تركيب السكاي لايت الإنشائي أو أبواب السحاب الثقيلة، نسلّم تركيبات آمنة ومحكمة ضد العوامل الجوية مع إدارة مشروع مخصصة.',
    },
    steps: [],
  },
]

export const whatHow = [
  {
    h: { en: 'What we do', ar: 'ماذا نفعل' },
    p: {
      en: 'MINCO is keen on providing its clients complete, tested, and approved international aluminum systems such as curtain walls, hinged and sliding doors, and windows.',
      ar: 'تحرص مينكو على تزويد عملائها بأنظمة ألمنيوم عالمية كاملة ومختبرة ومعتمدة مثل الكرتن وول والأبواب المفصلية والسحاب والنوافذ.',
    },
  },
  {
    h: { en: 'How we do it', ar: 'كيف نعمل' },
    p: {
      en: 'We, at MINCO, are ready for future challenges. Our skilled teams always aim for ongoing improvement and offer the market a wide range of innovative solutions in terms of high tech engineering, safe environment, and professional site management.',
      ar: 'نحن في مينكو مستعدون لتحديات المستقبل. تسعى فرقنا الماهرة دائماً إلى التطوير المستمر وتقدّم للسوق مجموعة واسعة من الحلول المبتكرة في الهندسة المتقدمة وبيئة العمل الآمنة وإدارة المواقع باحتراف.',
    },
  },
]

export const contractors = {
  eyebrow: { en: 'For contractors & consultants', ar: 'للمقاولين والاستشاريين' },
  title: { en: 'Quotation within 24 working hours', ar: 'عرض السعر خلال 24 ساعة عمل' },
  p: {
    en: 'Aluminium & glazing package partner for Riyadh contractors, fabricated in our Al-Sulay factory. Quotation within 24 working hours of receiving complete drawings or BOQ. Warranty up to 20 years.',
    ar: 'شريك الألمنيوم والزجاج لمشاريع المقاولين في الرياض، بتصنيع في مصنعنا بحي السلي. عرض سعر خلال 24 ساعة عمل من استلام المخططات أو جدول الكميات كاملة. ضمان حتى 20 سنة.',
  },
  steps: [
    {
      h: { en: 'RFQ received', ar: 'استلام الطلب' },
      p: { en: 'Send drawings and BOQ to estimation@minco.sa; we acknowledge with a reference number.', ar: 'ترسل المخططات وجدول الكميات إلى estimation@minco.sa ونؤكد الاستلام برقم مرجعي.' },
    },
    {
      h: { en: 'Engineering review', ar: 'المراجعة الفنية' },
      p: { en: 'Our engineers review the specification and match it to a MINCO system.', ar: 'يراجع فريقنا الهندسي المواصفات ويقترح النظام المناسب من أنظمة مينكو.' },
    },
    {
      h: { en: 'Technical & commercial offer', ar: 'العرض الفني والمالي' },
      p: { en: 'Itemised offer with unit rates and specifications, valid 20 days.', ar: 'عرض مفصّل بالبنود وأسعار الوحدات والمواصفات، صالح 20 يوماً.' },
    },
  ],
  packageTitle: { en: 'What counts as a complete package', ar: 'ما المطلوب لعرض خلال 24 ساعة؟' },
  package: [
    { en: 'Elevations & sections (PDF / DWG)', ar: 'مخططات الواجهات والمقاطع (PDF / DWG)' },
    { en: 'Opening schedule or BOQ', ar: 'جدول الفتحات أو جدول الكميات' },
    { en: 'Aluminium & glazing specification', ar: 'المواصفات الفنية للألمنيوم والزجاج' },
    { en: 'Project location & target programme', ar: 'موقع المشروع والبرنامج الزمني المتوقع' },
  ],
}

// ----------------------------------------------------------------- Systems
export type FamilyKey = 'cw' | 'win' | 'door' | 'sky' | 'clad' | 'rail'

export const families: { key: FamilyKey; name: L; desc: L; codes: string[] }[] = [
  {
    key: 'cw',
    name: { en: 'Curtain Wall & Structural Glazing', ar: 'الكرتن وول والزجاج الإنشائي' },
    desc: { en: 'Stick, unitised & structural glazing facades.', ar: 'واجهات ستيك ويونيتايز وزجاج إنشائي للمباني التجارية والحكومية.' },
    codes: ['CW50', 'CW125', 'SG50', 'UN65'],
  },
  {
    key: 'win',
    name: { en: 'Windows', ar: 'النوافذ' },
    desc: { en: 'Hinged, tilt, sliding and lift-&-slide, thermal-break options.', ar: 'مفصلي وقلاب وسحاب ورفع وسحب، مع خيارات الكاسر الحراري.' },
    codes: ['HW40', 'HW52', 'HW60', 'SL94', 'SL120', 'LS150'],
  },
  {
    key: 'door',
    name: { en: 'Doors', ar: 'الأبواب' },
    desc: { en: 'Heavy-duty hinged, pivot and folding doors.', ar: 'أبواب مفصلية للحركة العالية، أبواب محورية، وأبواب قابلة للطي.' },
    codes: ['HD45', 'HD56', 'HD64', 'PV100', 'FD70'],
  },
  {
    key: 'sky',
    name: { en: 'Skylights', ar: 'السكاي لايت' },
    desc: { en: 'Fixed and motorised skylights incl. waterproofing.', ar: 'أسقف زجاجية ثابتة ومتحركة مع العزل المائي.' },
    codes: ['SK50', 'SK60'],
  },
  {
    key: 'clad',
    name: { en: 'Louvres & Cladding', ar: 'اللوفرات والكلادينج' },
    desc: { en: 'Aluminium louvres, ACP and A2 non-combustible cladding.', ar: 'لوفرات ألمنيوم وألواح كلادينج ACP و A2 غير قابلة للاشتعال.' },
    codes: ['LV50', 'LV80', 'CL03', 'CL04'],
  },
  {
    key: 'rail',
    name: { en: 'Handrails & Partitions', ar: 'الدرابزين والقواطع' },
    desc: { en: 'Glass balustrades, office glass partitions, pergolas.', ar: 'درابزين زجاجي، قواطع زجاجية للمكاتب، وبرجولات.' },
    codes: ['HR12', 'HR40', 'GP10', 'FL12', 'PG120'],
  },
]

export const applications: { name: L; src: string }[] = [
  { name: { en: 'Curtain Wall Systems', ar: 'قطاعات كرتن وول' }, src: img.sysCurtain },
  { name: { en: 'Glazing Systems', ar: 'واجهات زجاجية' }, src: img.sysGlazing },
  { name: { en: 'Cladding Systems', ar: 'كلادينج ألمنيوم' }, src: img.sysCladding },
  { name: { en: 'Skylight Systems', ar: 'سكاي لايت' }, src: img.sysSkylight },
  { name: { en: 'Pivot Door Systems', ar: 'أبواب محورية' }, src: img.sysPivot },
  { name: { en: 'Louver Systems', ar: 'لوفرات ألمنيوم' }, src: img.sysLouver },
  { name: { en: 'Handrail Systems', ar: 'درابزين زجاجي' }, src: img.sysHandrail },
  { name: { en: 'Pergola Systems', ar: 'برجولة ألمنيوم' }, src: img.sysPergola },
]

export const solutions: { h: L; p: L }[] = [
  {
    h: { en: 'Curtain Walls & Structural Glazing', ar: 'الكرتن وول والزجاج الإنشائي' },
    p: {
      en: "Glass facades for offices, retail and modern villas using Gutmann F50 and SG-50 systems with insulated, solar-control double glazing suited to Riyadh's heat.",
      ar: 'واجهات زجاجية للمكاتب والمحلات والفلل الحديثة بأنظمة Gutmann F50 و SG-50 مع زجاج مزدوج عازل للحرارة يناسب حرارة الرياض.',
    },
  },
  {
    h: { en: 'Thermally Insulated Windows & Doors', ar: 'نوافذ وأبواب معزولة حرارياً' },
    p: {
      en: 'Sliding, casement and tilt-turn windows and doors in Saraya, Royal and Gutmann SC89 profiles with thermal and acoustic insulation and tempered double glazing.',
      ar: 'نوافذ وأبواب سحاب ومفصلي وقلّاب بقطاعات سرايا ورويال و Gutmann SC89 مع عزل حراري وصوتي وزجاج مزدوج مقسّى.',
    },
  },
  {
    h: { en: 'Skylights & Glass Roofs', ar: 'السكاي لايت والأسقف الزجاجية' },
    p: {
      en: 'Structural skylights on steel-reinforced Gutmann profiles with safety double glazing: natural light without heat gain or leaks.',
      ar: 'سكاي لايت إنشائي على قطاعات Gutmann مدعّمة بالحديد مع زجاج أمان مزدوج: إضاءة طبيعية بلا حرارة أو تسريب.',
    },
  },
  {
    h: { en: 'Cladding & Glass Partitions', ar: 'الكلادينج والقواطع الزجاجية' },
    p: {
      en: 'ACP, FR and A2 aluminum cladding, tempered-glass office partitions, and powder coating in any RAL color.',
      ar: 'كلادينج ألمنيوم ACP و FR و A2، قواطع مكاتب من الزجاج المقسّى، ودهان بودرة بأي لون RAL.',
    },
  },
]

export const colours = {
  title: { en: 'Any RAL colour', ar: 'أي لون RAL' },
  p: {
    en: 'Profiles and cladding are powder coated in any RAL color. Visitors can review profile and glass samples at the factory.',
    ar: 'تُدهن القطاعات والكلادينج بالبودرة بأي لون RAL. يمكن للزوار معاينة عينات القطاعات والزجاج في المصنع.',
  },
  // RAL classic references commonly specified for facades; hex values are screen approximations.
  swatches: [
    { ral: 'RAL 9016', hex: '#f1f0ea' },
    { ral: 'RAL 9006', hex: '#a1a1a0' },
    { ral: 'RAL 7016', hex: '#383e42' },
    { ral: 'RAL 9005', hex: '#0e0e10' },
    { ral: 'RAL 8019', hex: '#3d3635' },
    { ral: 'RAL 1035', hex: '#908370' },
  ],
}

// ---------------------------------------------------------------- Projects
export const projects: { name: L; src: string }[] = [
  { name: { en: 'Saudi Electricity Company, Exit 16 Facade, Riyadh', ar: 'الشركة السعودية للكهرباء، واجهة مخرج 16، الرياض' }, src: img.pSec },
  { name: { en: 'King Khalid International Airport, Terminal 4', ar: 'مطار الملك خالد الدولي، الصالة 4' }, src: img.pKkia },
  { name: { en: 'Commercial Facades Project, Al-Janadriyah, Riyadh', ar: 'مشروع واجهات تجارية، حي الجنادرية، الرياض' }, src: img.pJanadriyah },
  { name: { en: 'Saudi Arabia Railways (SAR)', ar: 'الخطوط الحديدية السعودية (سار)' }, src: img.pSar },
  { name: { en: 'Saudi Customs, Al Batha Port', ar: 'الجمارك السعودية، منفذ البطحاء' }, src: img.pCustoms },
  { name: { en: 'Al Bustan 60 Villas', ar: 'Al Bustan 60 Villas' }, src: img.pBustan },
  { name: { en: 'Town Center', ar: 'Town Center' }, src: img.pTown },
  { name: { en: 'Cartaba Park', ar: 'Cartaba Park' }, src: img.pCartaba },
  { name: { en: 'Boudl Hotel, Main Building', ar: 'Boudl Hotel, Main Building' }, src: img.pBoudl },
  { name: { en: 'Sobol Commercial Complex', ar: 'Sobol Commercial Complex' }, src: img.pSobol },
  { name: { en: 'Skylight, Al Rayyan Hotel, Khurais Mall', ar: 'Skylight, Al Rayyan Hotel, Khurais Mall' }, src: img.pRayyan },
  { name: { en: 'Al-Attas Commercial Residential Complex', ar: 'Al-Attas Commercial Residential Complex' }, src: img.pAttas },
  { name: { en: 'Charitable Society for the Treatment of Patients', ar: 'Charitable Society for the Treatment of Patients' }, src: img.pCharity },
  { name: { en: 'Building, Al Fawzan Real Estate', ar: 'Building, Al Fawzan Real Estate' }, src: img.pFawzan },
  { name: { en: 'Emaar Investigation Co., Ltd.', ar: 'Emaar Investigation Co., Ltd.' }, src: img.pEmaar },
  { name: { en: 'Al Awaidh Contracting Company', ar: 'Al Awaidh Contracting Company' }, src: img.pAwaidh },
  { name: { en: 'Earth Market Contracting Company', ar: 'Earth Market Contracting Company' }, src: img.pEarth },
  { name: { en: 'Palace: His Highness Prince', ar: 'Palace: His Highness Prince' }, src: img.pPalace },
  { name: { en: 'Jadwa Al-Basateen Company', ar: 'Jadwa Al-Basateen Company' }, src: img.pJadwa },
  { name: { en: 'Baghlaf Al Zafer Holding Group', ar: 'Baghlaf Al Zafer Holding Group' }, src: img.pBaghlaf },
  { name: { en: 'Al Adwan Real Estate', ar: 'Al Adwan Real Estate' }, src: img.pAdwan },
  { name: { en: 'Jarir Contracting Company', ar: 'Jarir Contracting Company' }, src: img.pJarir },
]

export const clients = [
  'Saudi Customs', 'Saudi Arabia Railways (SAR)', 'Riyad Bank', 'Ministry of Health', 'Jarir Bookstore',
  'Riyadh Airports', 'Astra Construction', 'Albasateen Villas', 'Safa',
]
export const partners = ['Technal', 'Schüco', 'Installux', 'Komate', 'Guardian Glass', 'Master']

// ------------------------------------------------------------------- About
export const about = {
  whoTitle: { en: 'Who we are', ar: 'من نحن' },
  who: [
    {
      en: 'MINCO is a leading manufacturer of aluminum products for various applications, such as windows, doors, skylights, structures, and curtain walls. With over 15 years of experience and expertise, MINCO offers high-quality products that meet the needs and expectations of its customers.',
      ar: 'مينكو مصنع رائد لمنتجات الألمنيوم لمختلف التطبيقات مثل النوافذ والأبواب والسكاي لايت والهياكل والكرتن وول. بخبرة تتجاوز 15 عاماً، تقدّم مينكو منتجات عالية الجودة تلبي احتياجات وتوقعات عملائها.',
    },
    {
      en: "MINCO's aluminum factory is equipped with advanced technology and machinery, ensuring efficiency and reliability in every stage of production. MINCO's aluminum products are designed to be durable, lightweight, and aesthetically pleasing, enhancing the appearance and performance of any building or project.",
      ar: 'مصنع مينكو للألمنيوم مجهّز بتقنيات ومعدات متقدمة تضمن الكفاءة والموثوقية في كل مرحلة من مراحل الإنتاج. صُمّمت منتجات مينكو لتكون متينة وخفيفة الوزن وجميلة المظهر، لتعزّز مظهر وأداء أي مبنى أو مشروع.',
    },
  ],
  fleetTitle: { en: 'Our equipment and industrial fleet', ar: 'معداتنا وأسطولنا الصناعي' },
}

// ----------------------------------------------------------------- Contact
export const contact = {
  title: { en: 'Get in touch with our expert team', ar: 'تواصل مع فريق خبرائنا' },
  p: {
    en: "Connect with our expert team to receive personalized guidance and professional support for all your aluminum and metalwork needs. We're here to help you find the best solutions for your projects.",
    ar: 'تواصل مع فريق خبرائنا للحصول على إرشاد مخصص ودعم احترافي لكل احتياجاتك من أعمال الألمنيوم والمعادن. نحن هنا لمساعدتك في إيجاد أفضل الحلول لمشاريعك.',
  },
  rfqTitle: { en: 'Send your drawings, receive the offer', ar: 'ارفع المخططات واستلم العرض' },
  scopes: [
    { en: 'Curtain wall / Structural glazing', ar: 'كرتن وول / زجاج إنشائي' },
    { en: 'Windows & doors', ar: 'نوافذ وأبواب' },
    { en: 'Skylights', ar: 'سكاي لايت' },
    { en: 'Cladding & louvres', ar: 'كلادينج ولوفرات' },
    { en: 'Handrails & partitions', ar: 'درابزين وقواطع' },
    { en: 'Full aluminium & glass package', ar: 'باقة الألمنيوم والزجاج كاملة' },
  ],
  fields: {
    name: { en: 'Full name', ar: 'الاسم الكامل' },
    company: { en: 'Company', ar: 'الشركة' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    mobile: { en: 'Mobile', ar: 'الجوال' },
    project: { en: 'Project name', ar: 'اسم المشروع' },
    location: { en: 'Location', ar: 'الموقع' },
    scope: { en: 'Scope', ar: 'نوع الأعمال' },
    notes: { en: 'Specification, notes or file link', ar: 'المواصفات / ملاحظات / رابط الملفات' },
  },
  filesNote: {
    en: 'Drawings and BOQ: paste a download link (WeTransfer / Google Drive) in the notes, or attach them to your email.',
    ar: 'المخططات وجدول الكميات: ضع رابط التحميل (WeTransfer / Google Drive) في الملاحظات أو أرفقها بالبريد.',
  },
  send: { en: 'Send request', ar: 'إرسال الطلب' },
  sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  sent: { en: 'Request received. We will reply with a reference number.', ar: 'تم استلام الطلب. سنرد عليك برقم مرجعي.' },
  fallback: {
    en: 'Your request is ready. Copy it and send it by WhatsApp or to estimation@minco.sa.',
    ar: 'طلبك جاهز. انسخه وأرسله عبر واتساب أو إلى estimation@minco.sa.',
  },
  failed: {
    en: 'The request could not be sent online. Copy it and send it by WhatsApp or to estimation@minco.sa.',
    ar: 'تعذّر إرسال الطلب عبر الموقع. انسخه وأرسله عبر واتساب أو إلى estimation@minco.sa.',
  },
  copy: { en: 'Copy request', ar: 'نسخ الطلب' },
  copied: { en: 'Copied', ar: 'تم النسخ' },
  whatsapp: { en: 'Open WhatsApp', ar: 'فتح واتساب' },
  faqTitle: { en: 'FAQ: aluminum & facade works in Riyadh', ar: 'أسئلة شائعة: أعمال الألمنيوم والواجهات في الرياض' },
  faq: [
    {
      q: { en: 'Where is the MINCO aluminum factory in Riyadh?', ar: 'أين يقع مصنع مينكو للألمنيوم في الرياض؟' },
      a: {
        en: '7647 Ahmad Ibn Abdul Samad St., Al Sulay, Riyadh 14275. Open Saturday–Thursday, 7:00 AM – 4:30 PM; visitors can review profile and glass samples.',
        ar: '7647 شارع أحمد بن عبدالصمد، حي السلي، الرياض 14275. الدوام من السبت إلى الخميس 7:00 ص – 4:30 م، ويمكن للزوار معاينة عينات القطاعات والزجاج.',
      },
    },
    {
      q: { en: 'How many projects has MINCO completed?', ar: 'كم مشروعاً نفّذت مينكو؟' },
      a: {
        en: 'More than 4,620 projects since 2011 across Riyadh, the Eastern Province, Jeddah, Abha and other regions of Saudi Arabia.',
        ar: 'أكثر من 4,620 مشروعاً منذ 2011 في الرياض والمنطقة الشرقية وجدة وأبها ومناطق أخرى.',
      },
    },
    {
      q: { en: 'How long do supply and installation take?', ar: 'كم تستغرق مدة التوريد والتركيب؟' },
      a: {
        en: 'Shop drawings start right after contract signing; the supply and installation schedule is set in the contract based on project size, after drawing approval and the down payment.',
        ar: 'تبدأ المخططات التنفيذية مباشرة بعد توقيع العقد، ويُحدَّد جدول التوريد والتركيب في العقد حسب حجم المشروع بعد اعتماد المخططات واستلام الدفعة المقدمة.',
      },
    },
  ],
}

export { img }
