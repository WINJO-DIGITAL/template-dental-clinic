/*!
 * site-config.js — THE ONLY FILE YOU NEED TO EDIT FOR A NEW CLINIC.
 * Every name, colour, phone number, treatment, fee, review and section
 * on the page is read from this object by app.js.
 */
window.SITE_CONFIG = {
  /* ---------- Template / preview flags ---------- */
  template: {
    isPreview: true,                 // shows the "WINJO Digital Template Preview" banner
    previewLabel: "WINJO Digital Template Preview — all names, fees, reviews and photos below are example data.",
    showPreviewBanner: true
  },

  /* ---------- Brand ---------- */
  brand: {
    name: "Clifton Park Dental & Aesthetics",
    shortName: "Clifton Park",
    tagline: "Dental & Aesthetics",
    legalName: "Clifton Park Dental & Aesthetics (Example)",
    logoMark: "CP",                  // initials shown in the round logo mark (or set logoUrl to an image path)
    logoUrl: "",                     // e.g. "assets/logo.svg" — leave empty to use the initials mark
    town: "Lytham St Annes",
    region: "Lancashire",
    siteUrl: "https://template-dental-clinic-three.vercel.app"
  },

  /* ---------- Theme (applied as CSS variables) ---------- */
  theme: {
    primary: "#163332",      // deep eucalyptus slate
    primaryDark: "#0E2322",
    background: "#FAF9F6",   // warm ivory
    surface: "#FFFFFF",
    accent: "#C29D67",       // muted champagne gold
    accentSoft: "#EFE3D0",
    text: "#1E2B2A",
    muted: "#5C6B69",
    fontHeading: "'Instrument Serif', 'Lora', Georgia, serif",
    fontBody: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    radius: "18px"
  },

  /* ---------- Contact ---------- */
  contact: {
    phoneDisplay: "01253 496008",
    phoneTel: "01253496008",
    whatsappDisplay: "07700 900108",
    whatsappIntl: "447700900108",
    email: "hello@example-clinic.co.uk",
    addressLines: ["1 Example Mews, Clifton Drive North", "Lytham St Annes, Lancashire", "FY8 0XX"],
    parking: "Free patient parking beside the practice (example).",
    access: "Step-free entrance and ground-floor surgeries (example).",
    hours: [
      { day: "Monday – Thursday", time: "8:30am – 6:00pm" },
      { day: "Friday", time: "8:30am – 5:00pm" },
      { day: "Saturday", time: "9:00am – 1:00pm" },
      { day: "Sunday", time: "Closed — emergency line only" }
    ],
    emergencyNote: "Same-day emergency appointments are held back every weekday for patients in pain."
  },

  /* ---------- Section switches: turn whole sections on/off ---------- */
  features: {
    hero: true,
    trustBar: true,
    nervousPatients: true,
    treatments: true,
    howItWorks: true,
    bookingWizard: true,
    clinicians: true,
    fees: true,
    reviews: true,
    areas: true,
    faq: true,
    contact: true,
    gallery: true,
    stickyMobileBar: true,
    whatsapp: true
  },

  /* ---------- Photography (local files in assets/images/) ---------- */
  images: {
    hero: { src: "assets/images/hero-consultation.jpg", alt: "A dentist chatting with a relaxed, smiling patient in a bright modern dental surgery" },
    gallery: [
      { src: "assets/images/clinic-interior.jpg", alt: "Bright, modern dental surgery with a comfortable treatment chair", caption: "Modern, spotless surgeries" },
      { src: "assets/images/waiting-room.jpg", alt: "Calm clinic waiting room with designer chairs and natural light", caption: "A relaxing welcome" },
      { src: "assets/images/confident-smile.jpg", alt: "A smiling woman with a bright, confident smile", caption: "Smiles you'll love to show off" }
    ]
  },
  gallery: {
    eyebrow: "Inside the clinic",
    title: "A calm, welcoming space",
    intro: "Designed to help you feel at ease from the moment you walk in.",
    note: "Example stock photography (Unsplash licence) for this template. Replace with the clinic's own photos."
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Private dentistry & facial aesthetics in Lytham St Annes",
    title: "Gentle dentistry,",
    titleAccent: "beautifully done.",
    subtitle: "A calm, unhurried private clinic for nervous patients and anyone considering a new smile. Clear explanations, honest fees and a team who listen before they treat.",
    primaryCta: "Book a Consultation",
    secondaryCta: "Emergency Dental Appointment",
    reassurances: [
      "Nervous patients welcome",
      "No-pressure consultations",
      "Fees explained up front"
    ],
    stats: [
      { value: "4.9★", label: "Average patient rating (example)" },
      { value: "20+", label: "Years of combined experience (example)" },
      { value: "Same day", label: "Emergency appointments" }
    ]
  },

  /* ---------- CQC / GDC trust bar ---------- */
  trustBar: [
    { icon: "shield", title: "CQC registered", text: "Care Quality Commission (example)" },
    { icon: "badge", title: "GDC registered clinicians", text: "General Dental Council (example)" },
    { icon: "heart", title: "Nervous patient friendly", text: "Calm rooms & gentle pace" },
    { icon: "card", title: "0% finance available", text: "Subject to status (example)" },
    { icon: "clock", title: "Same-day emergencies", text: "Weekday slots held back" }
  ],

  /* ---------- Nervous patients ---------- */
  nervousPatients: {
    eyebrow: "For nervous patients",
    title: "If the dentist makes you anxious, you're in the right place.",
    text: "Many of our patients hadn't seen a dentist for years before coming to us. There's no judgement here — just a gentle pace, clear explanations and a team who will stop whenever you need a break.",
    points: [
      { title: "Tell us in advance", text: "Tick 'I'm a nervous patient' in the booking form and we'll plan extra time." },
      { title: "A stop signal", text: "Raise your hand at any point and we pause. You're in control." },
      { title: "Talk first, treat later", text: "Your first visit can be a chat and a look around — no treatment if you'd rather not." },
      { title: "Comfort options", text: "Ask us about calming options, headphones and longer appointments." }
    ]
  },

  /* ---------- Treatment explorer ---------- */
  treatmentCategories: [
    { id: "cosmetic", label: "Cosmetic" },
    { id: "implants", label: "Implants & Restorative" },
    { id: "general", label: "General & Hygiene" },
    { id: "aesthetics", label: "Facial Aesthetics" }
  ],
  treatments: [
    { id: "whitening", category: "cosmetic", name: "Teeth Whitening", icon: "sparkle",
      summary: "Professional home or in-chair whitening, planned around your natural shade.",
      duration: "45–60 min first visit", comfort: "Usually gentle; some short-term sensitivity is normal.", priceFrom: "from £350" },
    { id: "bonding", category: "cosmetic", name: "Composite Bonding", icon: "sparkle",
      summary: "Tooth-coloured composite shaped by hand to repair chips, close gaps and refine edges.",
      duration: "1–2 hours", comfort: "Usually no drilling or injections needed.", priceFrom: "from £250 per tooth" },
    { id: "veneers", category: "cosmetic", name: "Porcelain Veneers", icon: "sparkle",
      summary: "Thin porcelain shells designed to improve colour, shape and alignment.",
      duration: "2–3 visits", comfort: "Local anaesthetic keeps preparation comfortable.", priceFrom: "from £750 per tooth" },
    { id: "aligners", category: "cosmetic", name: "Clear Aligners", icon: "sparkle",
      summary: "Discreet, removable aligners that gradually straighten teeth.",
      duration: "6–18 months", comfort: "Mild pressure for a day or two after each new aligner.", priceFrom: "from £2,500" },

    { id: "implants", category: "implants", name: "Dental Implants", icon: "tooth",
      summary: "Fixed replacement teeth that look, feel and function like natural teeth.",
      duration: "Several visits over 3–6 months", comfort: "Placed under local anaesthetic; sedation options discussed.", priceFrom: "from £2,400" },
    { id: "crowns", category: "implants", name: "Crowns & Bridges", icon: "tooth",
      summary: "Strong, natural-looking restorations for damaged or missing teeth.",
      duration: "2 visits", comfort: "Numbed throughout; temporary crown fitted between visits.", priceFrom: "from £650" },
    { id: "dentures", category: "implants", name: "Dentures", icon: "tooth",
      summary: "Comfortable full or partial dentures, including implant-retained options.",
      duration: "3–5 visits", comfort: "Non-invasive impressions or digital scans.", priceFrom: "from £850" },
    { id: "root-canal", category: "implants", name: "Root Canal Treatment", icon: "tooth",
      summary: "Saves an infected or badly damaged tooth and relieves pain.",
      duration: "1–2 visits, 60–90 min", comfort: "Fully numbed; most patients say it feels like a filling.", priceFrom: "from £450" },

    { id: "checkup", category: "general", name: "Check-up & Consultation", icon: "check",
      summary: "A thorough examination with time to talk through any concerns or goals.",
      duration: "30–45 min", comfort: "Relaxed and unhurried; X-rays only if needed.", priceFrom: "from £65" },
    { id: "hygiene", category: "general", name: "Hygiene & Air Polishing", icon: "check",
      summary: "Professional cleaning, stain removal and gum-health advice.",
      duration: "30–45 min", comfort: "Gentle ultrasonic and air-polishing techniques.", priceFrom: "from £85" },
    { id: "fillings", category: "general", name: "White Fillings", icon: "check",
      summary: "Tooth-coloured fillings that blend in naturally.",
      duration: "30–60 min", comfort: "Local anaesthetic available.", priceFrom: "from £140" },
    { id: "emergency", category: "general", name: "Emergency Appointment", icon: "alert",
      summary: "Fast relief for toothache, swelling, broken teeth or lost fillings.",
      duration: "20–30 min", comfort: "Pain relief is our first priority.", priceFrom: "from £95" },
    { id: "children", category: "general", name: "Family & Children's Dentistry", icon: "check",
      summary: "Friendly, positive visits that help children feel confident at the dentist.",
      duration: "20–30 min", comfort: "Show-tell-do approach, lots of praise.", priceFrom: "from £45" },

    { id: "anti-wrinkle", category: "aesthetics", name: "Anti-Wrinkle Injections", icon: "leaf",
      summary: "Subtle softening of frown lines, forehead lines and crow's feet by a qualified clinician.",
      duration: "30 min incl. consultation", comfort: "Quick, tiny injections; most people return to their day straight after.", priceFrom: "from £180" },
    { id: "fillers", category: "aesthetics", name: "Dermal Fillers", icon: "leaf",
      summary: "Lip, cheek and jawline treatments planned for natural-looking balance.",
      duration: "45–60 min", comfort: "Numbing cream used; mild swelling for a few days.", priceFrom: "from £250" },
    { id: "skin", category: "aesthetics", name: "Skin Boosters & Peels", icon: "leaf",
      summary: "Hydrating and refreshing skin treatments tailored to your skin.",
      duration: "30–45 min", comfort: "Minimal downtime for most treatments.", priceFrom: "from £150" }
  ],

  /* ---------- How it works ---------- */
  howItWorks: [
    { title: "Request a consultation", text: "Use the short form, call or WhatsApp. Tell us what you'd like help with." },
    { title: "We listen", text: "Your clinician talks through your concerns, checks your teeth and gums, and answers every question." },
    { title: "Clear written plan", text: "You receive options and exact fees in writing. No pressure to decide on the day." },
    { title: "Gentle treatment", text: "We go at your pace, check in often, and look after you afterwards." }
  ],

  /* ---------- Booking wizard ---------- */
  booking: {
    eyebrow: "Consultation request",
    title: "Book a consultation in under a minute",
    intro: "Tell us a little about what you need. We'll call or message you to confirm a time that suits you.",
    patientTypes: ["New patient", "Existing patient"],
    times: ["Morning", "Afternoon", "Early evening", "Any time"],
    nervousLabel: "I'm a nervous patient — please plan extra time and a gentle approach.",
    emergencyOption: "Emergency — I'm in pain",
    submitLabel: "Send Consultation Request",
    endpoint: "/api/enquiry",
    successTitle: "Thank you — we've received your request",
    successText: "A member of our team will be in touch shortly to confirm your appointment. If it's urgent, please call us.",
    demoSuccessTitle: "Thank you — your request is ready",
    demoSuccessText: "This is a template preview, so your request was not emailed to anyone. Once the clinic adds its email settings, requests arrive straight in the reception inbox.",
    errorText: "Sorry, we couldn't send your request just now. Please call us or send it via WhatsApp instead.",
    privacyNote: "We'll only use your details to contact you about your appointment."
  },

  /* ---------- Clinicians ---------- */
  clinicians: [
    { name: "Dr Example One", role: "Principal Dentist", initials: "E1", gdc: "GDC No. 000000 (placeholder)",
      focus: "Cosmetic dentistry, implants", bio: "Leads the practice with a gentle, patient-first approach and a special interest in smile design." },
    { name: "Dr Example Two", role: "Dentist & Facial Aesthetics", initials: "E2", gdc: "GDC No. 000000 (placeholder)",
      focus: "Restorative dentistry, facial aesthetics", bio: "Known for calm explanations and natural-looking aesthetic results." },
    { name: "Example Hygienist", role: "Dental Hygienist & Therapist", initials: "EH", gdc: "GDC No. 000000 (placeholder)",
      focus: "Prevention, gum health", bio: "Helps patients build easy routines and keeps nervous patients relaxed." },
    { name: "Example Coordinator", role: "Treatment Coordinator", initials: "EC", gdc: "",
      focus: "Treatment plans & finance", bio: "Your friendly first point of contact, from booking to aftercare." }
  ],

  /* ---------- Fees ---------- */
  fees: {
    note: "Example fees for this template only. Replace with the clinic's real, current price list.",
    groups: [
      { title: "Consultations & Prevention", items: [
        { name: "New patient consultation", price: "£65" },
        { name: "Routine check-up", price: "£55" },
        { name: "Hygiene appointment", price: "£85" },
        { name: "Emergency appointment", price: "£95" },
        { name: "Small X-ray", price: "£15" }
      ]},
      { title: "Cosmetic Dentistry", items: [
        { name: "Home whitening", price: "from £350" },
        { name: "Composite bonding (per tooth)", price: "from £250" },
        { name: "Porcelain veneer (per tooth)", price: "from £750" },
        { name: "Clear aligners", price: "from £2,500" }
      ]},
      { title: "Restorative & Implants", items: [
        { name: "White filling", price: "from £140" },
        { name: "Crown", price: "from £650" },
        { name: "Root canal treatment", price: "from £450" },
        { name: "Single dental implant", price: "from £2,400" }
      ]},
      { title: "Facial Aesthetics", items: [
        { name: "Anti-wrinkle treatment (1 area)", price: "from £180" },
        { name: "Dermal filler (1ml)", price: "from £250" },
        { name: "Skin booster", price: "from £150" }
      ]}
    ]
  },

  /* ---------- Reviews (example) ---------- */
  reviews: {
    note: "Example reviews for template demonstration.",
    ratingValue: "4.9",
    ratingCount: "120+ example reviews",
    items: [
      { name: "Example Patient A", treatment: "Nervous patient", stars: 5,
        text: "I hadn't been to a dentist in ten years. They were so patient and never rushed me. I actually look forward to my check-ups now." },
      { name: "Example Patient B", treatment: "Composite bonding", stars: 5,
        text: "The team explained every option and the cost up front. My bonding looks completely natural." },
      { name: "Example Patient C", treatment: "Emergency appointment", stars: 5,
        text: "Called in the morning with terrible toothache and was seen the same day. Kind, calm and really gentle." }
    ]
  },

  /* ---------- Areas covered ---------- */
  areas: {
    intro: "Welcoming private patients from across the Fylde Coast and Lancashire, including:",
    towns: ["Lytham", "St Annes", "Ansdell", "Fairhaven", "Lytham St Annes", "Blackpool", "Staining", "Warton", "Freckleton", "Kirkham", "Wrea Green", "Wesham", "Preston", "Poulton-le-Fylde"]
  },

  /* ---------- FAQ ---------- */
  faqs: [
    { q: "I'm nervous about visiting the dentist. Can you help?",
      a: "Yes. Nervous patients are very welcome. Let us know when you book and we'll plan extra time, explain each step before we start, and agree a stop signal so you always feel in control." },
    { q: "How quickly can I get an emergency appointment?",
      a: "We hold back same-day appointments every weekday for patients in pain. Call us as early as possible and we'll do our best to see you that day." },
    { q: "How much does a consultation cost?",
      a: "Consultation fees are listed in our fee guide. You'll always receive a written treatment plan with exact costs before any treatment begins." },
    { q: "Do you offer finance?",
      a: "Many private clinics offer finance options for larger treatments such as implants or aligners. Ask our treatment coordinator what's available. Finance is subject to status." },
    { q: "Are facial aesthetic treatments safe?",
      a: "Aesthetic treatments at a dental clinic are carried out by qualified, registered clinicians after a face-to-face consultation, where suitability, risks and aftercare are discussed." },
    { q: "Which areas do you cover?",
      a: "We're based in Lytham St Annes and welcome patients from across the Fylde Coast and Lancashire, including Blackpool, Kirkham, Preston and surrounding towns." }
  ],

  /* ---------- Footer ---------- */
  footer: {
    disclaimer: "Template preview by WINJO Digital. Clifton Park Dental & Aesthetics is a fictional example clinic; all details are placeholders.",
    credit: "Website template by WINJO Digital"
  }
};
