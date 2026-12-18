/**
 * ============================================================================
 * LUMI & KAI — CENTRAL FUNNEL & MONETIZATION CONFIGURATION
 * ============================================================================
 * Trage hier einfach deine eigenen Links ein (Gumroad, Spotify, Amazon).
 * Sobald ein Link eingetragen ist, wird der jeweilige Button auf der Website
 * automatisch aktiv! Alles ohne Programmierkenntnisse.
 *
 * Simply paste your live URLs below. Save this file and re-upload to Netlify
 * (or Cloudflare Pages) — every button updates automatically.
 * ============================================================================
 */

window.LUMI_KAI_CONFIG = {
  brand: {
    name: "Lumi & Kai",
    handle: "@lumiandthekai",
    // "auto" detects visitor browser language (DE or EN); or set "en" / "de"
    defaultLanguage: "auto"
  },

  // 1. YOUTUBE CHANNEL & LIVE VIDEOS (already pre-filled!)
  youtube: {
    channelUrl: "https://www.youtube.com/@lumiandthekai?sub_confirmation=1",
    featuredVideos: [
      {
        id: "lvd3Oa1x6Kw",
        protocol: "sleep",
        tagEn: "8 HOURS · DARK SCREEN",
        tagDe: "8 STD · DUNKEL-MODUS",
        titleEn: "8 Hours 4-7-8 All-Night Deep Sleep Sanctuary",
        titleDe: "8 Stunden 4-7-8 Ganznacht-Tiefschlaf (Dunkler Bildschirm)",
        descEn: "All-night dark-screen 432 Hz + 6 Hz Theta rain sanctuary for uninterrupted sleep.",
        descDe: "Die ganze Nacht durchschlafen: dunkler Bildschirm, 432 Hz Klangteppich & 6 Hz Theta-Regen."
      },
      {
        id: "R4iT5CRCocM",
        protocol: "sleep",
        tagEn: "30 MIN · VOICE TALKDOWN",
        tagDe: "30 MIN · EINSCHLAF-STIMME",
        titleEn: "3 AM Overthinking Talkdown: Winter Snow Rain",
        titleDe: "3 Uhr Nachts Einschlaf-Talkdown: Winter-Schnee-Regen",
        descEn: "Soft male voice talkdown fading into 29 minutes of dark-screen 432 Hz winter snow rain.",
        descDe: "Ruhige Stimme für den Einstieg, danach 29 Min. abgedunkelter 432 Hz Winter-Schnee-Regen."
      },
      {
        id: "36txBn8pMUI",
        protocol: "sleep",
        tagEn: "3 HOURS · 432 Hz",
        tagDe: "3 STD · 432 Hz",
        titleEn: "3 Hours 4-7-8 Deep Sleep Sanctuary",
        titleDe: "3 Stunden 4-7-8 Tiefschlaf-Sanctuary",
        descEn: "432 Hz harmonic drone + 6 Hz Theta rain for fast evening wind-down & naps.",
        descDe: "432 Hz Klangteppich + 6 Hz Theta-Regen für schnelles Abschalten & tiefen Schlaf."
      },
      {
        id: "jQSuJezaLy0",
        protocol: "box",
        tagEn: "4-4-4-4 · 528 Hz",
        tagDe: "4-4-4-4 · 528 Hz",
        titleEn: "Navy SEAL Box Breathing for Calm Focus",
        titleDe: "Navy SEAL Box-Atmung für klaren Fokus",
        descEn: "528 Hz + 10 Hz Alpha clarity for deep work, study & ADHD calm.",
        descDe: "528 Hz + 10 Hz Alpha-Fokus für Deep Work, Lernen & innere Ruhe."
      }
    ]
  },

  // 2. DIGITAL PRODUCT SHOP (Gumroad / Ko-fi / LemonSqueezy)
  shop: {
    // Beispiel / Example: "https://lumiandkai.gumroad.com/l/7day-reset"
    gumroadUrl: "",
    priceEn: "$9",
    priceDe: "9 $",
    comparePriceEn: "$19",
    comparePriceDe: "19 $"
  },

  // 3. SPOTIFY & PODCAST SANCTUARY
  spotify: {
    // Beispiel / Example: "https://open.spotify.com/show/YOUR_SHOW_ID"
    showUrl: "",
    // Optional: Apple Podcasts Link
    applePodcastsUrl: ""
  },

  // 4. RECOMMENDED SLEEP & FOCUS GEAR — CURATED 6-PRODUCT TOOLKIT (Amazon PartnerNet: lumiandkai-21)
  affiliateGear: [
    {
      id: "sleep-mask",
      url: "https://link.amazon/B05INPlbk",
      icon: "mask",
      badgeEn: "Side-Sleeper #1",
      badgeDe: "Seitenschläfer #1",
      titleEn: "MUSICOZY Bluetooth Sleep Mask",
      titleDe: "MUSICOZY Bluetooth-Schlafmaske",
      descEn: "Ultra-thin flat speakers inside breathable blackout silk — comfortable all night for 4-7-8 rain sessions.",
      descDe: "Ultraflache Lautsprecher in weicher Schlafmaske — ohne Druck im Ohr für 1h & 3h Schlaf-Sessions.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    },
    {
      id: "amber-lamp",
      url: "https://link.amazon/B0h2iBoVw",
      icon: "lamp",
      badgeEn: "Zero Blue Light",
      badgeDe: "Ohne Blaulicht",
      titleEn: "Wake-Up Light & Sleep Lamp",
      titleDe: "Tageslichtwecker & Schlaflampe",
      descEn: "Melatonin-safe sunrise & sunset warm glow inspired by Kai's 2200K midnight sanctuary lantern.",
      descDe: "Melatonin-schonender Sonnenuntergang & sanftes Warmlicht für ruhige Abende wie im Lumi & Kai Ruheort.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    },
    {
      id: "loop-quiet",
      url: "https://link.amazon/B0dtOxiTk",
      icon: "headphones",
      badgeEn: "ADHD & Sensory Relief",
      badgeDe: "ADHS & Reizschutz",
      titleEn: "Loop Quiet 2 Earplugs (24dB)",
      titleDe: "Loop Quiet 2 Ohrstöpsel (24dB)",
      descEn: "Super-soft 24dB noise-reducing earplugs to silence overstimulation during box breathing, study & sleep.",
      descDe: "Superweiche 24dB Ohrstöpsel gegen Reizüberflutung bei ADHS, Fokus, Seitenschlaf & Entspannung.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    },
    {
      id: "weighted-blanket",
      url: "https://link.amazon/B03aalAC1",
      icon: "blanket",
      badgeEn: "Deep Vagus Calm",
      badgeDe: "Tiefe Vagus-Ruhe",
      titleEn: "Anti-Stress Weighted Blanket",
      titleDe: "Anti-Stress Gewichtsdecke / Therapiedecke",
      descEn: "Gentle deep-pressure glass-bead blanket calms cortisol and feels like a grounding, safe hug at night.",
      descDe: "Sanfter Tiefendruck beruhigt das Nervensystem spürbar für tieferes Entspannen & ruhiges Durchschlafen.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    },
    {
      id: "shakti-mat",
      // Beispiel / Example: "https://amzn.to/YOUR_SHAKTIMAT_LINK"
      url: "",
      icon: "mat",
      badgeEn: "Evening Tension Reset",
      badgeDe: "Abend-Reset",
      titleEn: "ShaktiMat Original Acupressure Mat",
      titleDe: "ShaktiMat Original Akupressurmatte",
      descEn: "Organic fair-trade cotton mat melts away neck & back tension in 15 minutes before your bedtime breathwork.",
      descDe: "Fair-Trade Bio-Baumwolle löst Nacken- & Rückenverspannung in 15 Min ideal vor der 4-7-8 Atemübung.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    },
    {
      id: "breath-book",
      // Beispiel / Example: "https://amzn.to/YOUR_JAMES_NESTOR_BREATH_LINK"
      url: "",
      icon: "book",
      badgeEn: "Science Bestseller",
      badgeDe: "Wissens-Bestseller",
      titleEn: "Breath by James Nestor (Book / Audible)",
      titleDe: "James Nestor: Breath – Atem (Buch)",
      descEn: "The essential science behind nasal breathing, CO2 tolerance, and why slow 5.5s rhythm transforms health.",
      descDe: "Das Grundlagenbuch über Nasenatmung, Vagusnerv & warum langsames Atmen Stress und Schlaf verändert.",
      ctaEn: "View on Amazon",
      ctaDe: "Auf Amazon ansehen"
    }
  ]
};
