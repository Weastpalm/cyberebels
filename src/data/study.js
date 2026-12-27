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
export const STUDY_APPS = [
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
];
