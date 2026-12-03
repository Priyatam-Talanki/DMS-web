import type { Locale } from "./business";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  langName: string;
  brandName: string;
  brandShort: string;
  tagline: string;
  tvsBadge: string;
  skipToContent: string;
  navHome: string;
  navAbout: string;
  navProducts: string;
  navEnquiry: string;
  navMenu: string;
  navCloseMenu: string;
  navCall: string;
  navWhatsapp: string;
  openNowChip: string;
  closedNowChip: string;
  heroLead: string;
  heroPrimaryCta: string;
  heroCallPrimary: string;
  heroCallSecondary: string;
  heroWhatsappBtn: string;
  heroHoursLabel: string;
  heroSpecGradesLabel: string;
  heroSpecSizesLabel: string;
  heroSpecFinishLabel: string;
  heroSpecFinishValue: string;
  trustSince: string;
  trustTvs: string;
  trustWholesale: string;
  trustLocation: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  categoryItemsCount: string;
  viewAllProducts: string;
  whyTitle: string;
  whySubtitle: string;
  why1Title: string;
  why1Desc: string;
  why2Title: string;
  why2Desc: string;
  why3Title: string;
  why3Desc: string;
  why4Title: string;
  why4Desc: string;
  serveTitle: string;
  serveSubtitle: string;
  serveShopsTitle: string;
  serveShopsDesc: string;
  serveWholesalersTitle: string;
  serveWholesalersDesc: string;
  serveContractorsTitle: string;
  serveContractorsDesc: string;
  tvsTitle: string;
  tvsSubtitle: string;
  tvsCloseLightbox: string;
  refTitle: string;
  refSubtitle: string;
  refClassCol: string;
  refTensileCol: string;
  refSizesCol: string;
  refUseCol: string;
  refRow1Use: string;
  refRow2Use: string;
  refRow3Use: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FaqItem[];
  ctaBandTitle: string;
  ctaBandSubtitle: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  aboutTimeline1Title: string;
  aboutTimeline1Desc: string;
  aboutTimeline2Title: string;
  aboutTimeline2Desc: string;
  aboutTimeline3Title: string;
  aboutTimeline3Desc: string;
  aboutValuesTitle: string;
  aboutValue1: string;
  aboutValue2: string;
  aboutValue3: string;
  readOurStory: string;
  productsTitle: string;
  productsSubtitle: string;
  filtersHeading: string;
  openFilters: string;
  closeFilters: string;
  clearFilters: string;
  resultsCount: string;
  searchPlaceholder: string;
  filterAllMaterials: string;
  filterMildSteel: string;
  filterZincPlated: string;
  filterAllCategories: string;
  noProductsFound: string;
  viewDetails: string;
  backToProducts: string;
  materialLabel: string;
  sizesLabel: string;
  gradesLabel: string;
  packagingLabel: string;
  relatedProductsTitle: string;
  enquiryPageTitle: string;
  enquiryPageSubtitle: string;
  formHeading: string;
  formSubtext: string;
  formName: string;
  formPhone: string;
  formEmail: string;
  formMessage: string;
  formSubmitEmail: string;
  formSubmitting: string;
  formSubmitWhatsapp: string;
  formSuccess: string;
  formErrorRequired: string;
  contactDetailsHeading: string;
  hoursLabel: string;
  addressLabel: string;
  gstLabel: string;
  footerAbout: string;
  footerQuickLinks: string;
  footerContactHeading: string;
  footerCopyright: string;
  scrollToTop: string;
  notFoundTitle: string;
  notFoundDesc: string;
  notFoundBackHome: string;
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    langName: "English",
    brandName: "Durgamalleswara Enterprises",
    brandShort: "DME",
    tagline: "Authorised Stockist. Trusted Since 1970.",
    tvsBadge: "Authorised TVS Stockist – Vijayawada",
    skipToContent: "Skip to main content",
    navHome: "Home",
    navAbout: "Legacy & About",
    navProducts: "Product Portfolio",
    navEnquiry: "Contact",
    navMenu: "Menu",
    navCloseMenu: "Close menu",
    navCall: "Call",
    navWhatsapp: "WhatsApp",
    openNowChip: "Open now",
    closedNowChip: "Closed now",
    heroLead:
      "Established hardware & industrial fastener house in Vijayawada supplying genuine TVS and standard bolts, nuts, washers, studs, screws, and anchor bolts across Andhra Pradesh.",
    heroPrimaryCta: "Explore Product Range",
    heroCallPrimary: "Call 9291566978",
    heroCallSecondary: "Call 9928861999",
    heroWhatsappBtn: "WhatsApp Us",
    heroHoursLabel: "Business Hours (IST):",
    heroSpecGradesLabel: "Property Classes",
    heroSpecSizesLabel: "Metric & Inch Range",
    heroSpecFinishLabel: "Finishes",
    heroSpecFinishValue: "Mild Steel & Zinc-Plated",
    trustSince: "Established 1970",
    trustTvs: "Authorised TVS Stockist",
    trustWholesale: "Industrial & Trade Supply",
    trustLocation: "Vijayawada, AP",
    categoriesTitle: "Fastener Portfolio",
    categoriesSubtitle: "Comprehensive range across 7 core industrial fastener lines.",
    categoryItemsCount: "lines",
    viewAllProducts: "View Complete Portfolio",
    whyTitle: "Why Durgamalleswara Enterprises",
    whySubtitle: "Over five decades of dependability for hardware counters, dealers, and contractors.",
    why1Title: "Trusted Legacy Since 1970",
    why1Desc:
      "Serving Vijayawada's iron and hardware trade for over five decades, formerly as Sri Venkatakanaka Durga Iron & Hardware.",
    why2Title: "Genuine TVS Authorised Stock",
    why2Desc:
      "Authorised Stockist for TVS bolts and nuts in Vijayawada with verified tensile grades and thread precision.",
    why3Title: "Complete Industrial Range",
    why3Desc:
      "From M6–M24 metric hex bolts to structural studs, washers, screws, and heavy concrete anchors under one roof.",
    why4Title: "Direct Counter Relationship",
    why4Desc:
      "Speak directly with our Vijayawada counter from 9:30 AM to 8:00 PM for specifications and availability.",
    serveTitle: "Industries & Partners We Serve",
    serveSubtitle: "Long-standing supply relationships with MSMEs, trade counters, and engineering projects.",
    serveShopsTitle: "Hardware Retail Counters",
    serveShopsDesc:
      "Dependable year-round availability of standard metric and inch fasteners for retail hardware businesses.",
    serveWholesalersTitle: "Regional Dealers & Distributors",
    serveWholesalersDesc:
      "Genuine TVS high-tensile and mild steel fastener lines supplied from Vijayawada across Andhra Pradesh.",
    serveContractorsTitle: "Contractors, Fabricators & MSMEs",
    serveContractorsDesc:
      "Structural hex bolts, threaded studs, washers, and foundation anchors for civil, MEP, and factory installations.",
    tvsTitle: "TVS Authorised Stockist",
    tvsSubtitle: "Official authorisation credentials.",
    tvsCloseLightbox: "Close preview",
    refTitle: "Engineering Standards & Spanner Reference (ISO 898-1)",
    refSubtitle: "Interactive metric head dimensions, thread pitch, and tensile classes supplied by DME.",
    refClassCol: "Property Class",
    refTensileCol: "Nominal Tensile Strength",
    refSizesCol: "Metric Thread Size",
    refUseCol: "Typical Engineering Application",
    refRow1Use: "General hardware, fabrication & MS assemblies",
    refRow2Use: "Structural steel joints, machinery & TVS high-tensile",
    refRow3Use: "Heavy clamping, automotive & high-load structures",
    faqTitle: "Company & Product FAQs",
    faqSubtitle: "Key information about Durgamalleswara Enterprises and our fastener range.",
    faqs: [
      {
        question: "Are you an Authorised Stockist for TVS bolts and nuts?",
        answer:
          "Yes. Durgamalleswara Enterprises is an Authorised Stockist for TVS bolts and nuts in Vijayawada, Andhra Pradesh."
      },
      {
        question: "What is the history of Durgamalleswara Enterprises?",
        answer:
          "Our business was originally established in 1970 as 'Sri Venkatakanaka Durga Iron & Hardware' in Vijayawada and was renamed 'Durgamalleswara Enterprises' in 2017 with a dedicated focus on bolts, nuts, and industrial fasteners."
      },
      {
        question: "What materials, grades, and finishes do you carry?",
        answer:
          "We carry fasteners in Mild Steel (MS) and bright Zinc-Plated finishes across metric (M6 to M24) and inch dimensions, including property classes 4.6, 8.8, and 10.9."
      },
      {
        question: "Who does Durgamalleswara Enterprises work with?",
        answer:
          "We work primarily with hardware shops, wholesale dealers, civil and structural contractors, fabricators, and MSMEs across Vijayawada and Andhra Pradesh."
      },
      {
        question: "How can we reach your Vijayawada office?",
        answer:
          "You can call us directly on 9291566978 or 9928861999, message us on WhatsApp, or email durgamalleswarae2017@gmail.com between 9:30 AM and 8:00 PM."
      }
    ],
    ctaBandTitle: "Connect With Durgamalleswara Enterprises",
    ctaBandSubtitle:
      "Speak directly with our Vijayawada office for product specifications and trade enquiries.",
    aboutTitle: "About Durgamalleswara Enterprises",
    aboutSubtitle: "Five decades of integrity in iron, hardware, and precision fasteners.",
    aboutP1:
      "Originally established in 1970 as \"Sri Venkatakanaka Durga Iron & Hardware\", our family enterprise has been a trusted pillar of Vijayawada's hardware trade for more than 55 years.",
    aboutP2:
      "In 2017, we evolved and renamed our firm to \"Durgamalleswara Enterprises\" with a specialized focus on bolts, nuts, washers, studs, and industrial fasteners.",
    aboutP3:
      "Today, as an Authorised Stockist for TVS bolts and nuts in Vijayawada, we partner with hardware retailers, regional distributors, contractors, and MSME manufacturers across Andhra Pradesh.",
    aboutTimeline1Title: "1970 — Foundation",
    aboutTimeline1Desc: "Established in Vijayawada as Sri Venkatakanaka Durga Iron & Hardware.",
    aboutTimeline2Title: "2017 — Dedicated Fastener Identity",
    aboutTimeline2Desc:
      "Renamed Durgamalleswara Enterprises with a specialized focus on industrial bolts, nuts, and fasteners.",
    aboutTimeline3Title: "Today — Authorised TVS Stockist",
    aboutTimeline3Desc:
      "Trusted fastener partner to shops, wholesalers, contractors, and MSMEs across Andhra Pradesh.",
    aboutValuesTitle: "Our Core Principles",
    aboutValue1: "Authentic TVS & standard quality-assured fasteners",
    aboutValue2: "Transparent, direct relationships with trade & MSME partners",
    aboutValue3: "Consistent specifications across metric & inch standards",
    readOurStory: "Read Our Full Story",
    productsTitle: "Fastener Product Portfolio",
    productsSubtitle:
      "Explore our complete range of bolts, nuts, washers, studs, screws, and anchors by category or finish.",
    filtersHeading: "Filter Portfolio",
    openFilters: "Filter Range",
    closeFilters: "Show Results",
    clearFilters: "Reset",
    resultsCount: "product lines",
    searchPlaceholder: "Search hex bolts, nuts, M12, 8.8...",
    filterAllMaterials: "All Finishes",
    filterMildSteel: "Mild Steel (MS)",
    filterZincPlated: "Zinc-Plated",
    filterAllCategories: "All Categories",
    noProductsFound: "No matching fastener lines found. Reset filters to view all.",
    viewDetails: "View Specifications",
    backToProducts: "Back to Product Portfolio",
    materialLabel: "Available Finishes",
    sizesLabel: "Size Range",
    gradesLabel: "Grades / Standards",
    packagingLabel: "Standard Packing",
    relatedProductsTitle: "More From Our Portfolio",
    enquiryPageTitle: "Contact Durgamalleswara Enterprises",
    enquiryPageSubtitle:
      "Reach our Vijayawada office directly by phone, WhatsApp, or email between 9:30 AM and 8:00 PM.",
    formHeading: "Send Us a Message",
    formSubtext:
      "Share your business details and message below, or connect instantly via phone or WhatsApp.",
    formName: "Your Name / Firm Name *",
    formPhone: "Phone Number *",
    formEmail: "Email Address (Optional)",
    formMessage: "Your Message / Requirement Details",
    formSubmitEmail: "Send Message",
    formSubmitting: "Sending...",
    formSubmitWhatsapp: "Chat on WhatsApp",
    formSuccess: "Thank you for reaching out. Our Vijayawada office will get back to you shortly.",
    formErrorRequired: "Please enter your name and a valid phone number.",
    contactDetailsHeading: "Vijayawada Office & Direct Lines",
    hoursLabel: "Working Hours",
    addressLabel: "Location",
    gstLabel: "GSTIN",
    footerAbout:
      "Established fastener & hardware house in Vijayawada. Authorised Stockist for TVS bolts and nuts. Trusted since 1970.",
    footerQuickLinks: "Navigation",
    footerContactHeading: "Direct Contact",
    footerCopyright: "© 2026 Durgamalleswara Enterprises, Vijayawada. All rights reserved.",
    scrollToTop: "Back to top",
    notFoundTitle: "Page not found",
    notFoundDesc: "The page you requested could not be found. Return to our company home page.",
    notFoundBackHome: "Back to Home"
  },

  // ===========================================================================
  // [PROOFREAD: Telugu] — Please have a native Telugu speaker proofread below
  // ===========================================================================
  te: {
    langName: "తెలుగు",
    brandName: "దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్",
    brandShort: "DME",
    tagline: "అధికారిక స్టాకిస్ట్. 1970 నుండి నమ్మకం.",
    tvsBadge: "అధికారిక TVS స్టాకిస్ట్ – విజయవాడ",
    skipToContent: "ప్రధాన కంటెంట్‌కు వెళ్ళండి",
    navHome: "హోమ్",
    navAbout: "మా చరిత్ర",
    navProducts: "ఉత్పత్తుల వివరాలు",
    navEnquiry: "సంప్రదించండి",
    navMenu: "మెనూ",
    navCloseMenu: "మెనూ మూసివేయి",
    navCall: "కాల్",
    navWhatsapp: "వాట్సాప్",
    openNowChip: "ఇప్పుడు తెరిచి ఉంది",
    closedNowChip: "ఇప్పుడు మూసి ఉంది",
    heroLead:
      "విజయవాడ మరియు ఆంధ్రప్రదేశ్ అంతటా అసలైన TVS మరియు స్టాండర్డ్ బోల్టులు, నట్లు, వాషర్లు, స్టడ్లు, స్క్రూలు మరియు యాంకర్ బోల్టుల నమ్మకమైన సంస్థ.",
    heroPrimaryCta: "ఉత్పత్తుల శ్రేణి చూడండి",
    heroCallPrimary: "కాల్ 9291566978",
    heroCallSecondary: "కాల్ 9928861999",
    heroWhatsappBtn: "వాట్సాప్ చేయండి",
    heroHoursLabel: "పని వేళలు (IST):",
    heroSpecGradesLabel: "ప్రాపర్టీ క్లాసులు",
    heroSpecSizesLabel: "మెట్రిక్ & ఇంచ్ సైజులు",
    heroSpecFinishLabel: "ఫినిష్‌లు",
    heroSpecFinishValue: "మైల్డ్ స్టీల్ & జింక్-ప్లేటెడ్",
    trustSince: "1970 నుండి స్థాపితం",
    trustTvs: "అధికారిక TVS స్టాకిస్ట్",
    trustWholesale: "ఇండస్ట్రియల్ & ట్రేడ్ సరఫరా",
    trustLocation: "విజయవాడ, AP",
    categoriesTitle: "మా ఫాస్టెనర్ విభాగాలు",
    categoriesSubtitle: "7 ప్రధాన ఇండస్ట్రియల్ ఫాస్టెనర్ విభాగాలలో పూర్తి శ్రేణి.",
    categoryItemsCount: "రకాలు",
    viewAllProducts: "అన్ని ఉత్పత్తులు చూడండి",
    whyTitle: "దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్ ప్రత్యేకత",
    whySubtitle: "హార్డ్‌వేర్ వ్యాపారులు, డీలర్లు మరియు కాంట్రాక్టర్లకు 50 ఏళ్లకు పైగా నమ్మకం.",
    why1Title: "1970 నుండి నమ్మకమైన వారసత్వం",
    why1Desc:
      "50 ఏళ్లకు పైగా విజయవాడ హార్డ్‌వేర్ రంగంలో సేవలు (గతంలో శ్రీ వెంకటకనక దుర్గ ఐరన్ & హార్డ్‌వేర్).",
    why2Title: "అసలైన TVS అధికారిక స్టాక్",
    why2Desc: "విజయవాడలో TVS బోల్టులు మరియు నట్లకు అధికారిక స్టాకిస్ట్.",
    why3Title: "పూర్తి ఇండస్ట్రియల్ శ్రేణి",
    why3Desc: "M6–M24 హెక్స్ బోల్టుల నుండి స్టడ్లు, వాషర్లు, స్క్రూలు మరియు యాంకర్ బోల్టుల వరకు.",
    why4Title: "నేరుగా సంప్రదింపు",
    why4Desc: "ఉదయం 9:30 నుండి రాత్రి 8:00 వరకు మా విజయవాడ కార్యాలయంతో నేరుగా మాట్లాడండి.",
    serveTitle: "మేము సేవలందించే రంగాలు",
    serveSubtitle: "MSMEలు, హార్డ్‌వేర్ షాపులు మరియు నిర్మాణ సంస్థలతో దీర్ఘకాలిక అనుబంధం.",
    serveShopsTitle: "హార్డ్‌వేర్ రిటైల్ షాపులు",
    serveShopsDesc: "రిటైల్ హార్డ్‌వేర్ వ్యాపారాలకు ఏడాది పొడవునా నమ్మకమైన మెట్రిక్ మరియు ఇంచ్ ఫాస్టెనర్లు.",
    serveWholesalersTitle: "డీలర్లు & డిస్ట్రిబ్యూటర్లు",
    serveWholesalersDesc: "విజయవాడ నుండి ఆంధ్రప్రదేశ్ అంతటా అసలైన TVS మరియు స్టాండర్డ్ ఫాస్టెనర్లు.",
    serveContractorsTitle: "కాంట్రాక్టర్లు, ఫ్యాబ్రికేటర్లు & MSMEలు",
    serveContractorsDesc: "సివిల్, ఫ్యాక్టరీ మరియు ఇండస్ట్రియల్ పనులకు అవసరమైన హెక్స్ బోల్టులు మరియు యాంకర్లు.",
    tvsTitle: "TVS అధికారిక స్టాకిస్ట్",
    tvsSubtitle: "అధికారిక ధృవీకరణ పత్రం.",
    tvsCloseLightbox: "మూసివేయి",
    refTitle: "ఇంజనీరింగ్ స్టాండర్డ్స్ & స్పానర్ రిఫరెన్స్ (ISO 898-1)",
    refSubtitle: "మెట్రిక్ సైజులు, స్పానర్ కొలతలు మరియు టెన్సైల్ గ్రేడ్ల వివరాలు.",
    refClassCol: "ప్రాపర్టీ క్లాస్",
    refTensileCol: "టెన్సైల్ బలం",
    refSizesCol: "మెట్రిక్ సైజు",
    refUseCol: "సాధారణ ఉపయోగం",
    refRow1Use: "సాధారణ హార్డ్‌వేర్ & ఫ్యాబ్రికేషన్",
    refRow2Use: "నిర్మాణాలు, మెషినరీ & TVS హై-టెన్సైల్",
    refRow3Use: "భారీ క్లాంపింగ్ & హై-లోడ్ నిర్మాణాలు",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
    faqSubtitle: "మా సంస్థ మరియు ఫాస్టెనర్ ఉత్పత్తుల గురించిన ముఖ్య సమాచారం.",
    faqs: [
      {
        question: "మీరు TVS బోల్టులు మరియు నట్లకు అధికారిక స్టాకిస్ట్‌నా?",
        answer: "అవును, దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్ విజయవాడలో TVS బోల్టులు మరియు నట్లకు అధికారిక స్టాకిస్ట్."
      },
      {
        question: "దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్ ఎప్పుడు ప్రారంభమైంది?",
        answer:
          "మా సంస్థ 1970లో 'శ్రీ వెంకటకనక దుర్గ ఐరన్ & హార్డ్‌వేర్'గా ప్రారంభమై, 2017లో 'దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్'గా పేరు మార్చబడింది."
      },
      {
        question: "ఏ మెటీరియల్స్ మరియు గ్రేడ్లు అందుబాటులో ఉంటాయి?",
        answer:
          "మైల్డ్ స్టీల్ (MS) మరియు జింక్-ప్లేటెడ్ ఫినిష్‌లలో M6 నుండి M24 మరియు ఇంచ్ సైజులలో 4.6, 8.8, 10.9 గ్రేడ్లు లభిస్తాయి."
      },
      {
        question: "మీరు ఏ రంగాలకు సేవలందిస్తారు?",
        answer:
          "హార్డ్‌వేర్ షాపులు, డీలర్లు, సివిల్ కాంట్రాక్టర్లు, ఫ్యాబ్రికేటర్లు మరియు MSME పరిశ్రమలకు సేవలందిస్తాము."
      },
      {
        question: "మిమ్మల్ని ఎలా సంప్రదించాలి?",
        answer:
          "ఉదయం 9:30 నుండి రాత్రి 8:00 మధ్య 9291566978 లేదా 9928861999 కు కాల్ చేయవచ్చు లేదా వాట్సాప్ చేయవచ్చు."
      }
    ],
    ctaBandTitle: "దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్‌ను సంప్రదించండి",
    ctaBandSubtitle: "ఉత్పత్తుల వివరాల కోసం మా విజయవాడ కార్యాలయానికి కాల్ లేదా వాట్సాప్ చేయండి.",
    aboutTitle: "దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్ గురించి",
    aboutSubtitle: "ఇనుము, హార్డ్‌వేర్ మరియు ఫాస్టెనర్ రంగంలో ఐదు దశాబ్దాల నమ్మకం.",
    aboutP1:
      "1970లో \"శ్రీ వెంకటకనక దుర్గ ఐరన్ & హార్డ్‌వేర్\" పేరుతో ప్రారంభమైన మా కుటుంబ సంస్థ 55 ఏళ్లకు పైగా విజయవాడ వ్యాపార రంగంలో విశ్వాసాన్ని నిలబెట్టుకుంది.",
    aboutP2:
      "2017లో బోల్టులు, నట్లు మరియు ఇండస్ట్రియల్ ఫాస్టెనర్లపై ప్రత్యేక దృష్టితో \"దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్\"గా రూపుదిద్దుకుంది.",
    aboutP3:
      "నేడు విజయవాడలో TVS బోల్టులు మరియు నట్లకు అధికారిక స్టాకిస్ట్‌గా ఆంధ్రప్రదేశ్ అంతటా వ్యాపారులు, కాంట్రాక్టర్లు మరియు MSMEలకు సేవలందిస్తున్నాము.",
    aboutTimeline1Title: "1970 — స్థాపన",
    aboutTimeline1Desc: "విజయవాడలో శ్రీ వెంకటకనక దుర్గ ఐరన్ & హార్డ్‌వేర్ ప్రారంభం.",
    aboutTimeline2Title: "2017 — దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్",
    aboutTimeline2Desc: "ఇండస్ట్రియల్ బోల్టులు మరియు ఫాస్టెనర్ల కోసం ప్రత్యేక గుర్తింపు.",
    aboutTimeline3Title: "నేడు — అధికారిక TVS స్టాకిస్ట్",
    aboutTimeline3Desc: "ఆంధ్రప్రదేశ్ అంతటా వ్యాపారులు మరియు పరిశ్రమలకు నమ్మకమైన భాగస్వామి.",
    aboutValuesTitle: "మా విలువలు",
    aboutValue1: "అసలైన TVS మరియు నాణ్యమైన ఫాస్టెనర్లు",
    aboutValue2: "వ్యాపారులు మరియు MSMEలతో నేరుగా, పారదర్శక సంబంధాలు",
    aboutValue3: "మెట్రిక్ మరియు ఇంచ్ ప్రమాణాలలో ఖచ్చితమైన నాణ్యత",
    readOurStory: "మా పూర్తి చరిత్ర చదవండి",
    productsTitle: "ఫాస్టెనర్ ఉత్పత్తుల పోర్ట్‌ఫోలియో",
    productsSubtitle: "కేటగిరీ లేదా ఫినిష్ ఆధారంగా మా బోల్టులు, నట్లు, వాషర్లు మరియు యాంకర్ల వివరాలు చూడండి.",
    filtersHeading: "ఫిల్టర్లు",
    openFilters: "ఫిల్టర్లు",
    closeFilters: "చూడండి",
    clearFilters: "రీసెట్",
    resultsCount: "రకాలు",
    searchPlaceholder: "బోల్టులు, నట్లు, M12, 8.8 వెతకండి...",
    filterAllMaterials: "అన్ని ఫినిష్‌లు",
    filterMildSteel: "మైల్డ్ స్టీల్ (MS)",
    filterZincPlated: "జింక్-ప్లేటెడ్",
    filterAllCategories: "అన్ని విభాగాలు",
    noProductsFound: "సరిపోయే ఉత్పత్తులు కనుగొనబడలేదు. ఫిల్టర్లను రీసెట్ చేయండి.",
    viewDetails: "స్పెసిఫికేషన్లు చూడండి",
    backToProducts: "ఉత్పత్తుల పోర్ట్‌ఫోలియోకు తిరిగి వెళ్ళండి",
    materialLabel: "లభించే ఫినిష్‌లు",
    sizesLabel: "సైజుల శ్రేణి",
    gradesLabel: "గ్రేడ్లు / ప్రమాణాలు",
    packagingLabel: "సాధారణ ప్యాకింగ్",
    relatedProductsTitle: "మా ఇతర ఉత్పత్తులు",
    enquiryPageTitle: "మమ్మల్ని సంప్రదించండి",
    enquiryPageSubtitle:
      "ఉదయం 9:30 నుండి రాత్రి 8:00 వరకు ఫోన్, వాట్సాప్ లేదా ఇమెయిల్ ద్వారా మా విజయవాడ కార్యాలయాన్ని సంప్రదించండి.",
    formHeading: "మాకు సందేశం పంపండి",
    formSubtext: "మీ వివరాలను క్రింద నమోదు చేయండి లేదా నేరుగా ఫోన్ / వాట్సాప్ చేయండి.",
    formName: "మీ పేరు / సంస్థ పేరు *",
    formPhone: "ఫోన్ నంబర్ *",
    formEmail: "ఇమెయిల్ (ఐచ్ఛికం)",
    formMessage: "మీ సందేశం / వివరాలు",
    formSubmitEmail: "సందేశం పంపండి",
    formSubmitting: "పంపుతోంది...",
    formSubmitWhatsapp: "వాట్సాప్‌లో మాట్లాడండి",
    formSuccess: "ధన్యవాదాలు! మీ సందేశం అందింది. మేము త్వరలో సంప్రదిస్తాము.",
    formErrorRequired: "దయచేసి మీ పేరు మరియు సరైన ఫోన్ నంబర్ నమోదు చేయండి.",
    contactDetailsHeading: "విజయవాడ కార్యాలయం & ఫోన్ నంబర్లు",
    hoursLabel: "పని వేళలు",
    addressLabel: "ప్రాంతం",
    gstLabel: "GST నంబర్",
    footerAbout:
      "విజయవాడలో ప్రముఖ ఫాస్టెనర్ & హార్డ్‌వేర్ సంస్థ. TVS అధికారిక స్టాకిస్ట్. 1970 నుండి నమ్మకం.",
    footerQuickLinks: "పేజీలు",
    footerContactHeading: "నేరుగా సంప్రదించండి",
    footerCopyright: "© 2026 దుర్గమల్లేశ్వర ఎంటర్‌ప్రైజెస్, విజయవాడ. సర్వ హక్కులు ప్రత్యేకించబడినవి.",
    scrollToTop: "పైకి వెళ్ళండి",
    notFoundTitle: "పేజీ కనుగొనబడలేదు",
    notFoundDesc: "మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు. హోమ్ పేజీకి తిరిగి వెళ్ళండి.",
    notFoundBackHome: "హోమ్‌కు వెళ్ళండి"
  },

  // ===========================================================================
  // [PROOFREAD: Hindi] — Please have a native Hindi speaker proofread below
  // ===========================================================================
  hi: {
    langName: "हिन्दी",
    brandName: "दुर्गामल्लेश्वरा एंटरप्राइजेज",
    brandShort: "DME",
    tagline: "अधिकृत स्टॉकिस्ट। 1970 से भरोसेमंद।",
    tvsBadge: "अधिकृत TVS स्टॉकिस्ट – विजयवाड़ा",
    skipToContent: "मुख्य सामग्री पर जाएं",
    navHome: "होम",
    navAbout: "हमारी विरासत",
    navProducts: "उत्पाद पोर्टफोलियो",
    navEnquiry: "संपर्क करें",
    navMenu: "मेनू",
    navCloseMenu: "मेनू बंद करें",
    navCall: "कॉल",
    navWhatsapp: "व्हाट्सएप",
    openNowChip: "अभी खुला है",
    closedNowChip: "अभी बंद है",
    heroLead:
      "विजयवाड़ा और आंध्र प्रदेश में असली TVS और मानक बोल्ट, नट, वॉशर, स्टड, स्क्रू और एंकर बोल्ट का प्रतिष्ठित संस्थान।",
    heroPrimaryCta: "उत्पाद रेंज देखें",
    heroCallPrimary: "कॉल 9291566978",
    heroCallSecondary: "कॉल 9928861999",
    heroWhatsappBtn: "व्हाट्सएप करें",
    heroHoursLabel: "कार्य समय (IST):",
    heroSpecGradesLabel: "प्रॉपर्टी क्लास",
    heroSpecSizesLabel: "मीट्रिक और इंच रेंज",
    heroSpecFinishLabel: "फ़िनिश",
    heroSpecFinishValue: "माइल्ड स्टील और ज़िंक-प्लेटेड",
    trustSince: "1970 से स्थापित",
    trustTvs: "अधिकृत TVS स्टॉकिस्ट",
    trustWholesale: "इंडस्ट्रियल और ट्रेड सप्लाई",
    trustLocation: "विजयवाड़ा, AP",
    categoriesTitle: "फास्टनर पोर्टफोलियो",
    categoriesSubtitle: "7 प्रमुख इंडस्ट्रियल फास्टनर श्रेणियों में संपूर्ण रेंज।",
    categoryItemsCount: "श्रेणियाँ",
    viewAllProducts: "पूरा पोर्टफोलियो देखें",
    whyTitle: "दुर्गामल्लेश्वरा एंटरप्राइजेज की पहचान",
    whySubtitle: "हार्डवेयर व्यापारियों, डीलरों और ठेकेदारों का 5 दशकों से अधिक का भरोसा।",
    why1Title: "1970 से भरोसेमंद विरासत",
    why1Desc:
      "50 से अधिक वर्षों से विजयवाड़ा के हार्डवेयर क्षेत्र में सेवा (पूर्व में श्री वेंकटकनक दुर्गा आयरन एंड हार्डवेयर)।",
    why2Title: "असली TVS अधिकृत स्टॉक",
    why2Desc: "विजयवाड़ा में TVS बोल्ट और नट के अधिकृत स्टॉकिस्ट।",
    why3Title: "संपूर्ण इंडस्ट्रियल रेंज",
    why3Desc: "M6–M24 हेक्स बोल्ट से लेकर स्टड, वॉशर, स्क्रू और फाउंडेशन एंकर तक।",
    why4Title: "सीधा कार्यालय संपर्क",
    why4Desc: "सुबह 9:30 से रात 8:00 बजे तक हमारे विजयवाड़ा कार्यालय से सीधे बात करें।",
    serveTitle: "क्षेत्र और साझेदार",
    serveSubtitle: "MSME उद्योगों, व्यापारियों और निर्माण परियोजनाओं के साथ दीर्घकालिक साझेदारी।",
    serveShopsTitle: "हार्डवेयर रिटेल प्रतिष्ठान",
    serveShopsDesc: "रिटेल हार्डवेयर दुकानों के लिए मानक मीट्रिक और इंच फास्टनर्स की निरंतर उपलब्धता।",
    serveWholesalersTitle: "डीलर और डिस्ट्रीब्यूटर",
    serveWholesalersDesc: "विजयवाड़ा से पूरे आंध्र प्रदेश में असली TVS और मानक फास्टनर्स की आपूर्ति।",
    serveContractorsTitle: "ठेकेदार, फैब्रिकेटर और MSME",
    serveContractorsDesc: "सिविल, फैक्ट्री और स्ट्रक्चरल प्रोजेक्ट्स के लिए बोल्ट, स्टड और एंकर।",
    tvsTitle: "TVS अधिकृत स्टॉकिस्ट",
    tvsSubtitle: "आधिकारिक अधिकार प्रमाणपत्र।",
    tvsCloseLightbox: "बंद करें",
    refTitle: "इंजीनियरिंग मानक और स्पैनर संदर्भ (ISO 898-1)",
    refSubtitle: "मीट्रिक साइज, स्पैनर माप और टेन्साइल ग्रेड की तकनीकी जानकारी।",
    refClassCol: "प्रॉपर्टी क्लास",
    refTensileCol: "नॉमिनल टेन्साइल स्ट्रेंथ",
    refSizesCol: "मीट्रिक साइज",
    refUseCol: "सामान्य इंजीनियरिंग उपयोग",
    refRow1Use: "सामान्य हार्डवेयर और फैब्रिकेशन",
    refRow2Use: "स्ट्रक्चरल जोड़, मशीनरी और TVS हाई-टेन्साइल",
    refRow3Use: "हैवी क्लैम्पिंग और हाई-लोड संरचनाएं",
    faqTitle: "सामान्य प्रश्न (FAQ)",
    faqSubtitle: "हमारी संस्था और फास्टनर रेंज के बारे में प्रमुख जानकारी।",
    faqs: [
      {
        question: "क्या आप TVS बोल्ट और नट के अधिकृत स्टॉकिस्ट हैं?",
        answer: "हाँ, दुर्गामल्लेश्वरा एंटरप्राइजेज विजयवाड़ा, आंध्र प्रदेश में TVS बोल्ट और नट के अधिकृत स्टॉकिस्ट हैं।"
      },
      {
        question: "दुर्गामल्लेश्वरा एंटरप्राइजेज का इतिहास क्या है?",
        answer:
          "हमारी संस्था 1970 में 'श्री वेंकटकनक दुर्गा आयरन एंड हार्डवेयर' के रूप में स्थापित हुई और 2017 में 'दुर्गामल्लेश्वरा एंटरप्राइजेज' नाम से विस्तारित हुई।"
      },
      {
        question: "आप कौन-से मटेरियल और ग्रेड रखते हैं?",
        answer:
          "हम माइल्ड स्टील (MS) और ज़िंक-प्लेटेड फ़िनिश में M6 से M24 व इंच साइज तथा प्रॉपर्टी क्लास 4.6, 8.8 और 10.9 रखते हैं।"
      },
      {
        question: "आप किन व्यवसायों के साथ कार्य करते हैं?",
        answer:
          "हम हार्डवेयर दुकानों, डीलरों, सिविल व स्ट्रक्चरल ठेकेदारों, फैब्रिकेटरों और MSME इकाइयों के साथ कार्य करते हैं।"
      },
      {
        question: "आपके विजयवाड़ा कार्यालय से कैसे संपर्क करें?",
        answer:
          "सुबह 9:30 से रात 8:00 बजे के बीच 9291566978 या 9928861999 पर कॉल करें, व्हाट्सएप करें या ईमेल भेजें।"
      }
    ],
    ctaBandTitle: "दुर्गामल्लेश्वरा एंटरप्राइजेज से जुड़ें",
    ctaBandSubtitle: "उत्पाद विवरण और व्यावसायिक जानकारी के लिए हमारे विजयवाड़ा कार्यालय से संपर्क करें।",
    aboutTitle: "दुर्गामल्लेश्वरा एंटरप्राइजेज के बारे में",
    aboutSubtitle: "लोहा, हार्डवेयर और इंडस्ट्रियल फास्टनर्स में पांच दशकों की विश्वसनीयता।",
    aboutP1:
      "1970 में \"श्री वेंकटकनक दुर्गा आयरन एंड हार्डवेयर\" के रूप में स्थापित हमारा पारिवारिक व्यवसाय 55 से अधिक वर्षों से विजयवाड़ा के हार्डवेयर व्यापार में भरोसे का प्रतीक रहा है।",
    aboutP2:
      "2017 में हमने बोल्ट, नट, वॉशर और इंडस्ट्रियल फास्टनर्स पर विशेष ध्यान केंद्रित करते हुए \"दुर्गामल्लेश्वरा एंटरप्राइजेज\" नाम अपनाया।",
    aboutP3:
      "आज विजयवाड़ा में TVS बोल्ट और नट के अधिकृत स्टॉकिस्ट के रूप में हम आंध्र प्रदेश के व्यापारियों, ठेकेदारों और MSME उद्योगों के विश्वसनीय सहयोगी हैं।",
    aboutTimeline1Title: "1970 — स्थापना",
    aboutTimeline1Desc: "विजयवाड़ा में श्री वेंकटकनक दुर्गा आयरन एंड हार्डवेयर की शुरुआत।",
    aboutTimeline2Title: "2017 — दुर्गामल्लेश्वरा एंटरप्राइजेज",
    aboutTimeline2Desc: "बोल्ट, नट और फास्टनर्स के लिए समर्पित पहचान और विस्तार।",
    aboutTimeline3Title: "आज — अधिकृत TVS स्टॉकिस्ट",
    aboutTimeline3Desc: "आंध्र प्रदेश भर में दुकानों, डीलरों और उद्योगों के विश्वसनीय साझेदार।",
    aboutValuesTitle: "हमारे सिद्धांत",
    aboutValue1: "असली TVS और प्रमाणित गुणवत्ता वाले फास्टनर्स",
    aboutValue2: "व्यापारियों और MSME साझेदारों के साथ सीधा विश्वासपूर्ण संबंध",
    aboutValue3: "मीट्रिक और इंच मानकों में सटीक गुणवत्ता",
    readOurStory: "हमारी पूरी कहानी पढ़ें",
    productsTitle: "फास्टनर उत्पाद पोर्टफोलियो",
    productsSubtitle: "श्रेणी या फ़िनिश के अनुसार बोल्ट, नट, वॉशर, स्टड, स्क्रू और एंकर की रेंज देखें।",
    filtersHeading: "पोर्टफोलियो फ़िल्टर",
    openFilters: "फ़िल्टर",
    closeFilters: "परिणाम देखें",
    clearFilters: "रीसेट",
    resultsCount: "उत्पाद श्रेणियाँ",
    searchPlaceholder: "बोल्ट, नट, M12, 8.8 खोजें...",
    filterAllMaterials: "सभी फ़िनिश",
    filterMildSteel: "माइल्ड स्टील (MS)",
    filterZincPlated: "ज़िंक-प्लेटेड",
    filterAllCategories: "सभी श्रेणियाँ",
    noProductsFound: "कोई मिलता-जुलता उत्पाद नहीं मिला। कृपया फ़िल्टर रीसेट करें।",
    viewDetails: "तकनीकी विवरण देखें",
    backToProducts: "उत्पाद पोर्टफोलियो पर वापस जाएं",
    materialLabel: "उपलब्ध फ़िनिश",
    sizesLabel: "उपलब्ध साइज रेंज",
    gradesLabel: "ग्रेड / मानक",
    packagingLabel: "मानक पैकिंग",
    relatedProductsTitle: "हमारे अन्य उत्पाद",
    enquiryPageTitle: "संपर्क करें — दुर्गामल्लेश्वरा एंटरप्राइजेज",
    enquiryPageSubtitle:
      "सुबह 9:30 से रात 8:00 बजे के बीच फ़ोन, व्हाट्सएप या ईमेल द्वारा हमारे विजयवाड़ा कार्यालय से जुड़ें।",
    formHeading: "हमें संदेश भेजें",
    formSubtext: "नीचे अपना संदेश लिखें या सीधे फ़ोन / व्हाट्सएप पर संपर्क करें।",
    formName: "आपका नाम / संस्था का नाम *",
    formPhone: "फ़ोन नंबर *",
    formEmail: "ईमेल पता (वैकल्पिक)",
    formMessage: "आपका संदेश / विवरण",
    formSubmitEmail: "संदेश भेजें",
    formSubmitting: "भेजा जा रहा है...",
    formSubmitWhatsapp: "व्हाट्सएप पर बात करें",
    formSuccess: "संपर्क करने के लिए धन्यवाद। हमारा विजयवाड़ा कार्यालय शीघ्र ही आपसे संपर्क करेगा।",
    formErrorRequired: "कृपया अपना नाम और सही फ़ोन नंबर दर्ज करें।",
    contactDetailsHeading: "विजयवाड़ा कार्यालय और संपर्क सूत्र",
    hoursLabel: "कार्य समय",
    addressLabel: "स्थान",
    gstLabel: "GSTIN",
    footerAbout:
      "विजयवाड़ा का प्रतिष्ठित फास्टनर और हार्डवेयर संस्थान। TVS बोल्ट और नट के अधिकृत स्टॉकिस्ट। 1970 से भरोसेमंद।",
    footerQuickLinks: "नेविगेशन",
    footerContactHeading: "सीधा संपर्क",
    footerCopyright: "© 2026 दुर्गामल्लेश्वरा एंटरप्राइजेज, विजयवाड़ा। सर्वाधिकार सुरक्षित।",
    scrollToTop: "ऊपर जाएं",
    notFoundTitle: "पृष्ठ नहीं मिला",
    notFoundDesc: "आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है। होम पेज पर वापस जाएं।",
    notFoundBackHome: "होम पर जाएं"
  }
};
