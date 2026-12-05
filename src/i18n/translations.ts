export type Language = 'en' | 'ne'

export interface TranslationDictionary {
  nav: {
    home: string
    herbs: string
    products: string
    services: string
    about: string
    calculator: string
    reviews: string
    contact: string
    bookVisit: string
    callUs: string
    hotline: string
  }
  brand: {
    name: string
    tagline: string
    established: string
  }
  hero: {
    badge: string
    titlePart1: string
    titleHighlight: string
    titlePart2: string
    description: string
    exploreHerbs: string
    bookVisit: string
    locationLabel: string
    allLocations: string
    budgetLabel: string
    anyBudget: string
    searchBtn: string
    statYears: string
    statSold: string
    statSchemes: string
    statApproved: string
    featuredHerb: string
    featuredTitle: string
    featuredDesc: string
    featuredMeta: string
    perGram: string
  }
  common: {
    viewDetails: string
    viewAllHerbs: string
    bookNow: string
    downloadBrochure: string
    close: string
    submit: string
    cancel: string
    reset: string
    loading: string
    success: string
    error: string
    fullName: string
    emailAddress: string
    phoneNumber: string
    preferredDate: string
    selectHerb: string
    message: string
    readMore: string
    readLess: string
    statusAvailable: string
    statusReserved: string
    statusSold: string
    features: string
    legalClearance: string
    siteVisitTitle: string
    siteVisitSubtitle: string
    siteVisitSuccess: string
    submitVisit: string
    allCategories: string
  }
  services: {
    title: string
    subtitle: string
    badge: string
    herbSourcing: string
    herbProcessing: string
    herbExtraction: string
    productDevelopment: string
    qualityTesting: string
  }
  calculator: {
    title: string
    subtitle: string
    badge: string
    weightConverter: string
    weightDesc: string
    metricSystem: string
    traditionalSystem: string
    amount: string
    unit: string
    gram: string
    kilogram: string
    tola: string
    dharni: string
    viss: string
    quickReference: string
    resetDefaults: string
    priceCalculator: string
    priceDesc: string
    quantity: string
    pricePerKg: string
    packagingFee: string
    totalPrice: string
    perGramPrice: string
    emiCalculator: string
    emiDesc: string
    orderValue: string
    downPayment: string
    interestRate: string
    tenureYears: string
    years: string
    monthlyEmi: string
    totalInterest: string
    totalPayment: string
    principal: string
    yieldCalculator: string
    yieldDesc: string
    freshWeight: string
    moistureContent: string
    retention: string
    dryWeight: string
    yieldPercent: string
  }
  about: {
    title: string
    subtitle: string
    badge: string
    storyTitle: string
    storyP1: string
    storyP2: string
    valuesTitle: string
    milestonesTitle: string
    licensesTitle: string
  }
  contact: {
    title: string
    subtitle: string
    badge: string
    headOffice: string
    officeAddress: string
    hotline: string
    email: string
    officeHours: string
    officeHoursVal: string
    sendInquiry: string
    inquirySuccess: string
  }
  footer: {
    description: string
    quickLinks: string
    servicesLinks: string
    legalNotice: string
    rightsReserved: string
    companyRegistration: string
    reanMember: string
  }
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      herbs: 'Herbs',
      products: 'Products',
      services: 'Services',
      about: 'About',
      calculator: 'Tools',
      reviews: 'Reviews',
      contact: 'Contact',
      bookVisit: 'Book Consultation',
      callUs: 'Call Us',
      hotline: 'Hotline',
    },
    brand: {
      name: 'Trikhande Swaraya',
      tagline: 'Premium Herbs & Herbal Products from Nepal',
      established: 'Kathmandu, Nepal',
    },
    hero: {
      badge: 'Authentic Nepalese Herbs',
      titlePart1: 'Premium Quality Herbs with',
      titleHighlight: 'Clear Sourcing & Purity',
      titlePart2: 'in Every Product',
      description:
        'Freeze-dried and sun-dried premium herbs sourced directly from sustainable Nepalese farms and alpine meadows. Jatamansi, Yarsagumba, Panchaule, Kutki, Tulsi and other native herbs with verified organic origins and traditional potency.',
      exploreHerbs: 'Browse Herb Collection',
      bookVisit: 'Schedule Consultation',
      locationLabel: 'Location',
      allLocations: 'All Locations (Hills, Terai, Alpine)',
      budgetLabel: 'Price Range',
      anyBudget: 'Any Budget (NPR)',
      searchBtn: 'Search Herb Collection',
      statYears: 'Years in Herb Service',
      statSold: 'Herb Packages Sold',
      statSchemes: 'Herb Varieties',
      statApproved: 'Quality Approved',
      featuredHerb: 'Featured Herb',
      featuredTitle: 'Jatamansi Premium Roots',
      featuredDesc:
        'Hand-harvested Jatamansi roots from Nepal’s high-altitude hills with verified organic origins and 100% purity.',
      featuredMeta: 'Himalayan 3K–4K meters • Organic • In Stock',
      perGram: '/ gram',
    },
    common: {
      viewDetails: 'View Details',
      viewAllHerbs: 'View All Herb Collection',
      bookNow: 'Book Consultation',
      downloadBrochure: 'Download Herb Guide',
      close: 'Close',
      submit: 'Submit Inquiry',
      cancel: 'Cancel',
      reset: 'Reset',
      loading: 'Processing...',
      success: 'Submitted successfully! Our herb specialist will contact you shortly.',
      error: 'Something went wrong. Please call our hotline directly.',
      fullName: 'Full Name',
      emailAddress: 'Email Address',
      phoneNumber: 'Phone / WhatsApp Number',
      preferredDate: 'Preferred Consultation Date',
      selectHerb: 'Select Herb',
      message: 'Your Requirements / Questions',
      readMore: 'Read More',
      readLess: 'Show Less',
      statusAvailable: 'Available',
      statusReserved: 'Reserved',
      statusSold: 'Sold Out',
      features: 'Features & Benefits',
      legalClearance: 'Sourcing & Quality Verification',
      siteVisitTitle: 'Schedule a Free Herb Consultation',
      siteVisitSubtitle:
        'Our herb coordinator provides a free sourcing walkthrough and helps you choose the right herbs.',
      siteVisitSuccess:
        'Your consultation request has been scheduled! We will call you within 2 hours to confirm your herb selection.',
      submitVisit: 'Confirm Herb Consultation Request',
      allCategories: 'All Categories',
    },
    services: {
      title: 'Herb Sourcing & Development Services',
      subtitle:
        'Comprehensive herb sourcing, processing, extraction, and product development across Nepal’s native herb portfolio.',
      badge: 'Certified Herb Expertise',
      herbSourcing: 'Sustainable Herb Sourcing',
      herbProcessing: 'Traditional Processing & Cleaning',
      herbExtraction: 'Extraction & Formulation',
      productDevelopment: 'Herbal Product Development',
      qualityTesting: 'Quality Testing & Certification',
    },
    calculator: {
      title: 'Herb Quantity & Value Tools',
      subtitle:
        'Convert herb weights, estimate product value and monthly installments, and calculate drying yields with confidence.',
      badge: 'Nepal Herbal Tools',
      weightConverter: 'Herb Weight Converter',
      weightDesc:
        'Convert between grams, kilograms, tola, dharni, and viss for herb quantities.',
      metricSystem: 'Metric System (Gram • Kilogram)',
      traditionalSystem: 'Traditional Nepali Units (Tola • Dharni • Viss)',
      amount: 'Amount',
      unit: 'Unit',
      gram: 'Gram (g)',
      kilogram: 'Kilogram (kg)',
      tola: 'Tola (तोला)',
      dharni: 'Dharni (धार्नी)',
      viss: 'Viss (विस्स)',
      quickReference: 'Quick Reference',
      resetDefaults: 'Reset Defaults',
      priceCalculator: 'Herb Value Calculator',
      priceDesc:
        'Estimate the total value of a herb order from quantity and per-kilo rate.',
      quantity: 'Quantity',
      pricePerKg: 'Price per Kg (NPR)',
      packagingFee: 'Packaging Fee (NPR)',
      totalPrice: 'Estimated Total Value',
      perGramPrice: 'Price per Gram',
      emiCalculator: 'Bulk Purchase EMI Calculator',
      emiDesc:
        'Estimate the monthly installment for a bulk herb purchase with current bank interest rates.',
      orderValue: 'Order Value (NPR)',
      downPayment: 'Down Payment (NPR)',
      interestRate: 'Annual Interest Rate (%)',
      tenureYears: 'Loan Tenure (Years)',
      years: 'Years',
      monthlyEmi: 'Estimated Monthly EMI',
      totalInterest: 'Total Interest Payable',
      totalPayment: 'Total Repayment Amount',
      principal: 'Loan Principal',
      yieldCalculator: 'Drying Yield Calculator',
      yieldDesc:
        'Estimate the remaining dry weight of fresh herbs after drying.',
      freshWeight: 'Fresh Weight (kg)',
      moistureContent: 'Moisture Content (%)',
      retention: 'Dry Matter Retention (%)',
      dryWeight: 'Estimated Dry Weight',
      yieldPercent: 'Dry Yield Percentage',
    },
    about: {
      title: 'About Trikhande Swaraya',
      subtitle:
        'Trikhande Swaraya provides authentic, quality-verified Nepalese herbs and herbal products directly from sustainable sources.',
      badge: 'Company Profile & Service Commitment',
      storyTitle: 'Reliable and Transparent Herb Sourcing',
      storyP1:
        'Trikhande Swaraya operates with a focused mission: to eliminate ambiguity and ensure purity in buying Nepalese herbs. Every herb we source goes through rigorous quality verification, origin tracing, and sustainable sourcing checks before it is offered to clients.',
      storyP2:
        'From Himalayan high-altitude herbs to Terai forest herbs, we prioritize transparent sourcing, 100% clear origin records, and sustainability assurances.',
      valuesTitle: 'Our Operating Principles',
      milestonesTitle: 'Regional Herb Development',
      licensesTitle: 'Professional Accreditations',
    },
    contact: {
      title: 'Get in Touch with Our Herb Consultants',
      subtitle:
        'Have questions about a specific herb collection, need quality advice, or want to schedule a herb consultation? Reach out today.',
      badge: 'Visit Our Head Office',
      headOffice: 'Head Office',
      officeAddress: 'Kathmandu, Nepal',
      hotline: 'Hotline',
      email: 'Official Inquiries',
      officeHours: 'Business Hours',
      officeHoursVal: 'Sunday – Friday: 9:30 AM – 6:00 PM (Saturday by appointment)',
      sendInquiry: 'Send Us a Direct Message',
      inquirySuccess:
        'Thank you! Your message has been received. We will contact you shortly.',
    },
    footer: {
      description:
        'Trikhande Swaraya provides reliable sourcing and quality-verified premium herbs and herbal products from Nepal’s hills, forests, and alpine regions, with headquarters in Kathmandu.',
      quickLinks: 'Quick Navigation',
      servicesLinks: 'Services & Tools',
      legalNotice:
        'Disclaimer: All herb sourcing details and product information are verified in accordance with sustainable collection practices and quality assurance records.',
      rightsReserved: 'All rights reserved.',
      companyRegistration: 'Govt. Registered Enterprise | Kathmandu',
      reanMember: 'Verified Herb Development & Product Advisory',
    },
  },
  ne: {
    nav: {
      home: 'गृहपृष्ठ',
      herbs: 'जडीबुटी',
      products: 'उत्पादन',
      services: 'सेवा',
      about: 'हाम्रोबारे',
      calculator: 'उपकरण',
      reviews: 'प्रतिक्रिया',
      contact: 'सम्पर्क',
      bookVisit: 'परामर्श बुक गर्नुहोस्',
      callUs: 'फोन गर्नुहोस्',
      hotline: 'हटलाइन',
    },
    brand: {
      name: 'त्रिखण्डे स्वराया',
      tagline: 'नेपालका उत्कृष्ट जडीबुटी तथा हर्बल उत्पादन',
      established: 'काठमाडौं, नेपाल',
    },
    hero: {
      badge: 'प्रामाणिक नेपाली जडीबुटी',
      titlePart1: 'उत्कृष्ट गुणस्तरका जडीबुटी',
      titleHighlight: 'स्पष्ट स्रोत र शुद्धता',
      titlePart2: 'सहित हरेक उत्पादनमा',
      description:
        'नेपालका दिगो खेती र हिमाली चरणहरूबाट सिधै संकलित, प्रशोधित उत्कृष्ट जडीबुटी। जटामसी, यर्सागुम्बा, पञ्चौले, कुट्की, तुलसी लगायतका स्थानीय जडीबुटी प्रमाणित जैविक स्रोत र परम्परागत गुणसहित।',
      exploreHerbs: 'जडीबुटी संग्रह हेर्नुहोस्',
      bookVisit: 'परामर्श बुक गर्नुहोस्',
      locationLabel: 'स्थान',
      allLocations: 'सबै स्थान (पहाड, तराई, हिमाल)',
      budgetLabel: 'मूल्य दायरा',
      anyBudget: 'जुनसुकै बजेट (ने.रु.)',
      searchBtn: 'जडीबुटी खोज्नुहोस्',
      statYears: 'जडीबुटी सेवाका वर्ष',
      statSold: 'बिक्री भएका प्याकेज',
      statSchemes: 'जडीबुटी प्रजाति',
      statApproved: 'गुणस्तर स्वीकृत',
      featuredHerb: 'विशेष जडीबुटी',
      featuredTitle: 'जटामसी प्रिमियम जरा',
      featuredDesc:
        'उच्च हिमाली क्षेत्रबाट संकलित, प्रमाणित जैविक स्रोत र १००% शुद्धतासहितको जटामसी जरा।',
      featuredMeta: 'हिमाल ३,०००–४,००० मिटर • जैविक • मौज्दातमा',
      perGram: '/ प्रति ग्राम',
    },
    common: {
      viewDetails: 'विवरण हेर्नुहोस्',
      viewAllHerbs: 'सबै जडीबुटी संग्रह हेर्नुहोस्',
      bookNow: 'परामर्श बुक गर्नुहोस्',
      downloadBrochure: 'जडीबुटी मार्गदर्शिका डाउनलोड',
      close: 'बन्द गर्नुहोस्',
      submit: 'अनुरोध पठाउनुहोस्',
      cancel: 'रद्द गर्नुहोस्',
      reset: 'रिसेट',
      loading: 'प्रशोधन हुँदैछ...',
      success: 'सफल भयो! हाम्रो जडीबुटी विशेषज्ञले छिट्टै सम्पर्क गर्नुहुनेछ।',
      error: 'केही गडबड भयो। कृपया हाम्रो हटलाइनमा सम्पर्क गर्नुहोस्।',
      fullName: 'पूरा नाम',
      emailAddress: 'इमेल ठेगाना',
      phoneNumber: 'फोन / ह्वाट्सएप नम्बर',
      preferredDate: 'परामर्शको इच्छुक मिति',
      selectHerb: 'जडीबुटी छान्नुहोस्',
      message: 'तपाईंको आवश्यकता वा प्रश्न',
      readMore: 'थप पढ्नुहोस्',
      readLess: 'कम देखाउनुहोस्',
      statusAvailable: 'उपलब्ध',
      statusReserved: 'आरक्षित',
      statusSold: 'सकिएको',
      features: 'विशेषता र फाइदा',
      legalClearance: 'स्रोत तथा गुणस्तर प्रमाण',
      siteVisitTitle: 'निःशुल्क जडीबुटी परामर्श बुक गर्नुहोस्',
      siteVisitSubtitle:
        'हाम्रो टोलीले तपाईंको आवश्यकताअनुसार जडीबुटी छनोटमा निःशुल्क सहयोग गर्नेछ।',
      siteVisitSuccess:
        'तपाईंको परामर्श अनुरोध दर्ता भयो! २ घण्टाभित्र जडीबुटी छनोट पुष्टि गर्न सम्पर्क गर्नेछौं।',
      submitVisit: 'परामर्श अनुरोध पुष्टि गर्नुहोस्',
      allCategories: 'सबै वर्गहरू',
    },
    services: {
      title: 'जडीबुटी स्रोत तथा विकास सेवा',
      subtitle:
        'नेपालका स्थानीय जडीबुटीको स्रोत, प्रशोधन, निष्कर्षण र उत्पादन विकाससम्मको सम्पूर्ण सेवा।',
      badge: 'प्रमाणित जडीबुटी विशेषज्ञता',
      herbSourcing: 'दिगो जडीबुटी स्रोत',
      herbProcessing: 'परम्परागत प्रशोधन र सफाई',
      herbExtraction: 'निष्कर्षण र मिश्रण',
      productDevelopment: 'हर्बल उत्पादन विकास',
      qualityTesting: 'गुणस्तर परीक्षण र प्रमाणीकरण',
    },
    calculator: {
      title: 'जडीबुटी परिमाण र मूल्य उपकरण',
      subtitle:
        'जडीबुटीको तौल रूपान्तरण, उत्पादन मूल्य, मासिक किस्ता र सुकाउँदा हुने तौल घटाउने हिसाब सजिलै गर्नुहोस्।',
      badge: 'नेपाली जडीबुटी उपकरण',
      weightConverter: 'जडीबुटी तौल रूपान्तरण',
      weightDesc: 'ग्राम, किलोग्राम, तोला, धार्नी र विस्सबीच रूपान्तरण गर्नुहोस्।',
      metricSystem: 'मेट्रिक प्रणाली (ग्राम • किलोग्राम)',
      traditionalSystem: 'परम्परागत नेपाली इकाइ (तोला • धार्नी • विस्स)',
      amount: 'परिमाण',
      unit: 'इकाइ',
      gram: 'ग्राम (g)',
      kilogram: 'किलोग्राम (kg)',
      tola: 'तोला',
      dharni: 'धार्नी',
      viss: 'विस्स',
      quickReference: 'द्रुत सन्दर्भ',
      resetDefaults: 'पूर्वनिर्धारित मानमा फर्काउनुहोस्',
      priceCalculator: 'जडीबुटी मूल्य क्याल्कुलेटर',
      priceDesc: 'परिमाण र प्रति किलो दरका आधारमा कुल मूल्य अनुमान गर्नुहोस्।',
      quantity: 'परिमाण',
      pricePerKg: 'प्रति किलो मूल्य (ने.रु.)',
      packagingFee: 'प्याकेजिङ शुल्क (ने.रु.)',
      totalPrice: 'अनुमानित कुल मूल्य',
      perGramPrice: 'प्रति ग्राम मूल्य',
      emiCalculator: 'थोक खरिद किस्ता (EMI)',
      emiDesc: 'थोक जडीबुटी खरिदका लागि मासिक किस्ता अनुमान गर्नुहोस्।',
      orderValue: 'कुल खरिद मूल्य (ने.रु.)',
      downPayment: 'अग्रिम भुक्तानी (ने.रु.)',
      interestRate: 'वार्षिक ब्याजदर (%)',
      tenureYears: 'अवधि (वर्ष)',
      years: 'वर्ष',
      monthlyEmi: 'अनुमानित मासिक किस्ता',
      totalInterest: 'कुल तिर्नुपर्ने ब्याज',
      totalPayment: 'कुल भुक्तानी रकम',
      principal: 'कर्जा रकम',
      yieldCalculator: 'सुकाउँदा तौल घट्ने हिसाब',
      yieldDesc: 'कच्चा जडीबुटी सुकाउँदा बाँकी रहने सुख्खा तौल अनुमान गर्नुहोस्।',
      freshWeight: 'कच्चा तौल (किलो)',
      moistureContent: 'नमी (ढ्याप) %',
      retention: 'सुख्खा पदार्थ संरक्षण (%)',
      dryWeight: 'अनुमानित सुख्खा तौल',
      yieldPercent: 'सुख्खा उत्पादन दर',
    },
    about: {
      title: 'त्रिखण्डे स्वरायाको बारेमा',
      subtitle:
        'त्रिखण्डे स्वरायाले नेपालका दिगो स्रोतबाट प्रामाणिक र गुणस्तर प्रमाणित जडीबुटी तथा हर्बल उत्पादन उपलब्ध गराउँछ।',
      badge: 'कम्पनी परिचय र सेवा प्रतिबद्धता',
      storyTitle: 'भरपर्दो र पारदर्शी जडीबुटी स्रोत',
      storyP1:
        'त्रिखण्डे स्वरायाको मुख्य उद्देश्य नेपाली जडीबुटी खरिद गर्दा हुने अनिश्चितता हटाउनु र शुद्धता सुनिश्चित गर्नु हो। हामीले संकलन गर्ने प्रत्येक जडीबुटी गुणस्तर परीक्षण, स्रोत पहिचान र दिगो संकलन जाँचपछि मात्र ग्राहकसमक्ष पुर्‍याइन्छ।',
      storyP2:
        'हिमाली उच्च क्षेत्रका जडीबुटीदेखि तराईका वन जडीबुटीसम्म, हामी पारदर्शी स्रोत, १००% स्पष्ट स्रोत अभिलेख र दिगोपनको आश्वासनमा प्रतिबद्ध छौं।',
      valuesTitle: 'हाम्रा मूल्यमान्यता',
      milestonesTitle: 'क्षेत्रीय जडीबुटी विकास',
      licensesTitle: 'व्यावसायिक प्रमाणीकरण',
    },
    contact: {
      title: 'हाम्रा जडीबुटी परामर्शदातासँग सम्पर्क गर्नुहोस्',
      subtitle:
        'कुनै विशेष जडीबुटी संग्रह, गुणस्तर परामर्श वा जडीबुटी सल्लाहका लागि आजै हामीसँग जोडिनुहोस्।',
      badge: 'हाम्रो प्रधान कार्यालय',
      headOffice: 'प्रधान कार्यालय',
      officeAddress: 'काठमाडौं, नेपाल',
      hotline: 'हटलाइन',
      email: 'आधिकारिक इमेल',
      officeHours: 'कार्यालय समय',
      officeHoursVal: 'आइतबार – शुक्रबार: बिहान ९:३० – साँझ ६:०० (शनिबार अग्रिम सम्पर्कमा)',
      sendInquiry: 'हामीलाई सिधै सन्देश पठाउनुहोस्',
      inquirySuccess: 'धन्यवाद! तपाईंको सन्देश प्राप्त भयो। हामी छिट्टै सम्पर्क गर्नेछौं।',
    },
    footer: {
      description:
        'त्रिखण्डे स्वरायाले नेपालका पहाड, वन र हिमाली क्षेत्रबाट भरपर्दो जडीबुटी तथा प्रमाणित हर्बल उत्पादन उपलब्ध गराउँछ, प्रधान कार्यालय काठमाडौं।',
      quickLinks: 'छिटो लिङ्क',
      servicesLinks: 'सेवा तथा उपकरण',
      legalNotice:
        'सूचना: सबै जडीबुटी स्रोत र उत्पादन विवरण दिगो संकलन अभ्यास र गुणस्तर आश्वासन अभिलेखअनुसार प्रमाणित छन्।',
      rightsReserved: 'सर्वाधिकार सुरक्षित।',
      companyRegistration: 'सरकारी दर्ता उद्यम | काठमाडौं',
      reanMember: 'प्रमाणित जडीबुटी विकास तथा उत्पादन परामर्श',
    },
  },
}
