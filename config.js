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
        id: "X4tmoCsyud4",
        protocol: "sleep",
        tagEn: "1 HOUR · MIDNIGHT TRAIN",
        tagDe: "1 STD · NACHTZUG-REGEN",
        titleEn: "1-Hour Midnight Train Rain Sleep Talkdown",
        titleDe: "1 Std. Nachtzug-Regen Einschlaf-Talkdown",
        descEn: "Soft male voice intro fading dark into 59 minutes of 432 Hz midnight train rain.",
        descDe: "Sanfter Stimmen-Einstieg, dann 59 Min. abgedunkelter 432 Hz Nachtzug-Regen."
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
        id: "pEGcFl47clI",
        protocol: "box",
        tagEn: "15 MIN · NEW YEAR 2027",
        tagDe: "15 MIN · NEUJAHR 2027",
        titleEn: "15 Min New Year 2027 Deep Focus Box Breathing",
        titleDe: "15 Min. Neujahr 2027 Deep-Fokus Box-Atmung",
        descEn: "4-4-4-4 visual box pacer with 528 Hz + 10 Hz Alpha rain for deep focus and a calm 2027 reset.",
        descDe: "4-4-4-4 visueller Box-Atemtrainer mit 528 Hz + 10 Hz Alpha-Regen für klaren Fokus in 2027."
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

  // 2. DIGITAL PRODUCT SHOP (Gumroad — LIVE 1-Click Checkouts!)
  shop: {
    gumroadUrl: "https://hantke8.gumroad.com/l/eychvup",
    priceEn: "$9",
    priceDe: "9 $",
    comparePriceEn: "$19",
    comparePriceDe: "19 $",
    // PRO Upsell — Deep Sleep Vault PRO
    proGumroadUrl: "https://hantke8.gumroad.com/l/btjuxt",
    proPriceEn: "$19",
    proPriceDe: "19 $",
    proComparePriceEn: "$39",
    proComparePriceDe: "39 $"
  },

  // 3. SPOTIFY & PODCAST SANCTUARY (LIVE!)
  spotify: {
    showUrl: "https://open.spotify.com/show/6BuzyJ4j4453t0oDWTnjGK",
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
    }
  ]
};
