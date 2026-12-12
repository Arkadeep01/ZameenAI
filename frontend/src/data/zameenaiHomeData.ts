import type { Language } from '../utils/types';

/* ============================================================================
   ZAMEENAI HOME PAGE — Sovereign Cartographic Command Experience
   Centralised data configuration for the public landing page.
   ============================================================================ */

/* -------------------------------------------------------------------------- */
/*  Brand & Identity                                                          */
/* -------------------------------------------------------------------------- */
export const ZAMEENAI_BRAND = {
  name: 'ZAMEENAI',
  version: 'v2.4 GOV',
  taglineEn: 'Real-Time Intelligent National Land Acquisition, Digitization, Validation & Management System',
  subtitleEn: 'End-to-End Digital Monitoring and Decision Support under DILRMP 2.0 • RFCTLARR Act 2013 Compliant',
  mandateEn:
    'Real-Time Intelligent National Land Acquisition, Digitization, Validation & Management System for End-to-End Digital Monitoring and Decision Support under DILRMP 2.0, Department of Land Resources, Ministry of Rural Development, Government of India.',
} as const;

/* -------------------------------------------------------------------------- */
/*  Gazette Ticker                                                            */
/* -------------------------------------------------------------------------- */
export const TICKER_NOTICES: Array<{ text: string; textHi: string; textBn: string }> = [
  {
    text: 'Gazette: RFCTLARR Act Section 11(1) notification published for Delhi-Amritsar-Katra Expressway Package 4',
    textHi: 'राजपत्र: दिल्ली-अमृतसर-कटरा एक्सप्रेसवे पैकेज 4 हेतु धारा 11(1) अधिसूचना जारी',
    textBn: 'গেজেট: দিল্লি-অমৃতসর-কাটরা এক্সপ্রেসওয়ে প্যাকেজ ৪ এর জন্য ধারা ১১(১) বিজ্ঞপ্তি প্রকাশিত',
  },
  {
    text: 'Digital India Land Records: 28 States successfully onboarded on ZameenAI Unified RoR Grid',
    textHi: 'डिजिटल इंडिया भूमि अभिलेख: 28 राज्य ज़मीन एआई एकीकृत आरओआर ग्रिड पर सफलतापूर्वक जुड़े',
    textBn: 'ডিজিটাল ইন্ডিয়া ভূমি রেকর্ড: ২৮টি রাজ্য জামিন এআই ইউনিফাইড আরওআর গ্রিডে সফলভাবে যুক্ত',
  },
  {
    text: 'PFMS Direct Disbursal: Over ₹68,000 Crore credited directly to verified Aadhaar-linked farmer accounts',
    textHi: 'पीएफएमएस प्रत्यक्ष अंतरण: 68,000 करोड़ रुपये से अधिक सीधे किसानों के बैंक खातों में अंतरित',
    textBn: 'পিএফএমএস ডাইরেক্ট বিতরণ: ৬৮,০০০ কোটি টাকার বেশি যাচাইকৃত আধার-লিংকড কৃষক অ্যাকাউন্টে সরাসরি জমা',
  },
  {
    text: 'DILRMP Advisory: Drone-assisted aerial LiDAR survey completed for 1,200 km railway freight alignment',
    textHi: 'डीआईएलआरएमपी परामर्श: 1,200 किमी रेल कॉरिडोर हेतु ड्रोन-आधारित लिडार सर्वेक्षण संपन्न',
    textBn: 'ডিআইএলআরএমপি পরামর্শ: ১,২০০ কিমি রেল फ्रেট অ্যালাইনমেন্টের জন্য ড্রোন-সহায়তা প্রাপ্ত লিডার সার্ভে সম্পন্ন',
  },
];

/* -------------------------------------------------------------------------- */
/*  Interactive Cadastral Parcels (Command Deck)                              */
/* -------------------------------------------------------------------------- */
export interface CadastralParcel {
  id: string;
  khasra: string;
  label: string;
  geoCoords: string;
  village: string;
  area: string;
  owner: string;
  award: string;
  stageIdx: number;
  coords: [number, number];
  color: string;
  ocrScore: string;
  gisDrift: string;
  status: 'PAID' | 'AWARD' | 'SEC_19' | 'OCR_SYNC';
  statusLabel: string;
}

export const CADASTRAL_PARCELS: CadastralParcel[] = [
  {
    id: 'LA-UP-2025-0842',
    khasra: 'Khasra 142/1',
    label: '142/1',
    geoCoords: '28.3412° N, 77.5491° E',
    village: 'Jewar Khurd, Gautam Buddh Nagar (UP)',
    area: '1.84 Hectares (Irrigated Agricultural)',
    owner: 'Rameshwar Singh & 2 Co-sharers',
    award: '₹1,48,20,000 (PFMS Cleared)',
    stageIdx: 3,
    coords: [120, 155],
    color: '#10B981',
    ocrScore: '99.6%',
    gisDrift: '0.42m (Aligned)',
    status: 'PAID',
    statusLabel: 'PAID',
  },
  {
    id: 'LA-UP-2025-0843',
    khasra: 'Khasra 142/2',
    label: '142/2',
    geoCoords: '28.3428° N, 77.5514° E',
    village: 'Jewar Khurd, Gautam Buddh Nagar (UP)',
    area: '2.40 Hectares (Multi-Crop)',
    owner: 'Smt. Savitri Devi w/o Late Harpal',
    award: '₹1,93,40,000 (Award Signed)',
    stageIdx: 3,
    coords: [242, 128],
    color: '#38BDF8',
    ocrScore: '99.2%',
    gisDrift: '0.68m (Aligned)',
    status: 'AWARD',
    statusLabel: 'AWARD',
  },
  {
    id: 'LA-MH-2025-1109',
    khasra: 'Khasra 143/A',
    label: '143/A',
    geoCoords: '18.5814° N, 73.9822° E',
    village: 'Wagholi Sector, Pune Ring Road (MH)',
    area: '3.12 Hectares (Semi-Urban)',
    owner: 'Prakash Kulkarni & Family Trust',
    award: '₹4,12,80,000 (Sec 19 Published)',
    stageIdx: 2,
    coords: [372, 102],
    color: '#F59E0B',
    ocrScore: '98.9%',
    gisDrift: '0.91m (Verified)',
    status: 'SEC_19',
    statusLabel: 'SEC 19',
  },
  {
    id: 'LA-UP-2025-0849',
    khasra: 'Khasra 144/B',
    label: '144/B',
    geoCoords: '28.3465° N, 77.5560° E',
    village: 'Dayanatpur, Gautam Buddh Nagar (UP)',
    area: '0.95 Hectares (Residential / Abadi)',
    owner: 'Mohd. Irfan & Co-sharers',
    award: '₹86,50,000 (RoR OCR Synced)',
    stageIdx: 1,
    coords: [502, 76],
    color: '#C084FC',
    ocrScore: '99.4%',
    gisDrift: '1.05m (Synced)',
    status: 'OCR_SYNC',
    statusLabel: 'OCR SYNC',
  },
];

/* -------------------------------------------------------------------------- */
/*  RFCTLARR Statutory Stepper                                                */
/* -------------------------------------------------------------------------- */
export interface StatutoryStage {
  badge: string;
  ocr: string;
  ocrWidth: string;
  sub1: string;
  sla: string;
  slaWidth: string;
  sub2: string;
}

export const STATUTORY_STAGES: StatutoryStage[] = [
  {
    badge: 'STAGE 1/4: SEC 4(1) SOCIAL IMPACT ASSESSMENT',
    ocr: '98.7% F1',
    ocrWidth: '98.7%',
    sub1: 'Gram Sabha SIA Consultation Completed',
    sla: 'Completed On-Time',
    slaWidth: '100%',
    sub2: 'Gazette Ref: S.O. 1104(E) • SIA Expert Group Cleared',
  },
  {
    badge: 'STAGE 2/4: SEC 11(1) PRELIMINARY NOTIFICATION',
    ocr: '99.1% F1',
    ocrWidth: '99.1%',
    sub1: 'Mutation Freeze Active • RoR Records Locked',
    sla: '21 Days Ahead',
    slaWidth: '96%',
    sub2: 'Gazette Ref: S.O. 1922(E) • Joint Measurement Scheduled',
  },
  {
    badge: 'STAGE 3/4: SEC 19(1) FINAL DECLARATION',
    ocr: '99.3% F1',
    ocrWidth: '99.3%',
    sub1: 'All Sec 15 Objections Heard & Disposed',
    sla: '18 Days Ahead',
    slaWidth: '94%',
    sub2: 'Gazette Ref: S.O. 2419(E) • R&R Scheme Approved',
  },
  {
    badge: 'STAGE 4/4: SEC 23 AWARD & PFMS DBT PAYOUT',
    ocr: '99.4% F1',
    ocrWidth: '99.4%',
    sub1: '0 Mutation Conflicts • 100% Aadhaar Seeded',
    sla: '14 Days Ahead',
    slaWidth: '92%',
    sub2: 'Gazette Ref: S.O. 2841(E) • Signed by CALA',
  },
];

export const STEP_PILLS = ['Sec 4(1) SIA', 'Sec 11 Prelim', 'Sec 19 Decl.', 'Award & DBT'];

/* -------------------------------------------------------------------------- */
/*  Institutional Framework Rail (5 nodes)                                    */
/* -------------------------------------------------------------------------- */
export interface InfrastructureNode {
  id: string;
  label: string;
  title: string;
  desc: string;
  descHi: string;
  descBn: string;
  iconKey: 'layers' | 'database' | 'cloud' | 'globe' | 'landmark';
  accent: 'emerald' | 'sky' | 'indigo' | 'blue';
}

export const INFRASTRUCTURE_NODES: InfrastructureNode[] = [
  {
    id: 'dilrmp',
    label: 'CORE PROGRAM',
    title: 'DILRMP 2.0',
    desc: 'Digital India Land Records Modernization Programme',
    descHi: 'डिजिटल इंडिया भू-अभिलेख आधुनिकीकरण कार्यक्रम',
    descBn: 'ডিজিটাল ইন্ডিয়া ভূমি রেকর্ড আধুনিকীকরণ প্রোগ্রাম',
    iconKey: 'layers',
    accent: 'emerald',
  },
  {
    id: 'lrms',
    label: 'STATE ROR SYNC',
    title: 'LRMS & Bhu-Naksha',
    desc: 'Unified State Land Records & Cadastral Vector Sync',
    descHi: 'एकीकृत राज्य भू-अभिलेख एवं कैडस्ट्रल वेक्टर सिंक',
    descBn: 'একীকृत রাজ্য ভূমি রেকর্ড ও ক্যাডাস্ট্রাল ভেক্টর সিঙ্ক',
    iconKey: 'database',
    accent: 'sky',
  },
  {
    id: 'meghraj',
    label: 'GI CLOUD HOSTED',
    title: 'NIC MeghRaj Cloud',
    desc: 'Sovereign MeitY-Empaneled Cloud Infrastructure',
    descHi: 'सार्वभौमिक MeitY-मान्यता प्राप्त क्लाउड इंफ्रास्ट्रक्चर',
    descBn: 'সার্বভৌম MeitY-মান্য ক্লাউড ইনফ্রাস্ট্রাকচার',
    iconKey: 'cloud',
    accent: 'indigo',
  },
  {
    id: 'bhuvan',
    label: 'SPATIAL ENGINE',
    title: 'ISRO Bhuvan GIS',
    desc: 'Sub-Meter Satellite Ortho-Rectification & RoW Overlay',
    descHi: 'उप-मिटर उपग्रह ऑर्थो-रेक्टिफिकेशन एवं RoW ओवरले',
    descBn: 'উপ-মিটার স্যাটেলাইট অর্থো-রেক্টিফিকেশন ও RoW ওভারলে',
    iconKey: 'globe',
    accent: 'indigo',
  },
  {
    id: 'pfms',
    label: 'ZERO-LEAKAGE DBT',
    title: 'PFMS Treasury',
    desc: 'Aadhaar-Bridged Direct Compensation Disbursement',
    descHi: 'आधार-ब्रिज्ड प्रत्यक्ष क्षतिपूर्ति वितरण',
    descBn: 'আধার-ব্রিজড সরাসরি ক্ষতিপূরণ বিতরণ',
    iconKey: 'landmark',
    accent: 'emerald',
  },
];

/* -------------------------------------------------------------------------- */
/*  Strategic Paradigm Shift (3 columns)                                      */
/* -------------------------------------------------------------------------- */
export interface ParadigmStep {
  stepNumber: string;
  title: string;
  titleHi: string;
  titleBn: string;
  tag: string;
  tagHi: string;
  tagBn: string;
  points: string[];
  pointsHi: string[];
  pointsBn: string[];
  icon: string;
  statusBadge: string;
  statusBadgeHi: string;
  statusBadgeBn: string;
  color: 'rose' | 'blue' | 'emerald';
  sub: string;
}

export const PARADIGM_STEPS: ParadigmStep[] = [
  {
    stepNumber: '01',
    title: 'Fragmented Records',
    titleHi: 'अव्यवस्थित एवं खंडित अभिलेख',
    titleBn: 'অব্যবস্থাপিত ও খণ্ডিত রেকর্ড',
    tag: 'Legacy Challenge',
    tagHi: 'पारंपरिक समस्या',
    tagBn: 'ঐতিহাসিক সমস্যা',
    points: [
      'Disparate paper RoRs across states (Jamabandi, Khatoni, 7/12, Patta).',
      'Un-reconciled boundary demarcations leading to prolonged civil litigation.',
      'Manual, opaque compensation calculation causing citizen distrust.',
    ],
    pointsHi: [
      'विभिन्न राज्यों में अलग-अलग प्रारूप (जमाबंदी, खतौनी, 7/12, पट्टा)।',
      'अस्पष्ट सीमांकन जिससे वर्षों तक कानूनी विवाद एवं परियोजना विलंब।',
      'मैन्युअल और अपारदर्शी मुआवजा गणना प्रणाली।',
    ],
    pointsBn: [
      'বিভিন্ন রাজ্যে বিভিন্ন ফরম্যাটে রেকর্ড (জমাবন্দি, খতিয়ান, ৭/১২, পট্টা)।',
      'অস্পষ্ট সীমানির্ধারণ যেটি বছরের পর বছর লీগ্যাল বিবাদ ও প্রকল্প বিলম্বের কারণ।',
      'ম্যানুয়াল ও অপারদর্শী ক্ষতিপূরণ গণনা পদ্ধতি।',
    ],
    icon: 'Layers',
    statusBadge: 'Legacy Burden',
    statusBadgeHi: 'पारंपरिक बाधा',
    statusBadgeBn: 'ঐতিহাসিক বাধা',
    color: 'rose',
    sub: 'Avg. Acquisition Cycle: 28+ Months',
  },
  {
    stepNumber: '02',
    title: 'AI Digitization & OCR',
    titleHi: 'एआई डिजिटलीकरण एवं ओसीआर',
    titleBn: 'এআই ডিজিটাইজেশন ও ওসিআর',
    tag: 'ZameenAI Core Engine',
    tagHi: 'ज़मीन एआई मुख्य इंजन',
    tagBn: 'জামিন এআই কোর ইঞ্জিন',
    points: [
      'Multilingual neural OCR for complex vernacular handwritten revenue records.',
      'Automated semantic validation cross-checking deeds against encumbrance certificates.',
      'Geo-rectification aligning satellite imagery with vector cadastral parcels.',
    ],
    pointsHi: [
      'हस्तलिखित क्षेत्रीय राजस्व अभिलेखों हेतु बहुभाषी न्यूरल ओसीआर।',
      'स्वामित्व विलेखों एवं भारमुक्त प्रमाण पत्रों का स्वचालित एआई सत्यापन।',
      'उपग्रह इमेजरी के साथ कैडस्ट्रल नक्शों का सटीक स्थानिक भू-संरेखण।',
    ],
    pointsBn: [
      'জটিল গ্রাম্য হস্তলিখিত রাজस्व রেকর্ডের জন্য মাল্টিলিংগুয়াল নিউরাল OCR।',
      'স্বয়ংক্রিয় সিম্যান্টিক ভ্যালিডেশন ডিডসকে এনকাম্ব্রেন্স সার্টিফিকেটের সাথে ক্রস-চেক করে।',
      'জিও-রেক্টিফিকেশন স্যাটেলাইট ইমেজকে ভেক্টর ক্যাডাস্ট্রাল পার্সেলের সাথে এলাইন করে।',
    ],
    icon: 'Cpu',
    statusBadge: 'Intelligent Processing',
    statusBadgeHi: 'बौद्धिक प्रसंस्करण',
    statusBadgeBn: 'বুদ্ধিমান প্রসেসিং',
    color: 'blue',
    sub: '99.4% Extraction F1 • 1.1m GIS Accuracy',
  },
  {
    stepNumber: '03',
    title: 'Unified National Dashboard',
    titleHi: 'एकीकृत राष्ट्रीय डैशबोर्ड',
    titleBn: 'একীকৃত জাতীয় ড্যাশবোর্ড',
    tag: 'Seamless Governance',
    tagHi: 'पारदर्शी सुशासन',
    tagBn: 'সহজ শাসন ব্যবস্থা',
    points: [
      'Single pane of glass tracking acquisition lifecycle under RFCTLARR Act 2013.',
      'Automated Section 4, 11, 19 milestone clearances and real-time SLA alerts.',
      'Direct Benefit Transfer (DBT) via PFMS with Aadhaar-linked compensation disbursal.',
    ],
    pointsHi: [
      'भूमि अधिग्रहण अधिनियम 2013 के अंतर्गत प्रत्येक चरण की रीयल-टाइम निगरानी।',
      'धारा 4, 11 एवं 19 के वैधानिक क्लीयरेंस और स्वतः समयसीमा सूचनाएं।',
      'पीएफएमएस के माध्यम से प्रत्यक्ष लाभ अंतरण (डीबीटी) द्वारा पारदर्शी मुआवजा।',
    ],
    pointsBn: [
      'RFCTLARR আইন ২০১৩-এর অধীনে অর্জন লাইফসাইকেল ট্র্যাক করার জন্য সিঙ্গেল পেন অফ গ্লাস।',
      'স্বয়ংক্রিয় ধারা ৪, ১১, ১৯ মাইলস্টোন ক্লিয়ারেন্স এবং রিয়েল-টাইম SLA অ্যালার্ট।',
      'PFMS-এর মাধ্যমে ডায়রেক্ট বেনিফিট ট্রান্সফার (DBT) আধার-লিংকড কমপেনসেশন বিতরণের সাথে।',
    ],
    icon: 'LayoutDashboard',
    statusBadge: 'End-to-End Governance',
    statusBadgeHi: 'संपूर्ण पारदर्शी शासन',
    statusBadgeBn: 'এন্ড-টু-এন্ড গভর্নেন্স',
    color: 'emerald',
    sub: '52% Faster Statutory Turnaround',
  },
];

/* -------------------------------------------------------------------------- */
/*  Core System Modules                                                       */
/* -------------------------------------------------------------------------- */
export interface CoreModule {
  id: string;
  title: string;
  titleHi: string;
  titleBn: string;
  tag: string;
  tagHi: string;
  tagBn: string;
  description: string;
  descriptionHi: string;
  descriptionBn: string;
  details: string[];
  detailsHi: string[];
  detailsBn: string[];
  icon: string;
  sampleMetric: string;
  sampleMetricLabel: string;
  sampleMetricLabelHi: string;
  sampleMetricLabelBn: string;
}

export const CORE_MODULES: CoreModule[] = [
  {
    id: 'ai-extraction',
    title: 'AI Extraction & Validation',
    titleHi: 'एआई उद्धरण एवं सत्यापन',
    titleBn: 'এআই এক্সট্রাকশন ও ভ্যালিডেশন',
    tag: 'Vision & NLP Engine',
    tagHi: 'विजन एवं भाषा इंजन',
    tagBn: 'ভিশন এবং এনএলপি ইঞ্জিন',
    description: 'Automated extraction of Jamabandi, Khasra, Khatoni records with mutation anomaly detection.',
    descriptionHi: 'जमाबंदी, खसरा एवं खतौनी अभिलेखों का स्वतः निष्कर्षण तथा म्यूटेशन विसंगति पहचान।',
    descriptionBn: 'জমাবন্দি, খসरा, খতাউনি রেকর্ডের স্বয়ংক্রিয় এক্সট্রাকশন এবং মিউটেশন অসামঞ্জস্যয ফলাফল।',
    details: [
      'Recognizes 14+ Indian Indic scripts (Hindi, Marathi, Telugu, Tamil, Bengali, etc.).',
      'Deep fraud detection checks against duplicate sale deeds and disputed mortgages.',
      'Extracts co-sharer equity fractions and automatically computes rightful share.',
    ],
    detailsHi: [
      '14 से अधिक भारतीय भाषाओं एवं लिपि प्रारूपों का समर्थन।',
      'दोहरे विक्रय विलेख एवं विवादित बंधक पर तत्काल अलर्ट।',
      'सह-खातेदारों के हिस्से का स्वचालित आनुपातिक विभाजन।',
    ],
    detailsBn: [
      '১৪টিরও বেশি ভারতীয় ভাষা ও লিপি ফরম্যাট সমর্থন করে।',
      'ডুপ্লিকেট সেল ডিড এবং বিবাদিত মর্টগেজের বিরুদ্ধে গভীর ফ্রড সনাক্তকরণ।',
      'সহ-শেয়ারহোল্ডারের ইকুইটি ভগ্নাংশ বের করে স্বয়ংক্রিয়ভাবে অধিকার গণনা করে।',
    ],
    icon: 'FileSearch',
    sampleMetric: '99.4% Extraction F1',
    sampleMetricLabel: 'Accuracy on degraded paper records',
    sampleMetricLabelHi: 'जीर्ण अभिलेखों पर सटीकता दर',
    sampleMetricLabelBn: 'পুরনো কাগজি রেকর্ডে নির্ভুলতার হার',
  },
  {
    id: 'rbac-workflow',
    title: 'RBAC Workflow Engine',
    titleHi: 'भूमिका-आधारित कार्यप्रवाह इंजन',
    titleBn: 'আরবিএসি ওয়ার্কফ্লো ইঞ্জিন',
    tag: 'Statutory Compliance',
    tagHi: 'वैधानिक अनुपालन',
    tagBn: 'বিধানগত সুনির্দেশনা',
    description: 'Multi-tier approval hierarchy from Field Patwari to LAO, CALA, and District Collector.',
    descriptionHi: 'पटवारी, कानूनगो से लेकर एलएओ, सीएएलए एवं जिलाधिकारी तक बहु-स्तरीय अनुमोदन श्रृंखला।',
    descriptionBn: 'ফিল্ড পটোয়ারি থেকে এলএও, সিএএলএ এবং জেলা কালেক্টর পর্যন্ত মাল্টি-টিয়ার অনুমোদন শৃঙ্খল।',
    details: [
      'Adheres strictly to RFCTLARR Act 2013 statutory timelines and objection windows.',
      'Cryptographic tamper-evident audit logs secured on National NIC Cloud.',
      'Automated delegation of powers with digital signature (DSC) integration.',
    ],
    detailsHi: [
      'आरएफसीटीएलएआरआर अधिनियम 2013 की वैधानिक समय-सीमा का कड़ाई से पालन।',
      'क्रिप्टोग्राफिक डिजिटल हस्ताक्षर (डीएससी) द्वारा सुरक्षित ऑडिट लॉग।',
      'आपत्तियों के निवारण हेतु स्वतः कार्य आवंटन एवं सूचना प्रणाली।',
    ],
    detailsBn: [
      'আরএফসিটিএলএআরআর আইন ২০১৩-এর বৈধনিক সময়সীমা এবং আপত্তি উইন্ডোর সুনির্দিষ্ট অনুসরণ।',
      'জাতীয় এনআইসি ক্লাউডে সুরক্ষিত ক্রিপ্টোগ্রাফিক টেম্পার-ইভিডেন্ট অডিট লগ।',
      'ডিজিটাল স্বাক্ষর (ডিএসসি) ইন্টিগ্রেশনে স্বয়ংক্রিয় delegation।',
    ],
    icon: 'ShieldCheck',
    sampleMetric: '42-Day Turnaround',
    sampleMetricLabel: 'Avg. Section 11 to 19 clearance',
    sampleMetricLabelHi: 'धारा 11 से 19 क्लीयरेंस औसत समय',
    sampleMetricLabelBn: 'ধারা ১১ থেকে ১৯ ক্লিয়ারেন্স গড় সময়',
  },
  {
    id: 'gis-spatial',
    title: 'GIS Spatial Visualization',
    titleHi: 'जीआईएस स्थानिक दृश्यीकरण',
    titleBn: 'জিআইএস স্পেশিয়াল ভিজ্যুয়ালাইজেশন',
    tag: 'Geospatial Intelligence',
    tagHi: 'भू-स्थानिक बुद्धिमत्ता',
    tagBn: 'জিওস্পেশিয়াল ইন্টেলিজেন্স',
    description: 'Satellite cadastre overlay, acquisition corridor boundary alignment, and parcel conflict heatmaps.',
    descriptionHi: 'उपग्रह कैडस्ट्रल ओवरले, अधिग्रहण गलियारा सीमा संरेखण एवं भूखंड विवाद हीटमैप।',
    descriptionBn: 'স্যাটেলাইট ক্যাডাস্ট্রাল ওভারলে, অর্জন করিডোর বাউন্ডারি এলাইনমেন্ট এবং পার্সেল দ্বন্দ্ব হিটম্যাপ।',
    details: [
      'Multi-layer high-resolution satellite imagery synchronized with Bhunaksha cadastre.',
      'Buffer zone conflict analyzer for linear infrastructure (Highways, Rail, Pipelines).',
      'Instant parcel measurement calculation down to square meters with geo-coordinates.',
    ],
    detailsHi: [
      'भू-नक्शा के साथ एकीकृत उच्च-रिज़ॉल्यूशन उपग्रह इमेजरी ओवरले।',
      'हाईवे, रेल एवं पाइपलाइन कॉरिडोर हेतु बफर ज़ोन प्रभाव विश्लेषण।',
      'अक्षांश-देशांतर निर्देशांकों सहित भूखंड का वर्ग मीटर में सटीक मापन।',
    ],
    detailsBn: [
      'ভূনকশার সাথে সিঙ্ক্রোনাইজড মাল্টি-লেয়ার হাই-রেজোলিউশন স্যাটেলাইট ইমেজারি।',
      'লিনিয়ার ইনফ্রাস্ট্রাকচারের (হাইওয়ে, রেল, পাইপলাইন) জন্য বাফার জোন কনফ্লিক্ট অ্যানালাইজার।',
      'জিও-কোঅর্ডিনেটসহ বর্গ মিটারে পার্সেল মাপের ইনস্ট্যান্ট ক্যালকুলেশন।',
    ],
    icon: 'MapPin',
    sampleMetric: '1.2m Accuracy',
    sampleMetricLabel: 'DGPS & Satellite vector alignment',
    sampleMetricLabelHi: 'डीजीपीएस एवं उपग्रह संरेखण परिशुद्धता',
    sampleMetricLabelBn: 'ডিজিপিএস এবং স্যাটেলাইট ভেক্টর এলাইনমেন্ট নির্ভুলতা',
  },
  {
    id: 'exec-dashboard',
    title: 'Executive Dashboards',
    titleHi: 'कार्यकारी डैशबोर्ड',
    titleBn: 'এগজিকিউটিভ ড্যাশবোর্ড',
    tag: 'Macro Decision Support',
    tagHi: 'नीतिगत निर्णय समर्थन',
    tagBn: 'ম্যাক্রো সিদ্ধান্ত সাপোর্ট',
    description: 'Real-time macro KPIs, bottleneck alerts, delay prediction, and fund utilization tracking.',
    descriptionHi: 'रीयल-टाइम राष्ट्रीय संकेतक, अवरोध अलर्ट, विलंब पूर्वानुमान एवं निधि उपयोग ट्रैकिंग।',
    descriptionBn: 'রিয়েল-টাইম ম্যাক্রো কেপিআই, বটলনেক অ্যালার্ট, ডिले প্রেডিকশন, এবং ফান্ড ইউটিলাইজেশন ট্র্যাকিং।',
    details: [
      'State-by-state heatmaps benchmarking project velocity and land clearance speed.',
      'Predictive AI forecasting litigation bottlenecks based on historical court records.',
      'Treasury & PFMS escrow ledger monitoring compensation balance in real time.',
    ],
    detailsHi: [
      'राज्यवार तुलनात्मक रैंकिंग एवं भूमि हस्तांतरण गति का विश्लेषण।',
      'पुराने न्यायिक मामलों के आधार पर संभावित विवादों का पूर्व-आकलन।',
      'पीएफएमएस के माध्यम से समर्पित मुआवजा निधि का पारदर्शी खाता।',
    ],
    detailsBn: [
      'রাজ্য-ভিত্তিক তুলনামান র্যাঙ্কিং এবং ভূমি হস্তান্তরের গতির বিশ্লেষণ।',
      'পুরনো আদালত রেকর্ডের ভিত্তিতে বিচারবadil বটলনেকের পূর্বাভাস।',
      'ট্রেজারি এবং পিএফএমএস এস্ক্রো লেজারে রিয়েল-টাইমে ক্ষতিপূরণ ব্যালেন্স মনিটরিং।',
    ],
    icon: 'BarChart3',
    sampleMetric: '₹68,420+ Cr',
    sampleMetricLabel: 'PFMS disbursed funds tracked',
    sampleMetricLabelHi: 'पीएफएमएस द्वारा अंतरित निधि निगरानी',
    sampleMetricLabelBn: 'পিএফএমএস দ্বারা বিতরণকৃত ফান্ড ট্র্যাক করা',
  },
];

/* -------------------------------------------------------------------------- */
/*  Stakeholder Personas                                                      */
/* -------------------------------------------------------------------------- */
export interface StakeholderPersona {
  id: string;
  roleCode: string;
  title: string;
  titleHi: string;
  titleBn: string;
  subtitle: string;
  subtitleHi: string;
  subtitleBn: string;
  category: 'gov' | 'public';
  categoryLabel: string;
  badge: string;
  description: string;
  descriptionHi: string;
  descriptionBn: string;
  keyResponsibilities: string[];
  keyResponsibilitiesHi: string[];
  keyResponsibilitiesBn: string[];
  primaryEntity: string;
  primaryEntityHi: string;
  primaryEntityBn: string;
  accentColor: string;
}

export const STAKEHOLDER_PERSONAS: StakeholderPersona[] = [
  {
    id: 'cala-dm',
    roleCode: 'CALA/DM',
    title: 'District Collector / CALA',
    titleHi: 'जिला कलेक्टर / सीएएलए',
    titleBn: 'জেলা কালেক্টর / সিএএলএ',
    subtitle: 'Competent Authority for Land Acquisition',
    subtitleHi: 'भूमि अधिग्रहण के सक्षम प्राधिकारी',
    subtitleBn: 'ভুমি অর্জনের সক্ষম আদেশদাতা',
    category: 'gov',
    categoryLabel: 'DISTRICT ADMINISTRATION',
    badge: 'CALA / DM',
    description: 'Final statutory sanction under Section 19 declaration, approves the final compensation award under Section 23/30, and authorizes DBT release.',
    descriptionHi: 'धारा 19 घोषणा के तहत अंतिम वैधानिक मंजूरी, धारा 23/30 के तहत अंतिम मुआवजा पुरस्कार को मंजूरी और डीबीटी रिलीज को अधिकृत करती है।',
    descriptionBn: 'ধারা ১৯ ঘোষণার অধীনে চূড়ান্ত বৈধনিক অনুমোদন, ধারা ২৩/৩০-এর অধীনে চূড়ান্ত ক্ষতিপূরণঅওয়ার্ড অনুমোদন এবং ডিবিটি মুক্তিকে অনুমোদন করে।',
    keyResponsibilities: ['Section 19 statutory sign-off', 'Final compensation award approval', 'PFMS disbursement release order'],
    keyResponsibilitiesHi: ['धारा 19 वैधानिक हस्ताक्षर', 'अंतिम मुआवजा पुरस्कार स्वीकृति', 'पीएफएमएस भुगतान जारी करने का आदेश'],
    keyResponsibilitiesBn: ['ধারা ১৯ বৈধনিক সাইন-অফ', 'চূড়ান্ত ক্ষতিপূরণঅওয়ার্ড অনুমোদন', 'পিএফএমএস বিতরণ মুক্তি আদেশ'],
    primaryEntity: 'District Administration',
    primaryEntityHi: 'जिला प्रशासन',
    primaryEntityBn: 'জেলা প্রশাসন',
    accentColor: 'blue',
  },
  {
    id: 'tehsildar',
    roleCode: 'LAO/TEHSIL',
    title: 'Tehsildar / Revenue Officer',
    titleHi: 'तहसीलदार / राजस्व अधिकारी',
    titleBn: 'তহসিলদার / রাজস্ব কর্মকর্তা',
    subtitle: 'Desk Validator & Land Acquisition Officer',
    subtitleHi: 'डेस्क सत्यापनकर्ता एवं भूमि अधिग्रहण अधिकारी',
    subtitleBn: 'ডেস্ক যাচাইকরণকারী ও ভূমি অধিগ্রহণ কর্মকর্তা',
    category: 'gov',
    categoryLabel: 'REVENUE OFFICE',
    badge: 'LAO / TEHSIL',
    description: 'Scrutinizes Khasra ownership chains, examines public objections under Section 15, and verifies circle rate and solatium matrix.',
    descriptionHi: 'खसरा स्वामित्व श्रृंखलाओं की जांच करता है, धारा 15 के तहत सार्वजनिक आपत्तियों की जांच करता है, और सर्कल दर एवं सोलाटियम मैट्रिक्स को सत्यापित करता है।',
    descriptionBn: 'খসরা মালিকানার শৃঙ্খল যাচাই করে, ধারা ১৫-এর অধীনে জনগণ আপত্তি পরীক্ষা করে, এবং সার্কেল রেট ও সোলাটিয়াম ম্যাট্রিক্স যাচাই করে।',
    keyResponsibilities: ['Khasra ownership & co-sharer audit', 'Section 15 public objection hearing', 'Circle rate & solatium matrix check'],
    keyResponsibilitiesHi: ['खसरा स्वामित्व एवं सह-स्वामित्व ऑडिट', 'धारा 15 सार्वजनिक आपत्ति सुनवाई', 'सर्कल दर एवं सोलाटियम मैट्रिक्स जांच'],
    keyResponsibilitiesBn: ['খসরা মালিকানা ও সহ-স্বত্বাধিকার অডিট', 'ধারা ১৫ পাবলিক আপত্তি শুনানি', 'সার্কেল রেট ও সোলাটিয়াম ম্যাট্রিক্স যাচাই'],
    primaryEntity: 'District Revenue Office',
    primaryEntityHi: 'जिला राजस्व कार्यालय',
    primaryEntityBn: 'জেলা রাজস্ব কার্যালয়',
    accentColor: 'indigo',
  },
  {
    id: 'gis-survey',
    roleCode: 'GIS/SURVEY',
    title: 'GIS & Survey Engineer',
    titleHi: 'जीआईएस एवं सर्वेक्षण इंजीनियर',
    titleBn: 'জিআইএস ও সার্ভে ইঞ্জিনিয়ার',
    subtitle: 'Patwari, Revenue Inspector & Amin',
    subtitleHi: 'पटवारी, राजस्व निरीक्षक एवं अमीन',
    subtitleBn: 'পটোয়ারি, রাজস্ব পরিদর্শক ও আমিন',
    category: 'gov',
    categoryLabel: 'FIELD CADRE',
    badge: 'GIS / SURVEY',
    description: 'Performs Joint Measurement Surveys (JMS), captures geo-tagged structures and assets, and reconciles DGPS boundary polygons.',
    descriptionHi: 'संयुक्त माप सर्वेक्षण (जेएमएस) करता है, जियो-टैग संरचनाओं और संपत्तियों को कैप्चर करता है, और डीजीपीएस सीमा बहुभुजों को मिलाता है।',
    descriptionBn: 'যউন্ট মেজারমেন্ট সার্ভে (জেএমএস) করে, জিও-ট্যাগ করা কাঠামো ও সম্পদ ক্যাপচার করে, এবং ডিজিপিএস সীমানা পলিগন মেলায়।',
    keyResponsibilities: ['Joint Measurement Survey (JMS) input', 'Geo-tagged structure & asset capture', 'DGPS boundary polygon reconciliation'],
    keyResponsibilitiesHi: ['संयुक्त माप सर्वेक्षण (जेएमएस) इनपुट', 'जियो-टैग संरचना एवं संपत्ति कैप्चर', 'डीजीपीएस सीमा बहुभुज मिलान'],
    keyResponsibilitiesBn: ['যউন্ট মেজারমেন্ট সার্ভে (জেএমএস) ইনপুট', 'জিও-ট্যাগ কাঠামো ও সম্পদ ক্যাপচার', 'ডিজিপিএস সীমানা পলিগন মিলিয়ে নেওয়া'],
    primaryEntity: 'Tehsil Revenue Cadre',
    primaryEntityHi: 'तहसील राजस्व संवर्ग',
    primaryEntityBn: 'তহসিল রাজস্ব ক্যাডর',
    accentColor: 'teal',
  },
  {
    id: 'state-nodal',
    roleCode: 'PIA/NODAL',
    title: 'State Nodal Officer',
    titleHi: 'राज्य नोडल अधिकारी',
    titleBn: 'রাজ্য নোডাল কর্মকর্তা',
    subtitle: 'NHAI, Railways, Metro & State PSUs',
    subtitleHi: 'एनएचएआई, रेल, मेट्रो एवं राज्य सार्वजनिक उपक्रम',
    subtitleBn: 'এনএইচএআই, রেল, মেট্রো ও রাজ্য পিএসইউ',
    category: 'gov',
    categoryLabel: 'PROJECT IMPLEMENTING AGENCY',
    badge: 'PIA / NODAL',
    description: 'Uploads corridor CAD/GIS alignments, deposits escrow compensation funds, and tracks section-wise possession handover.',
    descriptionHi: 'गलियारा सीएडी/जीआईएस संरेखण अपलोड करता है, एस्क्रो मुआवजा निधि जमा करता है, और अनुभाग-वार कब्जा हस्तांतरण को ट्रैक करता है।',
    descriptionBn: 'করিডোর সিআডি/জিআইএস aliaURLConnection আপলোড করে, এসক্রো ক্ষতিপূরণ তহবিল জমা দেয়, এবং সেকশন-ভাইজ দখল হস্তান্তর ট্র্যাক করে।',
    keyResponsibilities: ['Corridor CAD/GIS alignment upload', 'Escrow compensation fund deposit', 'Section-wise possession tracking'],
    keyResponsibilitiesHi: ['गलियारा सीएडी/जीआईएस संरेखण अपलोड', 'एस्क्रो मुआवजा निधि जमा', 'अनुभाग-वार कब्जा हस्तांतरण ट्रैकिंग'],
    keyResponsibilitiesBn: ['করidor সিআডি/জিআইএস亿元 প্রস্তাব জমা দেওয়া', 'এসক্রো তহবিল জমা দেওয়া', 'সেকশন-ভাইজ দখল হস্তান্তর ট্র্যাকিং'],
    primaryEntity: 'Central / State PSUs',
    primaryEntityHi: 'केंद्रीय / राज्य सार्वजनिक उपक्रम',
    primaryEntityBn: 'কেন্দ্রীয় / রাজ্য পিএসইউ',
    accentColor: 'blue',
  },
  {
    id: 'molrd-dolr',
    roleCode: 'MORD/DOLR',
    title: 'Central MoRD / DoLR Command',
    titleHi: 'केंद्रीय ग्रामीण विकास मंत्रालय / भूमि संसाधन विभाग कमांड',
    titleBn: 'কেন্দ্রীয় গ্রামীণ উন্নয়ন মন্ত্রণালয় / ভূমি সম্পদ বিভাগ কমান্ড',
    subtitle: 'Executive & National Policy Maker',
    subtitleHi: 'कार्यकारी एवं राष्ट्रीय नीति निर्माता',
    subtitleBn: 'কার্যকরী ও জাতীয় নীতি সৃजनakarta',
    category: 'gov',
    categoryLabel: 'UNION EXECUTIVE',
    badge: 'MORD / DOLR',
    description: 'Monitors PM GatiShakti corridor alignments, inter-state SLA and DBT benchmarking, and national bottleneck policy analytics.',
    descriptionHi: 'पीएम गतिशक्ति गलियारा संरेखण, अंतर-राज्यीय एसएलए और डीबीटी बेंचमार्किंग, और राष्ट्रीय बाधक नीति विश्लेषण की निगरानी करता है।',
    descriptionBn: 'পিএম গতিশক্তি করিডোর অ্যালাইনমেন্ট, আন্তঃরাজ্যীয় এসএলए ও ডিবিটি বেঞ্চমার্কিং, এবং জাতীয় বটলনেক নীতি বিশ্লেষণ মনিটর করে।',
    keyResponsibilities: ['PM GatiShakti alignment oversight', 'Inter-state SLA & DBT benchmarking', 'National bottleneck policy analytics'],
    keyResponsibilitiesHi: ['पीएम गतिशक्ति संरेखण निगरानी', 'अंतर-राज्यीय एसएलए एवं डीबीटी बेंचमार्किंग', 'राष्ट्रीय बाधक नीति विश्लेषण'],
    keyResponsibilitiesBn: ['পিএম গতিশক্তি অ্যালাইনমেন্ট মিলিয়ে নেওয়া', 'অন্তঃরাজ্যীয় এসএলए ও ডিবিটি বেঞ্চমার্কিং', 'জাতীয় বটলনেক নীতি বিশ্লেষণ'],
    primaryEntity: 'Union Executive',
    primaryEntityHi: 'केंद्रीय कार्यकारी',
    primaryEntityBn: 'কেন্দ্রীয় কার্যকরী',
    accentColor: 'orange',
  },
  {
    id: 'citizen',
    roleCode: 'CITIZEN',
    title: 'Landowner / Citizen Claimant',
    titleHi: 'भू-स्वामी / नागरिक दावेदार',
    titleBn: 'ভূমис্বामी / নাগরিক দাবিদার',
    subtitle: 'Affected Family, Farmer & Legal Heir Self-Service Desk',
    subtitleHi: 'प्रभावित परिवार, किसान एवं कानूनी उत्तराधिकारी स्व-सेवा डेस्क',
    subtitleBn: 'প্রভাবিত পরিবার, কৃষক ও আইনগত উত্তরাধিকারী সেবা-সম্পৃক্ত ডেস্ক',
    category: 'public',
    categoryLabel: 'PUBLIC CITIZEN SERVICE • MERI PEHCHAAN',
    badge: 'CITIZEN PORTAL',
    description: 'Affected Family, Farmer & Legal Heir Self-Service Desk',
    descriptionHi: 'प्रभावित परिवार, किसान एवं कानूनी उत्तराधिकारी स्व-सेवा डेस्क',
    descriptionBn: 'প্রভাবিত পরিবার, কৃষক ও আইনগত উত্তরাধিকারী সেবা-সম্পৃক্ত ডেস্ক',
    keyResponsibilities: ['Khasra status inquiry', 'E-objection / Claim submission', 'PFMS bank credit tracking'],
    keyResponsibilitiesHi: ['खसरा स्थिति जांच', 'ई-आपत्ति / दावा प्रस्तुत करना', 'पीएफएमएस बैंक क्रेडिट ट्रैकिंग'],
    keyResponsibilitiesBn: ['খসরা স্ট্যাটাস যাচাই', 'ই-আপত্তি / দাবি জমা দেওয়া', 'পিএফএমএস ব্যাংক ক্রেডিট ট্র্যাকিং'],
    primaryEntity: 'General Public of India',
    primaryEntityHi: 'भारत के आम नागरिक',
    primaryEntityBn: 'ভারতের সাধারণ নাগরিক',
    accentColor: 'emerald',
  },
  {
    id: 'audit-grievance',
    roleCode: 'AUDIT',
    title: 'Audit & Grievance Cell',
    titleHi: 'ऑडिट एवं शिकायत सेल',
    titleBn: 'অডিট ও সেল 샵অ্যান্ড গ্রিভান্স সেল',
    subtitle: 'System Administrator & Statutory Ombuds',
    subtitleHi: 'सिस्टम व्यवस्थापक एवं वैधानिक लोकपाल',
    subtitleBn: 'সিস্টেম প্রশাসক ও বৈধনিক লোকপাল',
    category: 'public',
    categoryLabel: 'NIC / CERT-IN / CAG',
    badge: 'AUDIT CELL',
    description: 'Manages immutable cryptographic audit logs, CPGRAMS grievance SLA resolution, and state API & SSO role provisioning.',
    descriptionHi: 'अपरिवर्तनीय क्रिप्टोग्राफिक ऑडिट लॉग, सीपीजीआरएमएस शिकायत एसएलए समाधान, और राज्य एपीआई एवं एसएसओ भूमिका प्रबंधन करता है।',
    descriptionBn: 'অপরিবর্তনীয় ক্রিপ্টোগ্রাফিক অডিট লগ, সিপিগ্রামস আপত্তি এসএলए সমাধান, এবং stát Rajy API ও এসএসओ রোল প্রোভিশনিং পরিচালনা করে।',
    keyResponsibilities: ['Immutable cryptographic audit logs', 'CPGRAMS grievance SLA resolution', 'State API & SSO role provisioning'],
    keyResponsibilitiesHi: ['अपरिवर्तनीय क्रिप्टोग्राफिक ऑडिट लॉग', 'सीपीजीआरएमएस शिकायत एसएलए समाधान', 'राज्य एपीआई एवं एसएसओ भूमिका प्रबंधन'],
    keyResponsibilitiesBn: ['অপরিবর্তনীয় ক্রিপ্টোগ্রাফিক অডিট লগ', 'সিপিগ্রামস আপত্তি এসএলए সমাধান', 'রাজ্য API ও এসএসओ রোল প্রোভিশনিং'],
    primaryEntity: 'NIC / CERT-In / CAG',
    primaryEntityHi: 'एनआईसी / सीईआरटी-इन / सीएजी',
    primaryEntityBn: 'এনআইসি / সার্ট-ইন / সিএজি',
    accentColor: 'navy',
  },
];

/* -------------------------------------------------------------------------- */
/*  Transparency KPIs                                                         */
/* -------------------------------------------------------------------------- */
export interface TransparencyKPI {
  id: string;
  value: string;
  unit: string;
  unitHi: string;
  unitBn: string;
  label: string;
  labelHi: string;
  labelBn: string;
  subtext: string;
  subtextHi: string;
  subtextBn: string;
  color: 'blue' | 'emerald' | 'indigo' | 'amber';
}

export const TRANSPARENCY_KPIS: TransparencyKPI[] = [
  {
    id: 'area-notified',
    value: '4,82,590+',
    unit: 'Hectares',
    unitHi: 'हेक्टेयर',
    unitBn: 'হেক্টেয়ার',
    label: 'Area Notified for National Projects',
    labelHi: 'राष्ट्रीय परियोजनाओं हेतु अधिसूचित क्षेत्रफल',
    labelBn: 'জাতীয় প্রজেক্টের জন্য বিজ্ঞপ্তি করা এলাকা',
    subtext: 'Across 1,240+ linear corridors and economic zones',
    subtextHi: '1,240+ राष्ट्रीय राजमार्ग, रेलवे एवं आर्थिक गलियारों में',
    subtextBn: '১,২৪০+ লিনিয়ার করিডোর এবং অর্থনৈতিক অঞ্চলে',
    color: 'blue',
  },
  {
    id: 'comp-disbursed',
    value: '₹68,420+ Cr',
    unit: 'Direct PFMS / DBT',
    unitHi: 'प्रत्यक्ष पीएफएमएस / डीबीटी',
    unitBn: 'প্রত্যক্ষ পিএফএমএস / ডিবিটি',
    label: 'Compensation Disbursed Directly',
    labelHi: 'प्रत्यक्ष बैंक खातों में अंतरित कुल मुआवजा',
    labelBn: 'সরাসরি ব্যাংক অ্যাকাউন্টে বিতরণকৃত মোট ক্ষতিপূরণ',
    subtext: 'Zero intermediaries; 100% Aadhaar-seeded transparent payout',
    subtextHi: 'शून्य बिचौलिया; 100% आधार से जुड़े बैंक खातों में',
    subtextBn: 'শূন্য মধ্যস্থ; ১০০% আধার-সিডেড পayout',
    color: 'emerald',
  },
  {
    id: 'cases-resolved',
    value: '1,42,830+',
    unit: 'Parcels Awarded',
    unitHi: 'भूखंड पंचाट पूर्ण',
    unitBn: 'পার্সেল অওয়ার্ড সম্পন্ন',
    label: 'Acquisition Cases Resolved',
    labelHi: 'निस्तारित भूमि अधिग्रहण प्रकरण',
    labelBn: 'নিষ্পত্তি অর্জন কেসসমূহ',
    subtext: '92% reduction in Section 15 objections turnaround time',
    subtextHi: 'धारा 15 आपत्तियों के निस्तारण समय में 92% की कमी',
    subtextBn: 'ধারা ১৫ আপত্তির টার্নআরাউন্ড টাইমে ৯২% কমানো',
    color: 'indigo',
  },
  {
    id: 'sync-rate',
    value: '94.8%',
    unit: 'Cadastral Sync',
    unitHi: 'भू-नक्शा समन्वय',
    unitBn: 'ক্যাডাস্ট্রাল সিঙ্ক',
    label: 'Records Digitized & Geo-Referenced',
    labelHi: 'डिजिटलीकृत एवं भू-संदर्भित भू-अभिलेख',
    labelBn: 'ডিজিটাইজড ও জিও-রেফারেন্সড রেকর্ড',
    subtext: 'Synchronized with Bhunaksha and State Land Registries',
    subtextHi: 'भू-नक्शा एवं राज्य भू-अभिलेखों के साथ लाइव सिंक',
    subtextBn: 'ভূনকশা এবং রাজ্য ভূমি রেজিস্ট্রির সাথে সিঙ্ক্রোনাইজড',
    color: 'amber',
  },
];

/* -------------------------------------------------------------------------- */
/*  Module Sandbox Configs                                                    */
/* -------------------------------------------------------------------------- */
export interface ModuleSandboxConfig {
  id: string;
  title: string;
  purpose: string;
  specs: string[];
  sla: string;
  demoHtml: string;
}

export const MODULE_SANDBOX_CONFIGS: ModuleSandboxConfig[] = [
  {
    id: 'ai-extraction',
    title: 'Intelligent Record Digitization & Vernacular OCR',
    purpose: 'Automated extraction of degraded Jamabandi, Khasra, and Khatauni revenue records with neural layout segmentation and mutation anomaly detection.',
    specs: [
      'Recognizes 14+ Indian vernacular scripts (Hindi, Marathi, Telugu, Tamil, Bengali, Urdu, Gujarati).',
      'Deep fraud & encumbrance cross-checks against duplicate sale deeds and mortgaged parcels.',
      'Extracts co-sharer equity fractions (e.g., 1/4th, 3/16th) and auto-computes rightful award share.',
    ],
    sla: '99.4% Extraction F1 on 150 DPI scanned revenue manuscripts',
    demoHtml: `
      <div class="space-y-4">
        <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          <strong>Interactive Vernacular RoR Parser:</strong> Structured JSON & co-sharer fractions extracted from raw Hindi Khatauni ledger.
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-paper-100 border border-slate-300 font-mono text-xs">
            <div class="text-[10px] text-slate-500 mb-1">RAW VERNACULAR LEDGER INPUT</div>
            <p class="text-slate-800 leading-relaxed">
              ग्राम: जेवर खुर्द | खाता सं: 00148<br/>
              खसरा: 142/1 | क्षेत्रफल: 1.8400 हे.<br/>
              खातेदार: रामेश्वर सिंह (अंश 1/2), महेश पाल (अंश 1/2)
            </p>
          </div>
          <div id="ocr-demo-output" class="p-3.5 rounded-xl bg-sovereign-900 text-emerald-300 font-mono text-xs">
            <div class="text-[10px] text-slate-400 mb-1">STRUCTURED SOVEREIGN JSON</div>
            <pre class="whitespace-pre-wrap text-[11px]">{
  "khasra": "142/1",
  "area_ha": 1.84,
  "shares": [
    {"name": "Rameshwar Singh", "pct": 50},
    {"name": "Mahesh Pal", "pct": 50}
  ],
  "encumbrance": "CLEAR"
}</pre>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: 'rbac-workflow',
    title: 'RFCTLARR Statutory Workflow & SLA Engine',
    purpose: 'End-to-end digital enforcement of the Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement Act, 2013.',
    specs: [
      'Automated generation of bilingual Section 4, 11, 19 & 21 statutory notices.',
      'Cryptographic e-Sign & DSC integration for CALA, LAO, and District Magistrate approvals.',
      'Predictive SLA escalation alerts before statutory lapse windows trigger.',
    ],
    sla: '42-Day Average Turnaround from Sec 11 to Sec 19 Declaration',
    demoHtml: `
      <div class="space-y-3 text-xs">
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <span class="font-semibold text-emerald-900">Sec 11(1) Preliminary Notification</span>
          <span class="font-mono text-emerald-700">CLEARED • 04 JAN 2025</span>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <span class="font-semibold text-emerald-900">Sec 15 Objection Hearing (14 Claims)</span>
          <span class="font-mono text-emerald-700">DISPOSED • 29 JAN 2025</span>
        </div>
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
          <span class="font-semibold text-blue-900">Sec 19(1) Final Declaration Gazette</span>
          <span class="font-mono text-blue-700">PUBLISHED • 15 FEB 2025</span>
        </div>
      </div>
    `,
  },
  {
    id: 'gis-spatial',
    title: 'Cadastral GIS & Satellite Boundary Validation',
    purpose: 'Sub-meter satellite ortho-rectification overlaying village Bhu-Naksha polygons onto proposed infrastructure Right-of-Way (RoW) corridors.',
    specs: [
      'Direct OGC WMS/WFS integration with ISRO Bhuvan & State Remote Sensing Centers.',
      'Automated detection of partial parcel severance and residual uneconomic land fragments.',
      'Geo-tagged Joint Measurement Survey (JMS) verification of wells, orchards, and structures.',
    ],
    sla: '1.1m DGPS & Satellite Vector Alignment Accuracy',
    demoHtml: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-sovereign-900 text-white font-mono text-xs space-y-2">
          <div class="flex justify-between text-emerald-400">
            <span>BHUVAN VECTOR OVERLAY: ACTIVE</span>
            <span>EPSG:4326 / WGS84</span>
          </div>
          <div class="grid grid-cols-3 gap-2 pt-2">
            <div class="p-2.5 rounded-lg bg-sovereign-800 border border-slate-700">
              <div class="text-[10px] text-slate-400">TOTAL PARCEL</div>
              <div class="text-sm font-bold text-white">1.840 Ha</div>
            </div>
            <div class="p-2.5 rounded-lg bg-sovereign-800 border border-slate-700">
              <div class="text-[10px] text-slate-400">RoW SEVERED</div>
              <div class="text-sm font-bold text-amber-400">1.120 Ha</div>
            </div>
            <div class="p-2.5 rounded-lg bg-sovereign-800 border border-slate-700">
              <div class="text-[10px] text-slate-400">BOUNDARY DRIFT</div>
              <div class="text-sm font-bold text-emerald-400">0.42 m</div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  {
    id: 'exec-dashboard',
    title: 'PFMS Compensation Calculator & DBT Ledger',
    purpose: 'Transparent, rule-based Schedule-I compensation engine applying rural/urban multiplying factors, 100% solatium, and direct PFMS treasury payout.',
    specs: [
      'Configurable State-specific rural multiplying factor (1.0x to 2.0x) per RFCTLARR First Schedule.',
      'Automatic 100% Solatium + 12% per annum additional market value calculation.',
      'Direct PFMS API integration with Aadhaar Payment Bridge (APB) verification.',
    ],
    sla: 'Zero-Leakage Direct Bank Disbursement in < 48 Hours of Award',
    demoHtml: `
      <div class="space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Area Acquired (Ha)</label>
            <input id="calc-area" type="number" step="0.1" value="1.5" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Circle Rate (₹ Lakh/Ha)</label>
            <input id="calc-rate" type="number" value="40" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Rural Factor</label>
            <select id="calc-factor" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono bg-white">
              <option value="1">1.0x (Urban)</option>
              <option value="1.5">1.5x (Semi-Urban)</option>
              <option value="2" selected>2.0x (Rural)</option>
            </select>
          </div>
        </div>
        <div class="p-4 rounded-xl bg-sovereign-900 text-white font-mono space-y-1.5 text-xs">
          <div class="flex justify-between text-slate-300">
            <span>Total Net PFMS Award:</span>
            <span id="calc-total" class="font-bold">₹2,40,00,000</span>
          </div>
        </div>
      </div>
    `,
  },
];

/* -------------------------------------------------------------------------- */
/*  Language lookup helper                                                    */
/* -------------------------------------------------------------------------- */
export function t<T extends Record<string, string>>(obj: T, lang: Language): string {
  return obj[`${lang}` as keyof T] ?? obj.en ?? '';
}
