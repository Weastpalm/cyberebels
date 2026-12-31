// ============================================================
//  STUDY — free exam study guides shown on /study, in this order.
//
//  Fields:
//    name     app name
//    exam     short exam label shown above the name
//    blurb    one or two plain sentences
//    site     the web version
//    image    preview picture, a file in /public/study
//    apk      the Android file, in /public/study
//    version  the version inside the APK
//    size     download size, as shown on the button
//
//  New app version? Replace the file in public/study, then update
//  apk, version and size here.
// ============================================================

// AID_BAG is the offline medical library in its own section below the guides.
// Its APK is 1.9 GB, too big for this site, so the button goes to GitHub.
export const AID_BAG = {
  image: "/study/aid-bag.webp",
  apk: "https://github.com/planter50/aid-bag/releases/download/android-test/aid-bag-test.apk",
  code: "https://github.com/planter50/aid-bag",
  version: "1.0.9-test",
  size: "1.9 GB",
};

export const STUDY_APPS = [
  {
    name: "Keyway",
    exam: "CompTIA Security+ (SY0-801 and SY0-701)",
    blurb: "54 lessons, an 870-word glossary, endless practice questions, a hands-on lab, investigations and a full-length practice exam.",
    site: "https://planter50.github.io/keyway-secplus/",
    image: "/study/keyway-secplus.webp",
    apk: "/study/keyway-secplus-test.apk",
    version: "1.0.1-test",
    size: "5.4 MB",
  },
  {
    name: "Comb",
    exam: "CompTIA CySA+ (CS0-004)",
    blurb: "54 lessons, endless practice questions, log hunts, a SIEM to search, investigations and a full-length practice exam.",
    site: "https://planter50.github.io/comb-cysa/",
    image: "/study/comb-cysa.webp",
    apk: "/study/comb-cysa-test.apk",
    version: "1.0.2-test",
    size: "5.4 MB",
  },
  {
    name: "Due Care",
    exam: "ISC2 CISSP (2024 and 2027 outlines)",
    blurb: "60 lessons, a 1,480-word glossary, endless practice questions, a hands-on lab, cases and an adaptive practice exam.",
    site: "https://planter50.github.io/due-care-cissp/",
    image: "/study/due-care-cissp.webp",
    apk: "/study/due-care-cissp-test.apk",
    version: "1.0.1-test",
    size: "5.5 MB",
  },
  {
    name: "Mile Marker",
    exam: "New York State Trooper entrance exam",
    blurb: "52 lessons, an 890-term glossary, endless practice questions, map, face and photo memory drills, incidents and a full-length practice exam.",
    site: "https://planter50.github.io/mile-marker-trooper/",
    image: "/study/mile-marker-trooper.webp",
    apk: "/study/mile-marker-trooper-test.apk",
    version: "1.0.2-test",
    size: "5.4 MB",
  },
  {
    name: "Upwind",
    exam: "Hazmat Awareness, Operations and Technician (Army CBOLC)",
    blurb: "Four hazmat exams, one portal for each. 54 lessons, endless practice questions, placards, tanks, meters, incidents and a practice exam for every level.",
    site: "https://planter50.github.io/upwind-hazmat/",
    image: "/study/upwind-hazmat.webp",
    apk: "/study/upwind-hazmat-test.apk",
    version: "1.0.2-test",
    size: "5.3 MB",
  },
  {
    name: "Lead Two",
    exam: "NREMT Paramedic exam",
    blurb: "66 lessons, ECG strips and 12-leads, a 1,100-term glossary, cardiac arrest and pacing simulators, simulated calls and an adaptive practice exam.",
    site: "https://planter50.github.io/lead-two-paramedic/",
    image: "/study/lead-two-paramedic.webp",
    apk: "/study/lead-two-paramedic-test.apk",
    version: "1.0.2-test",
    size: "5.3 MB",
  },
  {
    name: "Scene Safe",
    exam: "EMT course and NREMT exam",
    blurb: "48 lessons, an 800-term medical glossary, dynamic quizzes, simulated calls, a hands-on lab and an adaptive practice exam.",
    site: "https://planter50.github.io/scene-safe/",
    image: "/study/scene-safe.webp",
    apk: "/study/scene-safe-test.apk",
    version: "1.1.9-test",
    size: "5.3 MB",
  },
  {
    name: "Pinned",
    exam: "ATI-style RN course exams, nine nursing classes",
    blurb: "A separate portal for each class, from fundamentals to leadership. 99 lessons, case studies and new question types, a nursing skills lab and a practice exam per class.",
    site: "https://planter50.github.io/pinned-nursing/",
    image: "/study/pinned-nursing.webp",
    apk: "/study/pinned-nursing-test.apk",
    version: "1.0.1-test",
    size: "5.6 MB",
  },
  {
    name: "Well Visit",
    exam: "Family Nurse Practitioner (FNP-BC)",
    blurb: "54 lessons, endless practice questions, heart and lung sounds, clinic visits and a full-length practice exam.",
    site: "https://planter50.github.io/well-visit-fnp/",
    image: "/study/well-visit-fnp.webp",
    apk: "/study/well-visit-fnp-test.apk",
    version: "1.0.1-test",
    size: "5.3 MB",
  },
  {
    name: "Primer",
    exam: "Molecular Biology, MB(ASCP)",
    blurb: "48 lessons, endless practice questions, lab simulators, cases and an adaptive practice exam.",
    site: "https://planter50.github.io/primer-mb/",
    image: "/study/primer-mb.webp",
    apk: "/study/primer-mb-test.apk",
    version: "1.0.2-test",
    size: "5.2 MB",
  },
  {
    name: "First Draw",
    exam: "Medical Laboratory Technician, MLT(ASCP)",
    blurb: "54 lessons, a 1,000-word glossary, endless practice questions, a hands-on bench, cases and a full-length practice exam.",
    site: "https://planter50.github.io/first-draw-mlt/",
    image: "/study/first-draw-mlt.webp",
    apk: "/study/first-draw-mlt-test.apk",
    version: "1.0.2-test",
    size: "5.4 MB",
  },
];
