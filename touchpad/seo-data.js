// Page metadata that cannot be read out of the HTML itself.
//
// Titles, descriptions and canonical URLs are NOT listed here on purpose —
// build.js parses those straight from each page, so there is exactly one
// source of truth for them and the JSON-LD can never drift from the <head>.
module.exports = {
  siteUrl: "https://hardwaretesthub.net",
  siteName: "Hardware Test Hub",
  ogImage: "/og-image.png",

  // The named human accountable for the site. AdSense and Google's quality
  // raters both look for a real, identifiable person behind the content —
  // an Organization-only author is the weakest form of E-E-A-T.
  //
  // Set `name` to switch the whole site from anonymous to attributed in one
  // place: it adds a Person node to every page's JSON-LD, makes that Person
  // the `author` of all 33 guides, and renders the visible byline + bio box
  // at the end of each guide (partials/author-bio.html).
  //
  // Leave `name` as "" and the site falls back to exactly its old behaviour —
  // Organization as author, no byline anywhere. Nothing half-filled ever
  // ships, so this is safe to leave blank until the real details are known.
  author: {
    // The public byline name. `alternateName` carries the other form of the
    // name, so one identity covers both and neither reads as a pseudonym.
    name: "Jackson Tran",
    alternateName: "Tran Ha Lam",

    // Appears under the name in the byline box. Keep it to two sentences and
    // keep it true — specifics carry the signal, adjectives do not.
    //
    // Deliberately limited to what this repo actually proves: that the tools
    // and the guides are the work of one named developer. If there is a real
    // credential to add ("final-year IT student at X", "support technician"),
    // add it to the second sentence — it is the strongest single line on the
    // site for E-E-A-T, but only while it stays true.
    bio:
      "Jackson Tran is an IT student at Queensland University of Technology " +
      "and the developer behind Hardware Test Hub, including the " +
      "browser-based mouse, keyboard, trackpad and display testers the site " +
      "runs on. These guides come out of the same work \u2014 tracing why an " +
      "input device misbehaves, from switch bounce and polling gaps to driver " +
      "and accessibility settings.",

    // Short role line shown next to the name on the byline.
    jobTitle: "Developer, Hardware Test Hub",

    // Profiles that confirm the person exists (GitHub, LinkedIn, X). Adding
    // even one real profile here measurably strengthens the Person entity;
    // an empty array is valid and simply omits `sameAs` from the JSON-LD.
    sameAs: ["https://github.com/jacksontran2806-png"],

    // Shown on /about and in the Person node as the public contact route.
    // Already the address on the Contact page.
    email: "em.sun2019@gmail.com",

    // Current institution. Emitted as `affiliation` on the Person node, which
    // is a far stronger signal than the same fact sitting only in prose.
    affiliation: {
      name: "Queensland University of Technology",
      url: "https://www.qut.edu.au/",
    },

    // Per-language overrides for the two fields that are prose. Without these
    // the byline box on /es and /de renders translated labels wrapped around
    // an English paragraph, which reads worse than no byline at all and is
    // exactly the "machine-translated" signal the translations avoid
    // everywhere else. `name` and `email` are not translated, by design.
    // A language missing from here falls back to the English text above.
    i18n: {
      es: {
        jobTitle: "Desarrollador, Hardware Test Hub",
        bio:
          "Jackson Tran es estudiante de Inform\u00e1tica en la Queensland University " +
          "of Technology y el desarrollador de Hardware Test Hub. Escribi\u00f3 las " +
          "herramientas de prueba de rat\u00f3n, teclado, touchpad y pantalla que " +
          "funcionan en el sitio. Estas gu\u00edas salen del mismo trabajo: averiguar " +
          "por qu\u00e9 un dispositivo de entrada se comporta mal, desde el rebote de " +
          "los contactos y los huecos de sondeo hasta los controladores y las " +
          "opciones de accesibilidad.",
      },
      de: {
        jobTitle: "Entwickler, Hardware Test Hub",
        bio:
          "Jackson Tran ist IT-Student an der Queensland University of Technology " +
          "und der Entwickler von Hardware Test Hub. Er hat die " +
          "browserbasierten Maus-, Tastatur-, Touchpad- und Bildschirmtests " +
          "geschrieben, auf denen die Seite l\u00e4uft. Diese Anleitungen entstehen " +
          "aus derselben Arbeit: herausfinden, warum ein Eingabeger\u00e4t sich " +
          "falsch verh\u00e4lt \u2014 von Kontaktprellen und Abfragel\u00fccken bis zu " +
          "Treibern und Bedienungshilfen.",
      },
    },
  },


  // Every language the site is published in. English lives at the root; each
  // other language is a full copy of a page under its own subdirectory
  // (es/mouse-test.html -> /es/mouse-test), with the same file name as the
  // English original — that shared name is how build.js pairs translations
  // for hreflang. A page with no translation simply has no file there.
  // `home` and `sections` are the breadcrumb labels in the JSON-LD.
  languages: {
    en: { prefix: "", hreflang: "en", inLanguage: "en-US", label: "English", short: "EN", home: "Home" },
    es: { prefix: "es", hreflang: "es", inLanguage: "es", label: "Español", short: "ES", home: "Inicio", sitemapTitle: "En español" },
    de: { prefix: "de", hreflang: "de", inLanguage: "de", label: "Deutsch", short: "DE", home: "Startseite", sitemapTitle: "Auf Deutsch" },
  },
  sections: {
    "Mouse & Trackpad": { es: "Mouse y touchpad", de: "Maus & Touchpad" },
    Keyboard: { es: "Teclado", de: "Tastatur" },
    Gaming: { es: "Gaming", de: "Gaming" },
    Display: { es: "Pantalla", de: "Bildschirm" },
  },

  // The date the site's original pages went live. Anything added later needs
  // a `published` entry below; everything falls back to this.
  defaultDate: "2026-08-27",

  // datePublished — when the page first went live. Set once, then never
  // touched again. A page that claims to be published later than it was
  // loses the age signal it has already earned.
  published: {
    "contact.html": "2026-09-08",
    "cookies-policy.html": "2026-09-23",
    "sitemap.html": "2026-09-23",
    "blog/keyboard/spacebar-stuck-mushy.html": "2026-09-23",
    "blog/keyboard/spacebar-rattle-fix.html": "2026-09-23",
    "blog/keyboard/shift-key-not-working.html": "2026-09-23",
    "blog/keyboard/sticky-mechanical-switch-fix.html": "2026-09-23",
    "blog/keyboard/mechanical-switch-squeaking.html": "2026-09-23",
    "blog/keyboard/keyboard-rgb-not-working.html": "2026-09-23",
    "blog/keyboard/windows-key-disabled-fix.html": "2026-09-23",
    "blog/keyboard/keyboard-ghosting-rollover-guide.html": "2026-09-23",
    "blog/keyboard/laptop-keyboard-after-windows-update.html": "2026-09-23",
    "blog/keyboard/keyboard-disconnects-randomly.html": "2026-09-23",
    "blog/mouse/mouse-cursor-jumping.html": "2026-09-23",
    "blog/mouse/clean-mouse-sensor-lens.html": "2026-09-23",
    "blog/mouse/mouse-side-buttons-not-working.html": "2026-09-23",
    "blog/mouse/middle-click-not-working.html": "2026-09-23",
    "blog/mouse/wireless-mouse-stuttering.html": "2026-09-23",
    "blog/mouse/bluetooth-mouse-keeps-disconnecting.html": "2026-09-23",
    "blog/mouse/mouse-polling-rate-test.html": "2026-09-23",
    "blog/mouse/mouse-dpi-changed-reset.html": "2026-09-23",
    "blog/mouse/mouse-drag-drop-not-working.html": "2026-09-23",
    "blog/mouse/mouse-sensor-blinking-cursor-frozen.html": "2026-09-23",
    "terms-and-conditions.html": "2026-09-14",
    "disclaimer.html": "2026-09-14",
    "blog/mouse/mouse-scrolling-wrong-direction.html": "2026-12-02",
    "blog/mouse/mouse-light-on-cursor-not-moving.html": "2026-09-03",
    "blog/keyboard/keyboard-typing-multiple-letters.html": "2026-09-14",
    "blog/keyboard/wasd-arrow-keys-swapped.html": "2026-09-14",
    "blog/keyboard/keyboard-typing-numbers-instead-of-letters.html": "2026-09-14",
    // Spanish and German launch.
    "es/index.html": "2026-10-04",
    "es/mouse-test.html": "2026-10-04",
    "es/mouse-double-click-test.html": "2026-10-04",
    "es/mouse-scroll-test.html": "2026-10-04",
    "es/trackpad-test.html": "2026-10-04",
    "es/keyboard-test.html": "2026-10-04",
    "es/keyboard-ghosting-test.html": "2026-10-04",
    "es/cps-test.html": "2026-10-04",
    "es/reaction-time-test.html": "2026-10-04",
    "es/about.html": "2026-10-04",
    "es/contact.html": "2026-10-04",
    "de/index.html": "2026-10-04",
    "de/mouse-test.html": "2026-10-04",
    "de/mouse-double-click-test.html": "2026-10-04",
    "de/mouse-scroll-test.html": "2026-10-04",
    "de/trackpad-test.html": "2026-10-04",
    "de/keyboard-test.html": "2026-10-04",
    "de/keyboard-ghosting-test.html": "2026-10-04",
    "de/cps-test.html": "2026-10-04",
    "de/reaction-time-test.html": "2026-10-04",
    "de/about.html": "2026-10-04",
    "de/contact.html": "2026-10-04",
    "mouse-polling-rate-test.html": "2026-12-07",
    "gamepad-tester.html": "2026-12-07",
    "blog/gaming/controller-stick-drift-fix.html": "2026-12-07",
    "blog/buying/test-used-hardware-before-you-buy.html": "2026-12-07",
    "screen-test.html": "2026-10-04",
    "es/screen-test.html": "2026-10-04",
    "de/screen-test.html": "2026-10-04",
  },

  // dateModified — and the sitemap's lastmod. Bump the entry for a page when
  // you meaningfully rewrite it; dateModified is a ranking input for guides,
  // and lying about it is worse than leaving it stale. Pages with no entry
  // fall back to their published date.
  dates: {
    "contact.html": "2026-09-08",
    "privacy-policy.html": "2026-09-23",
    "terms-and-conditions.html": "2026-09-14",
    "disclaimer.html": "2026-09-14",
    // The 2026-09-04 entries below were the FAQ-accordion rewrite. They were
    // baked into the pages' JSON-LD but never recorded here, so a build was
    // silently rolling them back to defaultDate — pinned now.
    "blog/keyboard/keyboard-not-working.html": "2026-12-02",
    "blog/keyboard/keyboard-key-not-working.html": "2026-09-04",
    "blog/mouse/mouse-not-working.html": "2026-09-04",
    "blog/mouse/mouse-double-clicking-fix.html": "2026-09-04",
    "blog/mouse/mouse-scroll-not-working.html": "2026-09-04",
    "blog/trackpad/mac-trackpad-not-working.html": "2026-12-02",
    "blog/trackpad/windows-touchpad-not-working.html": "2026-09-04",
    "blog/mouse/mouse-scrolling-wrong-direction.html": "2026-09-03",
    "blog/mouse/mouse-light-on-cursor-not-moving.html": "2026-09-03",
    "blog/keyboard/keyboard-typing-multiple-letters.html": "2026-09-14",
    "blog/keyboard/wasd-arrow-keys-swapped.html": "2026-09-14",
    "blog/keyboard/keyboard-typing-numbers-instead-of-letters.html": "2026-09-14",

    // 2026-12-01: author attribution pass. These pages gained an original
    // technical diagram, a new under-the-hood section, or both; the other
    // guides gained only a byline, which is not a rewrite and so is not
    // dated as one.
    "keyboard-test.html": "2026-12-01",
    "mouse-test.html": "2026-12-01",
    "keyboard-ghosting-test.html": "2026-12-01",
    "mouse-double-click-test.html": "2026-12-01",
    "mouse-scroll-test.html": "2026-12-01",
    "trackpad-test.html": "2026-12-01",
    "cps-test.html": "2026-12-01",
    "reaction-time-test.html": "2026-12-01",
    "about.html": "2026-12-01",
    "es/about.html": "2026-12-01",
    "de/about.html": "2026-12-01",
    "blog/keyboard/keyboard-typing-multiple-letters.html": "2026-12-01",
    "blog/keyboard/keyboard-ghosting-rollover-guide.html": "2026-12-02",
    "blog/keyboard/keyboard-key-not-working.html": "2026-12-01",
    "blog/mouse/mouse-polling-rate-test.html": "2026-12-07",
    "blog/mouse/mouse-double-clicking-fix.html": "2026-12-02",
    "blog/mouse/mouse-scroll-not-working.html": "2026-12-01",
  },

  // Interactive tools -> WebApplication. `section` drives the breadcrumb.
  tools: {
    "mouse-test.html": { section: "Mouse & Trackpad" },
    "mouse-double-click-test.html": { section: "Mouse & Trackpad" },
    "mouse-scroll-test.html": { section: "Mouse & Trackpad" },
    "mouse-polling-rate-test.html": { section: "Mouse & Trackpad" },
    "trackpad-test.html": { section: "Mouse & Trackpad" },
    "keyboard-test.html": { section: "Keyboard" },
    "keyboard-ghosting-test.html": { section: "Keyboard" },
    "cps-test.html": { section: "Gaming" },
    "reaction-time-test.html": { section: "Gaming" },
    "gamepad-tester.html": { section: "Gaming" },
    "screen-test.html": { section: "Display" },
  },

  // Ordered as they appear on the homepage, for the ItemList on `/`.
  homepageTools: [
    "mouse-test",
    "mouse-double-click-test",
    "mouse-scroll-test",
    "mouse-polling-rate-test",
    "trackpad-test",
    "keyboard-test",
    "keyboard-ghosting-test",
    "cps-test",
    "reaction-time-test",
    "gamepad-tester",
    "screen-test",
  ],
}
