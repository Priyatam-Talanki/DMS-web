import type { Locale } from "./business";

const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";

export type MaterialType = "mild-steel" | "zinc-plated";

export type CategorySlug =
  | "hex-bolts"
  | "nuts"
  | "washers"
  | "studs"
  | "screws"
  | "anchor-bolts"
  | "other-fasteners";

export interface LocalizedText {
  en: string;
  // [PROOFREAD: Telugu]
  te: string;
  // [PROOFREAD: Hindi]
  hi: string;
}

export interface ProductCategory {
  slug: CategorySlug;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface ProductItem {
  slug: string;
  category: CategorySlug;
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  materials: MaterialType[];
  sizes: string[];
  grades: string[];
  packaging: LocalizedText;
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "hex-bolts",
    name: {
      en: "Hex Bolts",
      // [PROOFREAD: Telugu]
      te: "హెక్స్ బోల్టులు",
      // [PROOFREAD: Hindi]
      hi: "हेक्स बोल्ट"
    },
    description: {
      en: "Full-thread and half-thread hexagonal head bolts for structural and machinery use.",
      // [PROOFREAD: Telugu]
      te: "నిర్మాణం మరియు మెషినరీ కోసం ఫుల్-థ్రెడ్ మరియు హాఫ్-థ్రెడ్ హెక్స్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "निर्माण और मशीनरी के लिए फुल-थ्रेड और हाफ-थ्रेड हेक्सागोनल बोल्ट।"
    },
    image: `${BP}/images/products/hex-bolts.jpg`
  },
  {
    slug: "nuts",
    name: {
      en: "Nuts",
      // [PROOFREAD: Telugu]
      te: "నట్లు",
      // [PROOFREAD: Hindi]
      hi: "नट"
    },
    description: {
      en: "Hex nuts, nylock lock nuts, and flange nuts for reliable fastening.",
      // [PROOFREAD: Telugu]
      te: "హెక్స్ నట్లు, లాక్ నట్లు మరియు ఫ్లాంజ్ నట్లు.",
      // [PROOFREAD: Hindi]
      hi: "हेक्स नट, लॉक नट और फ्लैंज नट।"
    },
    image: `${BP}/images/products/nuts.jpg`
  },
  {
    slug: "washers",
    name: {
      en: "Washers",
      // [PROOFREAD: Telugu]
      te: "వాషర్లు",
      // [PROOFREAD: Hindi]
      hi: "वॉशर"
    },
    description: {
      en: "Plain flat washers and spring lock washers to distribute load safely.",
      // [PROOFREAD: Telugu]
      te: "లోడ్ పంచడానికి ప్లేన్ ఫ్లాట్ మరియు స్ప్రింగ్ లాక్ వాషర్లు.",
      // [PROOFREAD: Hindi]
      hi: "लोड बांटने के लिए प्लेन और स्प्रिंग लॉक वॉशर।"
    },
    image: `${BP}/images/products/washers.jpg`
  },
  {
    slug: "studs",
    name: {
      en: "Studs",
      // [PROOFREAD: Telugu]
      te: "స్టడ్లు",
      // [PROOFREAD: Hindi]
      hi: "स्टड"
    },
    description: {
      en: "Full-threaded rods and double-ended studs in standard lengths.",
      // [PROOFREAD: Telugu]
      te: "థ్రెడెడ్ రాడ్లు మరియు డబుల్-ఎండెడ్ స్టడ్లు.",
      // [PROOFREAD: Hindi]
      hi: "थ्रेडेड रॉड और डबल-एंडेड स्टड।"
    },
    image: `${BP}/images/products/studs.jpg`
  },
  {
    slug: "screws",
    name: {
      en: "Screws",
      // [PROOFREAD: Telugu]
      te: "స్క్రూలు",
      // [PROOFREAD: Hindi]
      hi: "स्क्रू"
    },
    description: {
      en: "Machine screws, self-tapping screws, coach screws, and wood screws.",
      // [PROOFREAD: Telugu]
      te: "మెషిన్ స్క్రూలు, సెల్ఫ్-ట్యాపింగ్ స్క్రూలు మరియు వుడ్ స్క్రూలు.",
      // [PROOFREAD: Hindi]
      hi: "मशीन स्क्रू, सेल्फ-टैपिंग स्क्रू और वुड स्क्रू।"
    },
    image: `${BP}/images/products/screws.jpg`
  },
  {
    slug: "anchor-bolts",
    name: {
      en: "Anchor Bolts",
      // [PROOFREAD: Telugu]
      te: "యాంకర్ బోల్టులు",
      // [PROOFREAD: Hindi]
      hi: "एंकर बोल्ट"
    },
    description: {
      en: "Expansion anchor bolts and foundation fasteners for concrete and masonry.",
      // [PROOFREAD: Telugu]
      te: "కాంక్రీట్ మరియు గోడల కోసం ఎక్స్‌పాన్షన్ యాంకర్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "कंक्रीट और चिनाई के लिए एक्सपेंशन एंकर बोल्ट।"
    },
    image: `${BP}/images/products/anchor-bolts.jpg`
  },
  {
    slug: "other-fasteners",
    name: {
      en: "Other Fasteners",
      // [PROOFREAD: Telugu]
      te: "ఇతర ఫాస్టెనర్లు",
      // [PROOFREAD: Hindi]
      hi: "अन्य फास्टनर्स"
    },
    description: {
      en: "U-bolts, carriage bolts, eye bolts, rivets, and split pins.",
      // [PROOFREAD: Telugu]
      te: "U-బోల్టులు, క్యారేజ్ బోల్టులు, ఐ బోల్టులు, రివెట్లు మరియు స్ప్లిట్ పిన్లు.",
      // [PROOFREAD: Hindi]
      hi: "U-बोल्ट, कैरिज बोल्ट, आई बोल्ट, रिवेट और स्प्लिट पिन।"
    },
    image: `${BP}/images/products/other-fasteners.jpg`
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "tvs-hex-bolts-full-thread",
    category: "hex-bolts",
    name: {
      en: "Hex Bolts (Full Thread)",
      // [PROOFREAD: Telugu]
      te: "హెక్స్ బోల్టులు (ఫుల్ థ్రెడ్)",
      // [PROOFREAD: Hindi]
      hi: "हेक्स बोल्ट (फुल थ्रेड)"
    },
    shortDescription: {
      en: "Standard metric & inch full-thread hex head bolts for general fabrication and shop stock.",
      // [PROOFREAD: Telugu]
      te: "సాధారణ ఫ్యాబ్రికేషన్ మరియు షాపు స్టాక్ కోసం స్టాండర్డ్ హెక్స్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "सामान्य फैब्रिकेशन और दुकान स्टॉक के लिए मानक हेक्स बोल्ट।"
    },
    fullDescription: {
      en: "Genuine TVS and standard full-thread hex bolts engineered for consistent thread accuracy and high clamping strength across hardware retail, machinery, and construction.",
      // [PROOFREAD: Telugu]
      te: "రిటైల్ షాపులు, మెషినరీ మరియు నిర్మాణ పనుల కోసం అసలైన TVS మరియు స్టాండర్డ్ ఫుల్-థ్రెడ్ హెక్స్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "रिटेल दुकानों, मशीनरी और निर्माण कार्य के लिए असली TVS और मानक फुल-थ्रेड हेक्स बोल्ट।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M6", "M8", "M10", "M12", "M16", "M20", "M24", "1/4\" to 1\""],
    grades: ["4.6", "8.8", "10.9 (TVS)"],
    packaging: {
      en: "Bulk Boxes / Gunny Bags (10 kg, 25 kg, 50 kg)",
      // [PROOFREAD: Telugu]
      te: "బల్క్ బాక్సులు / బస్తాలు (10 kg, 25 kg, 50 kg)",
      // [PROOFREAD: Hindi]
      hi: "थोक बॉक्स / बोरी (10 kg, 25 kg, 50 kg)"
    },
    image: `${BP}/images/products/hex-bolts.jpg`
  },
  {
    slug: "hex-bolts-half-thread",
    category: "hex-bolts",
    name: {
      en: "Hex Bolts (Half Thread / Structural)",
      // [PROOFREAD: Telugu]
      te: "హెక్స్ బోల్టులు (హాఫ్ థ్రెడ్)",
      // [PROOFREAD: Hindi]
      hi: "हेक्स बोल्ट (हाफ थ्रेड)"
    },
    shortDescription: {
      en: "Unthreaded shank hex bolts for heavy structural joints and shear loads.",
      // [PROOFREAD: Telugu]
      te: "భారీ నిర్మాణ జాయింట్ల కోసం హాఫ్-థ్రెడ్ హెక్స్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "भारी स्ट्रक्चरल जोड़ों के लिए हाफ-थ्रेड हेक्स बोल्ट।"
    },
    fullDescription: {
      en: "Half-thread hex bolts provide an unthreaded grip shank for superior shear resistance in steel structures, sheds, and heavy equipment.",
      // [PROOFREAD: Telugu]
      te: "స్టీల్ నిర్మాణాలు, షెడ్లు మరియు భారీ యంత్రాలలో బలమైన పట్టు కోసం హాఫ్-థ్రెడ్ హెక్స్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "स्टील ढांचे, शेड और भारी मशीनरी में मजबूत पकड़ के लिए हाफ-थ्रेड हेक्स बोल्ट।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M10", "M12", "M16", "M20", "M24", "Lengths 40mm–200mm"],
    grades: ["4.6", "8.8 (TVS)"],
    packaging: {
      en: "Bulk Cartons / 50 kg Bags",
      // [PROOFREAD: Telugu]
      te: "బల్క్ కార్టన్లు / 50 kg బస్తాలు",
      // [PROOFREAD: Hindi]
      hi: "थोक कार्टन / 50 kg बोरी"
    },
    image: `${BP}/images/products/hex-bolts.jpg`
  },
  {
    slug: "hex-and-nylock-nuts",
    category: "nuts",
    name: {
      en: "Hex Nuts & Nylock Lock Nuts",
      // [PROOFREAD: Telugu]
      te: "హెక్స్ నట్లు & నైలాక్ లాక్ నట్లు",
      // [PROOFREAD: Hindi]
      hi: "हेक्स नट और नायलॉक लॉक नट"
    },
    shortDescription: {
      en: "Precision-tapped hex nuts, flange nuts, and vibration-resistant nylock nuts.",
      // [PROOFREAD: Telugu]
      te: "ఖచ్చితమైన థ్రెడ్ ఉన్న హెక్స్ నట్లు, ఫ్లాంజ్ నట్లు మరియు నైలాక్ నట్లు.",
      // [PROOFREAD: Hindi]
      hi: "सटीक थ्रेड वाले हेक्स नट, फ्लैंज नट और नायलॉक लॉक नट।"
    },
    fullDescription: {
      en: "Matched hex nuts and nylon-insert lock nuts designed to pair cleanly with TVS and standard bolts without thread stripping.",
      // [PROOFREAD: Telugu]
      te: "TVS మరియు స్టాండర్డ్ బోల్టులకు సరిపోయే బలమైన హెక్స్ నట్లు మరియు నైలాక్ లాక్ నట్లు.",
      // [PROOFREAD: Hindi]
      hi: "TVS और मानक बोल्ट के साथ पूरी तरह फिट होने वाले हेक्स नट और नायलॉक लॉक नट।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M6", "M8", "M10", "M12", "M16", "M20", "M24"],
    grades: ["Class 6", "Class 8", "Class 10"],
    packaging: {
      en: "Standard Wholesale Boxes & Bulk Bags",
      // [PROOFREAD: Telugu]
      te: "హోల్‌సేల్ బాక్సులు & బల్క్ బస్తాలు",
      // [PROOFREAD: Hindi]
      hi: "होलसेल बॉक्स और थोक बोरी"
    },
    image: `${BP}/images/products/nuts.jpg`
  },
  {
    slug: "flat-and-spring-washers",
    category: "washers",
    name: {
      en: "Plain Flat & Spring Lock Washers",
      // [PROOFREAD: Telugu]
      te: "ఫ్లాట్ & స్ప్రింగ్ లాక్ వాషర్లు",
      // [PROOFREAD: Hindi]
      hi: "प्लेन फ्लैट और स्प्रिंग लॉक वॉशर"
    },
    shortDescription: {
      en: "Load-distributing flat washers and split spring washers for secure joints.",
      // [PROOFREAD: Telugu]
      te: "లోడ్ పంచడానికి ఫ్లాట్ వాషర్లు మరియు స్ప్రింగ్ లాక్ వాషర్లు.",
      // [PROOFREAD: Hindi]
      hi: "लोड बांटने के लिए फ्लैट वॉशर और स्प्रिंग लॉक वॉशर।"
    },
    fullDescription: {
      en: "Punched flat washers and hardened spring lock washers in metric and inch bore sizes to protect surfaces and prevent nut loosening under vibration.",
      // [PROOFREAD: Telugu]
      te: "నట్లు వదులు కాకుండా రక్షించే మెట్రిక్ మరియు ఇంచ్ సైజు ఫ్లాట్ మరియు స్ప్రింగ్ వాషర్లు.",
      // [PROOFREAD: Hindi]
      hi: "कंपन में नट ढीला होने से बचाने वाले मीट्रिक और इंच साइज के फ्लैट और स्प्रिंग वॉशर।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M6", "M8", "M10", "M12", "M16", "M20", "M24"],
    grades: ["Standard Mild Steel", "Spring Steel"],
    packaging: {
      en: "1 kg, 5 kg, 25 kg Packs",
      // [PROOFREAD: Telugu]
      te: "1 kg, 5 kg, 25 kg ప్యాకెట్లు",
      // [PROOFREAD: Hindi]
      hi: "1 kg, 5 kg, 25 kg पैक"
    },
    image: `${BP}/images/products/washers.jpg`
  },
  {
    slug: "threaded-rods-and-studs",
    category: "studs",
    name: {
      en: "Threaded Rods & Double-Ended Studs",
      // [PROOFREAD: Telugu]
      te: "థ్రెడెడ్ రాడ్లు & డబుల్-ఎండెడ్ స్టడ్లు",
      // [PROOFREAD: Hindi]
      hi: "थ्रेडेड रॉड और डबल-एंडेड स्टड"
    },
    shortDescription: {
      en: "1-meter and 2-meter threaded bars plus custom-length clamping studs.",
      // [PROOFREAD: Telugu]
      te: "1 మీటర్ మరియు 2 మీటర్ల థ్రెడెడ్ రాడ్లు మరియు స్టడ్లు.",
      // [PROOFREAD: Hindi]
      hi: "1 मीटर और 2 मीटर थ्रेडेड रॉड और क्लैम्पिंग स्टड।"
    },
    fullDescription: {
      en: "Full-length threaded rods and double-ended studs used widely by MEP contractors, roofing fabricators, and industrial maintenance teams.",
      // [PROOFREAD: Telugu]
      te: "కాంట్రాక్టర్లు, రూఫింగ్ మరియు ఇండస్ట్రియల్ పనులకు ఉపయోగపడే థ్రెడెడ్ రాడ్లు.",
      // [PROOFREAD: Hindi]
      hi: "ठेकेदारों, रूफिंग और इंडस्ट्रियल काम के लिए उपयोगी थ्रेडेड रॉड और स्टड।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M6", "M8", "M10", "M12", "M16", "M20 (1m / 2m / 3ft)"],
    grades: ["4.6", "8.8"],
    packaging: {
      en: "Bundles of 10 / 25 Pieces",
      // [PROOFREAD: Telugu]
      te: "10 / 25 పీసుల బండిల్స్",
      // [PROOFREAD: Hindi]
      hi: "10 / 25 पीस के बंडल"
    },
    image: `${BP}/images/products/studs.jpg`
  },
  {
    slug: "machine-and-self-tapping-screws",
    category: "screws",
    name: {
      en: "Machine, Self-Tapping & Coach Screws",
      // [PROOFREAD: Telugu]
      te: "మెషిన్, సెల్ఫ్-ట్యాపింగ్ & కోచ్ స్క్రూలు",
      // [PROOFREAD: Hindi]
      hi: "मशीन, सेल्फ-टैपिंग और कोच स्क्रू"
    },
    shortDescription: {
      en: "Pan, countersunk, hex-head coach, and sheet-metal screws for retail and trade.",
      // [PROOFREAD: Telugu]
      te: "హార్డ్‌వేర్ షాపులు మరియు ట్రేడ్ కోసం వివిధ రకాల స్క్రూలు.",
      // [PROOFREAD: Hindi]
      hi: "दुकानों और व्यापार के लिए मशीन, सेल्फ-टैपिंग और कोच स्क्रू।"
    },
    fullDescription: {
      en: "Complete wholesale range of machine screws, self-tapping sheet-metal screws, and heavy wood/coach screws in bright zinc-plated and mild steel finishes.",
      // [PROOFREAD: Telugu]
      te: "జింక్-ప్లేటెడ్ మరియు మైల్డ్ స్టీల్ ఫినిష్‌లలో పూర్తి స్థాయి స్క్రూల సరఫరా.",
      // [PROOFREAD: Hindi]
      hi: "ज़िंक-प्लेटेड और माइल्ड स्टील फ़िनिश में स्क्रू की पूरी होलसेल रेंज।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M3 to M10", "#6 to #14", "Coach 6mm–12mm"],
    grades: ["Commercial", "Hardened"],
    packaging: {
      en: "100 / 200 / 500 Piece Boxes",
      // [PROOFREAD: Telugu]
      te: "100 / 200 / 500 పీసుల బాక్సులు",
      // [PROOFREAD: Hindi]
      hi: "100 / 200 / 500 पीस बॉक्स"
    },
    image: `${BP}/images/products/screws.jpg`
  },
  {
    slug: "expansion-anchor-bolts",
    category: "anchor-bolts",
    name: {
      en: "Expansion & Foundation Anchor Bolts",
      // [PROOFREAD: Telugu]
      te: "ఎక్స్‌పాన్షన్ & ఫౌండేషన్ యాంకర్ బోల్టులు",
      // [PROOFREAD: Hindi]
      hi: "एक्सपेंशन और फाउंडेशन एंकर बोल्ट"
    },
    shortDescription: {
      en: "Heavy-duty sleeve anchors, wedge anchors, and L/J foundation bolts.",
      // [PROOFREAD: Telugu]
      te: "కాంక్రీట్ కోసం హెవీ-డ్యూటీ స్లీవ్ మరియు వెడ్జ్ యాంకర్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "कंक्रीट के लिए हैवी-ड्यूटी स्लीव, वेज और फाउंडेशन एंकर बोल्ट।"
    },
    fullDescription: {
      en: "Reliable concrete expansion anchors and foundation bolts trusted by civil contractors for railings, machinery bases, and structural columns.",
      // [PROOFREAD: Telugu]
      te: "రైలింగ్స్, మెషినరీ బేస్ మరియు పిల్లర్ల కోసం సివిల్ కాంట్రాక్టర్లు వాడే యాంకర్ బోల్టులు.",
      // [PROOFREAD: Hindi]
      hi: "रेलिंग, मशीनरी बेस और कॉलम के लिए सिविल ठेकेदारों द्वारा उपयोग किए जाने वाले एंकर बोल्ट।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["M8", "M10", "M12", "M16", "M20"],
    grades: ["Heavy-Duty Expansion", "MS Foundation"],
    packaging: {
      en: "Boxes of 25 / 50 Pieces",
      // [PROOFREAD: Telugu]
      te: "25 / 50 పీసుల బాక్సులు",
      // [PROOFREAD: Hindi]
      hi: "25 / 50 पीस बॉक्स"
    },
    image: `${BP}/images/products/anchor-bolts.jpg`
  },
  {
    slug: "u-bolts-carriage-bolts-rivets",
    category: "other-fasteners",
    name: {
      en: "U-Bolts, Carriage Bolts & Rivets",
      // [PROOFREAD: Telugu]
      te: "U-బోల్టులు, క్యారేజ్ బోల్టులు & రివెట్లు",
      // [PROOFREAD: Hindi]
      hi: "U-बोल्ट, कैरिज बोल्ट और रिवेट"
    },
    shortDescription: {
      en: "Pipe-clamping U-bolts, round-head carriage bolts, eye bolts, and split pins.",
      // [PROOFREAD: Telugu]
      te: "పైపు క్లాంపింగ్ U-బోల్టులు, క్యారేజ్ బోల్టులు, ఐ బోల్టులు మరియు స్ప్లిట్ పిన్లు.",
      // [PROOFREAD: Hindi]
      hi: "पाइप क्लैम्पिंग U-बोल्ट, कैरिज बोल्ट, आई बोल्ट और स्प्लिट पिन।"
    },
    fullDescription: {
      en: "Specialty wholesale fasteners including pipe U-bolts, coach/carriage bolts, lifting eye bolts, MS rivets, and cotter split pins.",
      // [PROOFREAD: Telugu]
      te: "ప్రత్యేక అవసరాల కోసం U-బోల్టులు, క్యారేజ్ బోల్టులు, రివెట్లు మరియు స్ప్లిట్ పిన్లు.",
      // [PROOFREAD: Hindi]
      hi: "विशेष उपयोग के लिए U-बोल्ट, कैरिज बोल्ट, रिवेट और स्प्लिट पिन।"
    },
    materials: ["mild-steel", "zinc-plated"],
    sizes: ["1/2\" to 6\" Pipe U-Bolts", "M6–M16 Carriage"],
    grades: ["Standard MS", "Zinc-Plated"],
    packaging: {
      en: "Wholesale Packs / Bulk Orders",
      // [PROOFREAD: Telugu]
      te: "హోల్‌సేల్ ప్యాకులు / బల్క్ ఆర్డర్లు",
      // [PROOFREAD: Hindi]
      hi: "होलसेल पैक / थोक ऑर्डर"
    },
    image: `${BP}/images/products/other-fasteners.jpg`
  }
];

export function getLocalizedText(text: LocalizedText, lang: Locale): string {
  return text[lang] || text.en;
}
